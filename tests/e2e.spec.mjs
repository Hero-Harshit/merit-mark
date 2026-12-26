import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

import { SUBJECT_IDS } from '../src/data/subjects.js';
import { pythonQuestions } from '../src/data/questions/python.js';
import { javascriptQuestions } from '../src/data/questions/javascript.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const findCachedChromiumExecutable = () => {
  if (
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH &&
    fs.existsSync(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH)
  ) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }

  const localAppData =
    process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
  const cacheRoot = path.join(localAppData, 'ms-playwright');
  if (!fs.existsSync(cacheRoot)) return null;

  const entries = fs.readdirSync(cacheRoot, { withFileTypes: true });
  const candidates = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('chromium_headless_shell-')) {
      candidates.push(
        path.join(
          cacheRoot,
          entry.name,
          'chrome-headless-shell-win64',
          'chrome-headless-shell.exe'
        )
      );
    } else if (entry.name.startsWith('chromium-')) {
      candidates.push(
        path.join(cacheRoot, entry.name, 'chrome-win64', 'chrome.exe')
      );
    }
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
};

const launchBrowser = async () => {
  try {
    return await chromium.launch({ headless: true });
  } catch (defaultErr) {
    const fallbackPath = findCachedChromiumExecutable();
    if (!fallbackPath) {
      throw defaultErr;
    }
    return await chromium.launch({
      headless: true,
      executablePath: fallbackPath,
    });
  }
};

const startServer = async () => {
  const viteBin = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
  const hasDist = fs.existsSync(path.join(ROOT_DIR, 'dist', 'index.html'));
  const args = hasDist
    ? [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort']
    : [viteBin, '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'];

  const child = spawn(process.execPath, args, {
    cwd: ROOT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let stderrBuf = '';
  child.stderr.on('data', (chunk) => {
    stderrBuf += chunk.toString();
  });

  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `Vite server exited early with code ${child.exitCode}: ${stderrBuf}`
      );
    }
    try {
      const res = await fetch(BASE_URL);
      if (res.ok) {
        return child;
      }
    } catch {
      // Wait for server socket
    }
    await sleep(250);
  }

  child.kill('SIGTERM');
  throw new Error(`Timed out waiting for Vite server at ${BASE_URL}`);
};

const stopServer = async (child) => {
  if (!child || child.exitCode !== null) return;
  child.kill('SIGTERM');
  await Promise.race([
    new Promise((resolve) => child.once('exit', resolve)),
    sleep(3000).then(() => {
      if (child.exitCode === null) child.kill('SIGKILL');
    }),
  ]);
};

const assertPageClean = async (page, label) => {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyText: document.body ? document.body.innerText : '',
  }));

  assert.ok(
    metrics.scrollWidth <= metrics.innerWidth + 1,
    `Horizontal overflow on ${label}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  );
  assert.ok(
    !/mock|dummy/i.test(metrics.bodyText),
    `Found forbidden "mock" or "dummy" text in rendered DOM on ${label}`
  );
  assert.ok(
    !/\u2014/.test(metrics.bodyText),
    `Found em dash in rendered DOM on ${label}`
  );
};

const attachErrorCollectors = (page, errors) => {
  page.on('pageerror', (err) => {
    errors.push(`[pageerror] ${page.url()}: ${err.message}`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`[console.error] ${page.url()}: ${msg.text()}`);
    }
  });
};

const completeAssessment = async (page, subjectId, questions, targetCorrectCount) => {
  await page.goto(`${BASE_URL}/assessment/${subjectId}`, { waitUntil: 'networkidle' });
  await page.getByTestId('assessment-declaration').waitFor({ state: 'visible' });
  const previewTimer = (await page.getByTestId('assessment-timer-preview').innerText()).trim();
  assert.equal(previewTimer, '30:00', `${subjectId} timer preview must be 30:00`);
  await assertPageClean(page, `${subjectId} declaration`);

  await page.locator('input[type="checkbox"]').check();
  await page.getByTestId('btn-begin-assessment').click();
  await page.getByTestId('exam-timer').waitFor({ state: 'visible' });

  const liveTimer = (await page.getByTestId('exam-timer').innerText()).trim();
  assert.match(liveTimer, /^(29|30):\d{2}$/, `Unexpected initial exam timer: ${liveTimer}`);

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    const shouldAnswerCorrect = i < targetCorrectCount;
    const optionIndex = shouldAnswerCorrect
      ? q.options.indexOf(q.correctAnswer)
      : q.options.findIndex((opt) => opt !== q.correctAnswer);

    assert.ok(optionIndex >= 0 && optionIndex <= 3, `Invalid option index for Q${q.id}`);

    await page.getByTestId(`option-${optionIndex}`).click();

    if (i < questions.length - 1) {
      await page.getByTestId('btn-save-next').click();
    } else {
      await page.getByTestId('btn-footer-submit').click();
      await page.getByTestId('btn-confirm-submit').click();
    }
  }

  await page.waitForURL((url) => url.pathname === '/result', { timeout: 10000 });
  await page.getByTestId('result-status-badge').waitFor({ state: 'visible' });
};

const runTests = async () => {
  const server = await startServer();
  const browser = await launchBrowser();
  const runtimeErrors = [];

  try {
    // ------------------------------------------------------------------
    // TEST 1: Boundary Fail (14 / 30 = 47%) on Desktop 1280x800
    // ------------------------------------------------------------------
    console.log('Running Test 1: Boundary Fail (14/30 = 47%) on Python...');
    {
      const context = await browser.newContext({
        viewport: { width: 1280, height: 800 },
      });
      const page = await context.newPage();
      attachErrorCollectors(page, runtimeErrors);

      await completeAssessment(page, 'python', pythonQuestions, 14);
      await assertPageClean(page, 'Result (14/30 fail)');

      const statusText = (await page.getByTestId('result-status-badge').innerText()).trim();
      assert.match(statusText, /NOT QUALIFIED/i);

      const fractionText = (await page.getByTestId('result-fraction-value').innerText()).trim();
      assert.ok(fractionText.includes('14 / 30'), `Expected 14 / 30, got ${fractionText}`);

      const scoreText = (await page.getByTestId('result-score-value').innerText()).trim();
      assert.equal(scoreText, '47%');

      assert.equal(
        await page.getByTestId('certificate-claim-section').count(),
        0,
        'Certificate claim section must be absent for 14/30'
      );
      assert.equal(
        await page.getByTestId('input-student-name').count(),
        0,
        'Student name input must be absent for 14/30'
      );
      await page.getByTestId('result-not-qualified-box').waitFor({ state: 'visible' });

      // Direct navigation to /certificate must redirect away and show no certificate
      await page.goto(`${BASE_URL}/certificate`, { waitUntil: 'networkidle' });
      const currentPath = new URL(page.url()).pathname;
      assert.notEqual(
        currentPath,
        '/certificate',
        'Failed attempt must not remain on /certificate'
      );
      assert.equal(
        await page.getByTestId('certificate-preview').count(),
        0,
        'Certificate preview must not render after failing attempt'
      );

      await context.close();
    }

    // ------------------------------------------------------------------
    // TEST 2: Boundary Pass (15 / 30 = 50%) + Certificate Download (Desktop + Mobile)
    // ------------------------------------------------------------------
    console.log('Running Test 2: Boundary Pass (15/30 = 50%) + Certificate PNG Download...');
    {
      const context = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        acceptDownloads: true,
      });
      const page = await context.newPage();
      attachErrorCollectors(page, runtimeErrors);

      await completeAssessment(page, 'javascript', javascriptQuestions, 15);
      await assertPageClean(page, 'Result (15/30 pass, desktop)');

      const statusText = (await page.getByTestId('result-status-badge').innerText()).trim();
      assert.ok(
        /QUALIFIED/i.test(statusText) && !/NOT QUALIFIED/i.test(statusText),
        `Expected QUALIFIED badge, got: ${statusText}`
      );

      const fractionText = (await page.getByTestId('result-fraction-value').innerText()).trim();
      assert.ok(fractionText.includes('15 / 30'), `Expected 15 / 30, got ${fractionText}`);

      await page.getByTestId('certificate-claim-section').waitFor({ state: 'visible' });
      await page.getByTestId('input-student-name').fill('Aarav Sharma');
      await page.getByTestId('btn-generate-certificate').click();

      await page.waitForURL((url) => url.pathname === '/certificate', { timeout: 10000 });
      await page.getByTestId('certificate-preview').waitFor({ state: 'visible' });
      await assertPageClean(page, 'Certificate (desktop)');

      const certStudent = (await page.getByTestId('cert-student-name').innerText()).trim();
      const certSubject = (await page.getByTestId('cert-subject').innerText()).trim();
      const certScore = (await page.getByTestId('cert-score').innerText()).trim();
      const certDate = (await page.getByTestId('cert-date').innerText()).trim();
      const certTime = (await page.getByTestId('cert-time').innerText()).trim();
      const certId = (await page.getByTestId('cert-id').innerText()).trim();

      assert.equal(certStudent, 'Aarav Sharma');
      assert.match(certSubject, /JavaScript/i);
      assert.ok(certScore.includes('15 / 30'), `Expected 15 / 30 in cert-score, got ${certScore}`);
      assert.ok(certDate.length > 4, 'Completion date missing on certificate');
      assert.ok(certTime.length > 4, 'Completion time missing on certificate');
      assert.match(certId, /^MM-JS-[A-Z0-9]{6}$/);

      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByTestId('btn-download-certificate').click(),
      ]);

      const suggestedName = download.suggestedFilename();
      assert.match(suggestedName, /^MeritMark-Certificate-JavaScript-Aarav-Sharma\.png$/);

      const tempFile = path.join(os.tmpdir(), `merit-mark-e2e-${Date.now()}.png`);
      await download.saveAs(tempFile);
      try {
        const bytes = fs.readFileSync(tempFile);
        assert.ok(bytes.length > 1024, `Downloaded PNG too small: ${bytes.length} bytes`);
        assert.equal(bytes[0], 0x89, 'Invalid PNG header byte 0');
        assert.equal(bytes[1], 0x50, 'Invalid PNG header byte 1');
        assert.equal(bytes[2], 0x4e, 'Invalid PNG header byte 2');
        assert.equal(bytes[3], 0x47, 'Invalid PNG header byte 3');
      } finally {
        if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
      }

      await page.getByTestId('download-confirmation').waitFor({ state: 'visible' });

      // Responsive Mobile Check (375x812) on Certificate & Result
      await page.setViewportSize({ width: 375, height: 812 });
      await assertPageClean(page, 'Certificate (mobile 375x812)');
      await page.goto(`${BASE_URL}/result`, { waitUntil: 'networkidle' });
      await assertPageClean(page, 'Result (mobile 375x812)');

      await context.close();
    }

    // ------------------------------------------------------------------
    // TEST 3: All 12 Subjects Reachable & Responsive Across Desktop & Mobile
    // ------------------------------------------------------------------
    console.log('Running Test 3: All 12 Subjects & Responsive Checks (Desktop + Mobile)...');
    {
      // Desktop 1280x800
      const desktopCtx = await browser.newContext({
        viewport: { width: 1280, height: 800 },
      });
      const desktopPage = await desktopCtx.newPage();
      attachErrorCollectors(desktopPage, runtimeErrors);

      await desktopPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await assertPageClean(desktopPage, 'Home (desktop)');

      await desktopPage.goto(`${BASE_URL}/assessments`, { waitUntil: 'networkidle' });
      await desktopPage.getByTestId('nav-assessments').waitFor({ state: 'visible' });
      await assertPageClean(desktopPage, 'Assessments Catalogue (desktop)');
      for (const id of SUBJECT_IDS) {
        await desktopPage.getByTestId(`subject-card-${id}`).waitFor({ state: 'visible' });
      }

      await desktopPage.goto(`${BASE_URL}/resources/html`, { waitUntil: 'networkidle' });
      await assertPageClean(desktopPage, 'Resources html (desktop)');
      for (const id of SUBJECT_IDS) {
        await desktopPage.getByTestId(`resource-tab-${id}`).click();
        await desktopPage.getByTestId(`resource-content-${id}`).waitFor({ state: 'visible' });
        await assertPageClean(desktopPage, `Resources ${id} (desktop)`);
      }

      for (const id of SUBJECT_IDS) {
        await desktopPage.goto(`${BASE_URL}/assessment/${id}`, { waitUntil: 'networkidle' });
        await desktopPage.getByTestId('assessment-declaration').waitFor({ state: 'visible' });
        const timerPreview = (
          await desktopPage.getByTestId('assessment-timer-preview').innerText()
        ).trim();
        assert.equal(timerPreview, '30:00', `${id} timer preview mismatch`);
        const declText = await desktopPage.getByTestId('assessment-declaration').innerText();
        assert.ok(declText.includes('30'), `${id} declaration missing 30-question spec`);
        await assertPageClean(desktopPage, `Assessment ${id} declaration (desktop)`);
      }

      await desktopCtx.close();

      // Mobile 375x812
      const mobileCtx = await browser.newContext({
        viewport: { width: 375, height: 812 },
      });
      const mobilePage = await mobileCtx.newPage();
      attachErrorCollectors(mobilePage, runtimeErrors);

      await mobilePage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await assertPageClean(mobilePage, 'Home (mobile 375x812)');

      await mobilePage.getByTestId('mobile-menu-toggle').click();
      await mobilePage.getByTestId('nav-assessments').waitFor({ state: 'visible' });
      await mobilePage.getByTestId('nav-assessments').click();
      await mobilePage.waitForURL((url) => url.pathname === '/assessments');
      await assertPageClean(mobilePage, 'Assessments (mobile 375x812)');

      await mobilePage.goto(`${BASE_URL}/resources/python`, { waitUntil: 'networkidle' });
      await mobilePage.getByTestId('resource-content-python').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources python (mobile 375x812)');
      await mobilePage.getByTestId('resource-tab-react').click();
      await mobilePage.getByTestId('resource-content-react').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources react (mobile 375x812)');

      await mobilePage.goto(`${BASE_URL}/assessment/python`, { waitUntil: 'networkidle' });
      await mobilePage.getByTestId('assessment-declaration').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Assessment declaration (mobile 375x812)');

      await mobilePage.locator('input[type="checkbox"]').check();
      await mobilePage.getByTestId('btn-begin-assessment').click();
      await mobilePage.getByTestId('question-prompt').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Assessment live exam (mobile 375x812)');

      await mobileCtx.close();
    }

    assert.deepEqual(
      runtimeErrors,
      [],
      `Console or page errors detected:\n${runtimeErrors.join('\n')}`
    );

    console.log('ALL E2E TESTS PASSED!');
  } finally {
    await browser.close();
    await stopServer(server);
  }
};

runTests().catch((err) => {
  console.error('E2E FAILURE:', err);
  process.exitCode = 1;
});
