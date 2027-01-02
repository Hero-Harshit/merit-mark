import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

import { SUBJECT_IDS, subjects } from '../src/data/subjects.js';
import { QUESTIONS_BY_SUBJECT } from '../src/data/questions/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CERT_ASPECT_RATIO = 1920 / 1358;
const PARALLEL_CONTEXTS = 4;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getFreePort = () =>
  new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const address = srv.address();
      const port = typeof address === 'object' && address ? address.port : null;
      srv.close((closeErr) => {
        if (closeErr) reject(closeErr);
        else resolve(port);
      });
    });
  });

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
  const externalUrl = process.env.E2E_BASE_URL?.trim();
  if (externalUrl) {
    const normalized = externalUrl.replace(/\/+$/, '');
    const res = await fetch(normalized);
    assert.ok(
      res.ok,
      `External E2E_BASE_URL ${normalized} returned HTTP ${res.status}`
    );
    return { baseUrl: normalized, child: null };
  }

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const viteBin = path.join(ROOT_DIR, 'node_modules/vite/bin/vite.js');
  const hasDist = fs.existsSync(path.join(ROOT_DIR, 'dist', 'index.html'));
  const args = hasDist
    ? [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort']
    : [viteBin, '--host', '127.0.0.1', '--port', String(port), '--strictPort'];

  const child = spawn(process.execPath, args, {
    cwd: ROOT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let stderrBuf = '';
  child.stdout.resume();
  child.stderr.on('data', (chunk) => {
    stderrBuf += chunk.toString();
    if (stderrBuf.length > 4096) stderrBuf = stderrBuf.slice(-4096);
  });

  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(
        `Vite server exited early with code ${child.exitCode}: ${stderrBuf}`
      );
    }
    try {
      const res = await fetch(baseUrl);
      if (res.ok) {
        return { baseUrl, child };
      }
    } catch {
      // Wait for server socket
    }
    await sleep(250);
  }

  child.kill('SIGTERM');
  throw new Error(`Timed out waiting for Vite server at ${baseUrl}`);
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

const attachErrorCollectors = (page, errors) => {
  page.on('pageerror', (err) => {
    errors.push(`[pageerror] ${page.url()}: ${err.message}`);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`[console.error] ${page.url()}: ${msg.text()}`);
    }
  });
  page.on('requestfailed', (req) => {
    const failure = req.failure();
    if (failure && failure.errorText !== 'net::ERR_ABORTED') {
      errors.push(`[requestfailed] ${req.url()}: ${failure.errorText}`);
    }
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().endsWith('/favicon.ico')) {
      errors.push(`[http ${res.status()}] ${res.url()}`);
    }
  });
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
  assert.ok(
    !/15\s+out\s+of\s+30/i.test(metrics.bodyText),
    `Found forbidden "15 out of 30" wording in rendered DOM on ${label}`
  );
  assert.ok(
    !/paywall|buy\s+now|credit\s+card|pricing|subscription\s+fee|\$\d+/i.test(metrics.bodyText),
    `Found monetization wording in rendered DOM on ${label}`
  );
};

const assertUnroundedLogos = async (page, label) => {
  const logos = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img[src*="pages4dev-logo"]'));
    return imgs.map((img) => {
      const imgStyle = getComputedStyle(img);
      const parent = img.parentElement;
      const parentStyle = parent ? getComputedStyle(parent) : null;
      return {
        alt: img.alt,
        imgRadius: imgStyle.borderRadius,
        parentTag: parent ? parent.tagName : null,
        parentRadius: parentStyle ? parentStyle.borderRadius : null,
      };
    });
  });

  assert.ok(logos.length > 0, `Expected at least one Pages4Dev logo on ${label}`);
  for (const logo of logos) {
    assert.equal(
      logo.imgRadius,
      '50%',
      `Logo img borderRadius must be 50% on ${label}, got ${logo.imgRadius}`
    );
    if (logo.parentTag === 'SPAN') {
      assert.equal(
        logo.parentRadius,
        '50%',
        `Logo wrapper borderRadius must be 50% on ${label}, got ${logo.parentRadius}`
      );
    }
  }
};

const assertAspectRatio1920x1358 = async (page, selector, label, tolerance = 0.03) => {
  const box = await page.locator(selector).boundingBox();
  assert.ok(box && box.width > 0 && box.height > 0, `Missing bounding box for ${selector} on ${label}`);
  const actualRatio = box.width / box.height;
  assert.ok(
    Math.abs(actualRatio - CERT_ASPECT_RATIO) <= tolerance,
    `${label} (${selector}) aspect ratio ${actualRatio.toFixed(4)} (${box.width.toFixed(1)}x${box.height.toFixed(1)}) deviates from 1920/1358 (${CERT_ASPECT_RATIO.toFixed(4)})`
  );
};

const verifyPdfDownload = async (download, expectedFilenameRegex, expectedVerifyToken) => {
  const suggestedName = download.suggestedFilename();
  assert.match(suggestedName, expectedFilenameRegex);

  const tempFile = path.join(
    os.tmpdir(),
    `pages4dev-e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`
  );
  await download.saveAs(tempFile);
  try {
    const bytes = fs.readFileSync(tempFile);
    assert.ok(bytes.length > 10240, `Downloaded PDF too small: ${bytes.length} bytes`);
    const pdfText = bytes.toString('latin1');
    assert.ok(pdfText.startsWith('%PDF-1.4\n'), 'Invalid PDF header');
    assert.ok(pdfText.includes('/MediaBox [0 0 841.89 595.28]'), 'PDF must be A4 landscape');
    assert.ok(pdfText.includes('/Filter /DCTDecode'), 'PDF missing embedded JPEG image stream');
    assert.ok(pdfText.includes('/Subtype /Link'), 'PDF missing clickable link annotation');
    if (expectedVerifyToken) {
      assert.ok(
        pdfText.includes(`/URI (https://pages4dev.pages.dev/verify/${expectedVerifyToken})`),
        `PDF missing clickable verification URI for ${expectedVerifyToken}`
      );
    }
    assert.ok(pdfText.trimEnd().endsWith('%%EOF'), 'PDF missing %%EOF trailer');
  } finally {
    if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
  }
};

const verifyQuestionOptionsRendering = async (page, subjectId, q) => {
  const isJsTemplateQ5 = subjectId === 'javascript' && q.id === 5;
  const hasBacktickCodeSpan = q.options.some((opt) => /`[^`]+`/.test(opt));

  const rendered = await page.evaluate(() => {
    const opts = Array.from(document.querySelectorAll('[data-testid^="option-"]'));
    return opts.map((el) => ({
      text: el.innerText,
      codeCount: el.querySelectorAll('code').length,
    }));
  });

  assert.equal(rendered.length, 4, `${subjectId} Q${q.id} should render 4 option buttons`);

  let sawCodeElement = false;
  rendered.forEach((opt, idx) => {
    if (!isJsTemplateQ5 && /`/.test(opt.text)) {
      assert.fail(
        `${subjectId} Q${q.id} option[${idx}] leaked raw backtick in rendered DOM: ${opt.text}`
      );
    }
    if (opt.codeCount > 0) {
      sawCodeElement = true;
    }
  });

  if (!isJsTemplateQ5 && hasBacktickCodeSpan) {
    assert.ok(
      sawCodeElement,
      `${subjectId} Q${q.id} has backtick code span in options but rendered zero <code> elements`
    );
  }
};

const completeAssessment = async (
  page,
  baseUrl,
  subjectId,
  questions,
  targetCorrectCount,
  { checkAllOptions = true, exerciseControls = false } = {}
) => {
  await page.goto(`${baseUrl}/assessment/${subjectId}`, { waitUntil: 'load' });
  await page.getByTestId('assessment-declaration').waitFor({ state: 'visible' });

  const previewTimer = (await page.getByTestId('assessment-timer-preview').innerText()).trim();
  assert.equal(previewTimer, '30:00', `${subjectId} timer preview must be 30:00`);

  const declText = await page.getByTestId('assessment-declaration').innerText();
  assert.ok(declText.includes('30'), `${subjectId} declaration missing 30-question spec`);
  assert.ok(declText.includes('50%'), `${subjectId} declaration missing 50% pass mark`);

  const bodyText = await page.locator('body').innerText();
  assert.match(bodyText, /P4D27-\d{6}/, `${subjectId} declaration missing P4D27- Session ID`);
  await assertUnroundedLogos(page, `${subjectId} assessment declaration`);
  await assertPageClean(page, `${subjectId} declaration`);

  await page.locator('input[type="checkbox"]').check();
  assert.equal(
    await page.getByTestId('btn-begin-assessment').isDisabled(),
    true,
    `${subjectId}: Start exam must be disabled until full name is entered`
  );
  await page.locator('#cand-name-prefill').fill('Test Student');
  await page.getByTestId('btn-begin-assessment').click();
  await page.getByTestId('exam-timer').waitFor({ state: 'visible' });

  const liveTimer = (await page.getByTestId('exam-timer').innerText()).trim();
  assert.match(liveTimer, /^(29|30):\d{2}$/, `Unexpected initial exam timer: ${liveTimer}`);

  if (exerciseControls) {
    // Verify tier tabs, mark for review, clear response, back, and palette navigation
    await page.getByTestId('tier-tab-TIER-2').click();
    await page.getByTestId('question-prompt').waitFor({ state: 'visible' });
    const q11Header = await page.locator('text=Question 11 of 30').count();
    assert.equal(q11Header, 1, 'tier-tab-TIER-2 should jump to Question 11');

    await page.getByTestId('option-0').click();
    await page.getByTestId('btn-clear-response').click();
    assert.equal(
      await page.getByTestId('option-0').getAttribute('aria-pressed'),
      'false',
      'Clear response should unselect option-0'
    );

    await page.getByTestId('btn-mark-review').click();
    await page.getByTestId('btn-prev-question').click();
    assert.equal(
      await page.locator('text=Question 11 of 30').count(),
      1,
      'btn-prev-question should return to Question 11'
    );

    await page.getByTestId('palette-btn-1').click();
    assert.equal(
      await page.locator('text=Question 1 of 30').count(),
      1,
      'palette-btn-1 should return to Question 1'
    );
  }

  for (let i = 0; i < questions.length; i += 1) {
    const q = questions[i];
    if (checkAllOptions) {
      await verifyQuestionOptionsRendering(page, subjectId, q);
    }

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
      await assertPageClean(page, `${subjectId} submit modal`);
      await page.getByTestId('btn-confirm-submit').click();
    }
  }

  await page.waitForURL((url) => url.pathname === '/result', { timeout: 10000 });
  await page.getByTestId('result-status-badge').waitFor({ state: 'visible' });
};

const runWithConcurrency = async (items, limit, worker) => {
  const results = new Array(items.length);
  let nextIndex = 0;

  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      results[current] = await worker(items[current], current);
    }
  });

  await Promise.all(workers);
  return results;
};

const runTests = async () => {
  const { baseUrl, child: server } = await startServer();
  const browser = await launchBrowser();
  const runtimeErrors = [];

  try {
    // ------------------------------------------------------------------
    // TEST 1: Routes, Visual Consistency (1440x900 & 375x812), Catalog & 12 Resources
    // ------------------------------------------------------------------
    console.log('Running Test 1: Routes, Visuals (1440x900 & 375x812), Catalog & 12 Resources...');
    {
      const desktopCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await desktopCtx.newPage();
      attachErrorCollectors(page, runtimeErrors);

      // Home (1440x900)
      await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
      await page.locator('footer').waitFor({ state: 'visible' });
      await assertPageClean(page, 'Home (1440x900)');
      await assertUnroundedLogos(page, 'Home (1440x900)');
      await assertAspectRatio1920x1358(page, '.hero-cert-card', 'Home preview (1440x900)');

      const homeFooterText = await page.locator('footer').innerText();
      assert.ok(homeFooterText.includes('© 2027 Pages4Dev'), 'Footer missing "© 2027 Pages4Dev"');
      assert.ok(
        homeFooterText.includes('The Global Standard for Tech Skills.'),
        'Footer missing tagline "The Global Standard for Tech Skills."'
      );
      assert.ok(
        homeFooterText.includes('The only webpages developers need.'),
        'Footer missing tagline "The only webpages developers need."'
      );
      assert.ok(homeFooterText.includes('Verify'), 'Footer missing "Verify" link');
      assert.equal(await page.title(), 'Pages4Dev | The Global Standard for Tech Skills');

      // Verify Navbar order: Certifications -> Resources -> Roadmaps
      const navOrder = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.portal-nav-links a')).map((el) =>
          el.textContent.trim()
        )
      );
      assert.deepEqual(navOrder, ['Certifications', 'Resources', 'Roadmaps']);

      // Test Learning Roadmaps (/roadmaps) and all 3 tracks
      await page.getByTestId('nav-roadmaps').click();
      await page.waitForURL((url) => url.pathname === '/roadmaps');
      await page.getByTestId('roadmap-content-frontend').waitFor({ state: 'visible' });
      await page.waitForFunction((expected) => document.title === expected, 'Learning Roadmaps | Pages4Dev');
      await page.getByTestId('roadmap-toggle-fe-html').click();
      await page.waitForFunction(() =>
        document.querySelector('.rm-progress-value')?.textContent?.includes('1 / 5')
      );
      await page.getByTestId('roadmap-toggle-fe-html').click();
      await assertPageClean(page, 'Roadmaps Frontend (1440x900)');

      await page.getByTestId('roadmap-tab-backend').click();
      await page.waitForURL((url) => url.pathname === '/roadmaps' && url.search === '?track=backend');
      await page.getByTestId('roadmap-content-backend').waitFor({ state: 'visible' });
      await page.getByTestId('roadmap-choice-python').waitFor({ state: 'visible' });
      await page.getByTestId('roadmap-choice-java').waitFor({ state: 'visible' });
      await page.getByTestId('roadmap-choice-node').waitFor({ state: 'visible' });
      await assertPageClean(page, 'Roadmaps Backend (1440x900)');

      await page.getByTestId('roadmap-tab-cs').click();
      await page.waitForURL((url) => url.pathname === '/roadmaps' && url.search === '?track=cs');
      await page.getByTestId('roadmap-content-cs').waitFor({ state: 'visible' });
      await assertPageClean(page, 'Roadmaps CS Fundamentals (1440x900)');

      // Click subtle Footer Verify link
      await page.getByTestId('footer-verify-link').click();
      await page.waitForURL((url) => url.pathname === '/verify');
      await page.getByTestId('verify-input').waitFor({ state: 'visible' });
      assert.equal(await page.title(), 'Verify Certificate | Pages4Dev');
      await assertPageClean(page, 'Verify (empty, 1440x900)');

      // Empty storage guards for /result and /certificate
      await page.evaluate(() => localStorage.clear());
      await page.goto(`${baseUrl}/result`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname === '/assessments');
      await page.goto(`${baseUrl}/certificate`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname !== '/certificate');
      assert.equal(await page.getByTestId('certificate-preview').count(), 0);

      // Unknown routes & alias routes
      await page.goto(`${baseUrl}/assessment/unknown-subject`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname === '/assessments');

      await page.goto(`${baseUrl}/this-route-does-not-exist`, { waitUntil: 'load' });
      await page.getByTestId('not-found-page').waitFor({ state: 'visible' });
      assert.equal(await page.title(), 'Page Not Found | Pages4Dev');
      await assertPageClean(page, '404 Not Found (1440x900)');

      await page.goto(`${baseUrl}/course/html`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname === '/resources/html');
      await page.getByTestId('resource-content-html').waitFor({ state: 'visible' });

      await page.goto(`${baseUrl}/resources/unknown-subject`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname === '/resources/html');

      await page.goto(`${baseUrl}/resources`, { waitUntil: 'load' });
      await page.getByTestId('resources-books-library').waitFor({ state: 'visible' });

      // Verify exact section tab order: Books -> Videos & Tutorials -> Quickies
      const tabOrder = await page.evaluate(() =>
        Array.from(document.querySelectorAll('.resources-section-tab')).map((el) =>
          el.getAttribute('data-testid')
        )
      );
      assert.deepEqual(tabOrder, [
        'section-tab-books',
        'section-tab-videos',
        'section-tab-quickies',
      ]);

      await page.getByTestId('section-tab-quickies').click();
      await page.getByTestId('resource-content-html').waitFor({ state: 'visible' });

      // All 12 free study guides + Collapse/Expand + Quick Reference
      for (const id of SUBJECT_IDS) {
        await page.getByTestId(`resource-tab-${id}`).click();
        await page.waitForURL((url) => url.pathname === `/resources/${id}`);
        const content = page.getByTestId(`resource-content-${id}`);
        await content.waitFor({ state: 'visible' });
        const guideText = await content.innerText();
        assert.ok(guideText.includes('Resources'), `${id} guide missing Resources label`);
        assert.ok(!/free\s+resources/i.test(guideText), `${id} guide should use "Resources", not "Free Resources"`);
        assert.ok(!/pass mark/i.test(guideText), `${id} guide should not show pass mark clutter`);
        const subjMeta = subjects.find((s) => s.id === id);
        await page.waitForFunction(
          (expected) => document.title === expected,
          `${subjMeta.name} Study Guide | Pages4Dev`
        );
        await assertPageClean(page, `Resources ${id} (1440x900)`);
      }

      await page.locator('button', { hasText: 'Collapse all' }).click();
      await page.locator('button', { hasText: 'Expand all' }).click();
      await page.locator('#section-quick-ref').waitFor({ state: 'visible' });

      // Test 3-section switcher: Books -> Videos & Tutorials -> Quickies + tab persistence across subjects
      assert.equal(
        (await page.getByTestId('section-tab-videos').innerText()).replace(/\s+/g, ' ').trim(),
        'Videos & Tutorials 12'
      );
      await page.getByTestId('section-tab-books').click();
      await page.waitForURL((url) => url.pathname === '/resources/cloud' && url.search === '?tab=books');
      await page.getByTestId('resources-books-library').waitFor({ state: 'visible' });
      assert.equal(await page.locator('[data-testid^="book-card-"]').count(), 15);
      await assertPageClean(page, 'Resources book library (1440x900)');

      await page.getByTestId('book-tab-python').click();
      assert.equal(await page.locator('[data-testid^="book-card-"]').count(), 3);
      await page.getByTestId('book-tab-databases').click();
      assert.equal(await page.locator('[data-testid^="book-card-"]').count(), 2);
      await page.getByTestId('books-search-input').fill('Mongo');
      assert.equal(await page.locator('[data-testid^="book-card-"]').count(), 1);
      await page.getByTestId('books-search-input').fill('');
      await page.getByTestId('book-tab-all').click();
      assert.equal(await page.locator('[data-testid^="book-card-"]').count(), 15);

      await page.getByTestId('section-tab-videos').click();
      await page.waitForURL((url) => url.pathname === '/resources/cloud' && url.search === '?tab=videos');
      await page.getByTestId('resource-tab-python').click();
      await page.waitForURL((url) => url.pathname === '/resources/python' && url.search === '?tab=videos');
      await page.getByTestId('resources-videos-python').waitFor({ state: 'visible' });
      assert.equal(await page.locator('[data-testid^="video-card-"]').count(), 12);
      await assertPageClean(page, 'Resources python videos (1440x900)');

      await page.getByTestId('section-tab-quickies').click();
      await page.waitForURL((url) => url.pathname === '/resources/python' && url.search === '');
      await page.locator('#section-quick-ref').waitFor({ state: 'visible' });

      // Sticky navbar and flush resources subnav on desktop scroll
      await page.evaluate(() => window.scrollTo(0, 420));
      await page.waitForTimeout(150);
      const desktopSticky = await page.evaluate(() => {
        const nav = document.querySelector('header.floating-nav-wrap');
        const subnav = document.querySelector('.resources-subnav');
        const navRect = nav ? nav.getBoundingClientRect() : null;
        const subRect = subnav ? subnav.getBoundingClientRect() : null;
        return {
          navBottom: navRect ? navRect.bottom : -1,
          subnavTop: subRect ? subRect.top : -1,
        };
      });
      assert.ok(
        Math.abs(desktopSticky.navBottom - 76) <= 1,
        `Desktop sticky navbar bottom drifted: ${desktopSticky.navBottom}`
      );
      assert.ok(
        Math.abs(desktopSticky.subnavTop - desktopSticky.navBottom) <= 1,
        `Desktop resources subnav gap: navBottom=${desktopSticky.navBottom}, subnavTop=${desktopSticky.subnavTop}`
      );

      // /certifications & /assessments search and category filters
      for (const route of ['/certifications', '/assessments']) {
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'load' });
        await page.getByTestId('subject-card-html').waitFor({ state: 'visible' });
        for (const id of SUBJECT_IDS) {
          await page.getByTestId(`subject-card-${id}`).waitFor({ state: 'visible' });
        }
        await assertPageClean(page, `${route} (1440x900)`);
      }

      const searchInput = page.locator('input[type="search"]');
      await searchInput.fill('Python');
      assert.equal(await page.locator('[data-testid^="subject-card-"]').count(), 1);
      await page.getByTestId('subject-card-python').waitFor({ state: 'visible' });

      await searchInput.fill('zzzznotfound');
      await page.locator('button', { hasText: 'Show all subjects' }).click();
      assert.equal(await page.locator('[data-testid^="subject-card-"]').count(), 12);

      const categoryGroup = page.getByRole('group', { name: 'Filter by category' });
      await categoryGroup.getByRole('button', { name: 'Web', exact: true }).click();
      assert.equal(await page.locator('[data-testid^="subject-card-"]').count(), 4);
      await categoryGroup.getByRole('button', { name: 'All', exact: true }).click();
      assert.equal(await page.locator('[data-testid^="subject-card-"]').count(), 12);

      await desktopCtx.close();

      // Mobile 375x812
      const mobileCtx = await browser.newContext({
        viewport: { width: 375, height: 812 },
      });
      const mobilePage = await mobileCtx.newPage();
      attachErrorCollectors(mobilePage, runtimeErrors);

      await mobilePage.goto(`${baseUrl}/`, { waitUntil: 'load' });
      await mobilePage.locator('.hero-cert-card').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Home (mobile 375x812)');
      await assertUnroundedLogos(mobilePage, 'Home (mobile 375x812)');
      await assertAspectRatio1920x1358(
        mobilePage,
        '.hero-cert-card',
        'Home preview (mobile 375x812)',
        0.04
      );

      await mobilePage.getByTestId('mobile-menu-toggle').click();
      await mobilePage.getByTestId('nav-assessments').waitFor({ state: 'visible' });
      const mobileMenuPos = await mobilePage.evaluate(() => {
        const nav = document.querySelector('header.floating-nav-wrap');
        const menu = document.querySelector('.portal-nav-links.open');
        return {
          navBottom: nav ? nav.getBoundingClientRect().bottom : -1,
          menuTop: menu ? menu.getBoundingClientRect().top : -1,
          menuLeft: menu ? menu.getBoundingClientRect().left : -1,
          menuRight: menu ? menu.getBoundingClientRect().right : -1,
          innerWidth: window.innerWidth,
        };
      });
      assert.ok(
        Math.abs(mobileMenuPos.menuTop - mobileMenuPos.navBottom) <= 1,
        `Mobile menu gap: navBottom=${mobileMenuPos.navBottom}, menuTop=${mobileMenuPos.menuTop}`
      );
      assert.ok(
        mobileMenuPos.menuLeft <= 1 && Math.abs(mobileMenuPos.menuRight - mobileMenuPos.innerWidth) <= 1,
        `Mobile menu should be edge-to-edge: ${JSON.stringify(mobileMenuPos)}`
      );
      await mobilePage.getByTestId('nav-assessments').click();
      await mobilePage.waitForURL((url) => url.pathname === '/assessments');
      await assertPageClean(mobilePage, 'Assessments (mobile 375x812)');

      await mobilePage.goto(`${baseUrl}/resources/python`, { waitUntil: 'load' });
      await mobilePage.getByTestId('resource-content-python').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources python (mobile 375x812)');
      await mobilePage.evaluate(() => window.scrollTo(0, 420));
      await mobilePage.waitForTimeout(150);
      const mobileSticky = await mobilePage.evaluate(() => {
        const nav = document.querySelector('header.floating-nav-wrap');
        const subnav = document.querySelector('.resources-subnav');
        return {
          navBottom: nav ? nav.getBoundingClientRect().bottom : -1,
          subnavTop: subnav ? subnav.getBoundingClientRect().top : -1,
        };
      });
      assert.ok(
        Math.abs(mobileSticky.navBottom - 76) <= 1 &&
          Math.abs(mobileSticky.subnavTop - mobileSticky.navBottom) <= 1,
        `Mobile sticky nav/subnav failed: ${JSON.stringify(mobileSticky)}`
      );
      await mobilePage.evaluate(() => window.scrollTo(0, 0));
      await mobilePage.getByTestId('resource-tab-react').click();
      await mobilePage.getByTestId('resource-content-react').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources react (mobile 375x812)');
      await mobilePage.getByTestId('section-tab-books').click();
      await mobilePage.getByTestId('resources-books-library').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources book library (mobile 375x812)');
      await mobilePage.getByTestId('section-tab-videos').click();
      await mobilePage.getByTestId('resources-videos-react').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Resources react videos (mobile 375x812)');

      await mobilePage.goto(`${baseUrl}/roadmaps`, { waitUntil: 'load' });
      await mobilePage.getByTestId('roadmap-content-frontend').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Roadmaps frontend (mobile 375x812)');
      await mobilePage.getByTestId('roadmap-tab-backend').click();
      await mobilePage.getByTestId('roadmap-content-backend').waitFor({ state: 'visible' });
      await assertPageClean(mobilePage, 'Roadmaps backend (mobile 375x812)');

      // Mobile briefing: required Full name input must appear above Start exam button
      await mobilePage.goto(`${baseUrl}/assessment/python`, { waitUntil: 'load' });
      await mobilePage.getByTestId('assessment-declaration').waitFor({ state: 'visible' });
      const briefingOrder = await mobilePage.evaluate(() => {
        const nameInput = document.querySelector('#cand-name-prefill');
        const startBtn = document.querySelector('[data-testid="btn-begin-assessment"]');
        return {
          nameTop: nameInput ? nameInput.getBoundingClientRect().top : -1,
          btnTop: startBtn ? startBtn.getBoundingClientRect().top : -1,
        };
      });
      assert.ok(
        briefingOrder.nameTop >= 0 && briefingOrder.nameTop < briefingOrder.btnTop,
        `Mobile briefing should show Full name above Start exam: ${JSON.stringify(briefingOrder)}`
      );

      await mobileCtx.close();
    }

    // ------------------------------------------------------------------
    // TEST 2: Boundary Fail (14/30 = 47%) + Interactive Exam Controls + Q-by-Q Review
    // ------------------------------------------------------------------
    console.log('Running Test 2: Boundary Fail (14/30 = 47%) & Exam Controls on Python...');
    {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
      });
      const page = await context.newPage();
      attachErrorCollectors(page, runtimeErrors);

      await completeAssessment(page, baseUrl, 'python', QUESTIONS_BY_SUBJECT.python, 19, {
        checkAllOptions: true,
        exerciseControls: true,
      });
      await assertPageClean(page, 'Result (47/100 fail)');

      const statusText = (await page.getByTestId('result-status-badge').innerText()).trim();
      assert.match(statusText, /NOT QUALIFIED/i);

      const fractionText = (await page.getByTestId('result-fraction-value').innerText()).trim();
      assert.ok(fractionText.includes('47 / 100'), `Expected 47 / 100, got ${fractionText}`);

      const scoreText = (await page.getByTestId('result-score-value').innerText()).trim();
      assert.equal(scoreText, '47%');

      assert.equal(await page.getByTestId('certificate-claim-section').count(), 0);
      assert.equal(await page.getByTestId('input-student-name').count(), 0);
      await page.getByTestId('result-not-qualified-box').waitFor({ state: 'visible' });

      // Expand Question-by-Question review
      await page.locator('button', { hasText: 'Review Question-by-Question Answers' }).click();
      await page.locator('text=/^Q30\\b/').waitFor({ state: 'visible' });
      await assertPageClean(page, 'Result (14/30 expanded review)');

      // Direct navigation to /certificate must redirect away and show no certificate
      await page.goto(`${baseUrl}/certificate`, { waitUntil: 'load' });
      await page.waitForURL((url) => url.pathname === '/result', { timeout: 10000 });
      assert.equal(await page.getByTestId('certificate-preview').count(), 0);

      await context.close();
    }

    // ------------------------------------------------------------------
    // TEST 3: All 12 Subjects End-to-End Pass Flow (50/100 = 50% boundary + Certificate + PDF A4 Landscape)
    // Parallelized across bounded concurrent contexts (4 at a time)
    // ------------------------------------------------------------------
    console.log('Running Test 3: All 12 Subjects End-to-End Flows (Parallel x4)...');
    {
      await runWithConcurrency(subjects, PARALLEL_CONTEXTS, async (subject, idx) => {
        const context = await browser.newContext({
          viewport: { width: 1440, height: 900 },
          acceptDownloads: true,
        });
        const page = await context.newPage();
        attachErrorCollectors(page, runtimeErrors);

        try {
          const questions = QUESTIONS_BY_SUBJECT[subject.id];
          // Test exact 50% boundary (10 easy x 2 + 10 medium x 3 = 50 / 100) on even subjects, 60 / 100 (+2 hard x 5) on odd subjects
          const targetCorrect = idx % 2 === 0 ? 20 : 22;
          const expectedMarks = idx % 2 === 0 ? 50 : 60;
          const expectedPct = expectedMarks;
          const studentName = 'Aarav Sharma';

          await completeAssessment(page, baseUrl, subject.id, questions, targetCorrect, {
            checkAllOptions: true,
            exerciseControls: false,
          });
          await assertPageClean(page, `Result (${subject.id} pass, 1440x900)`);

          const statusText = (await page.getByTestId('result-status-badge').innerText()).trim();
          assert.ok(
            /QUALIFIED/i.test(statusText) && !/NOT QUALIFIED/i.test(statusText),
            `${subject.id}: Expected QUALIFIED badge, got ${statusText}`
          );

          const scoreText = (await page.getByTestId('result-score-value').innerText()).trim();
          assert.equal(scoreText, `${expectedPct}%`);

          const fractionText = (await page.getByTestId('result-fraction-value').innerText()).trim();
          assert.ok(
            fractionText.includes(`${expectedMarks} / 100`),
            `${subject.id}: Expected ${expectedMarks} / 100, got ${fractionText}`
          );

          await page.getByTestId('certificate-claim-section').waitFor({ state: 'visible' });
          await page.getByTestId('input-student-name').fill(studentName);
          await page.getByTestId('btn-generate-certificate').click();

          await page.waitForURL((url) => url.pathname === '/certificate', { timeout: 10000 });
          await page.getByTestId('certificate-preview').waitFor({ state: 'visible' });
          await assertPageClean(page, `Certificate (${subject.id}, 1440x900)`);
          const certBg = await page.evaluate(() =>
            getComputedStyle(document.querySelector('.certificate-sheet')).backgroundImage
          );
          assert.ok(
            certBg.includes('certificate-bg.webp'),
            `Expected certificate-bg.webp on Certificate (${subject.id}, 1440x900), got ${certBg}`
          );
          await assertAspectRatio1920x1358(
            page,
            '.certificate-sheet',
            `Certificate (${subject.id}, 1440x900)`
          );

          const certStudent = (await page.getByTestId('cert-student-name').innerText()).trim();
          const certSubject = (await page.getByTestId('cert-subject').innerText()).trim();
          const certScore = (await page.getByTestId('cert-score').innerText()).trim();
          const certDate = (await page.getByTestId('cert-date').innerText()).trim();
          const certTime = (await page.getByTestId('cert-time').innerText()).trim();
          const certId = (await page.getByTestId('cert-id').innerText()).trim();

          assert.equal(certStudent, studentName);
          assert.match(certDate, /^\d{2}\/\d{2}\/\d{4}$/, `Expected dd/mm/yyyy date on ${subject.id}, got ${certDate}`);
          assert.match(certTime, /^\d{2}:\d{2}$/, `Expected hh:mm time on ${subject.id}, got ${certTime}`);
          assert.ok(
            certSubject.toLowerCase().includes(subject.name.toLowerCase()),
            `${subject.id}: Expected certSubject "${certSubject}" to include "${subject.name}"`
          );
          assert.ok(
            certScore.includes(`${expectedMarks} / 100`),
            `${subject.id}: Expected ${expectedMarks} / 100 in cert-score, got ${certScore}`
          );
          assert.ok(certDate.length > 4, `${subject.id}: Completion date missing`);
          assert.ok(certTime.length > 4, `${subject.id}: Completion time missing`);

          assert.match(
            certId,
            /^Verify:\s*pages4dev\.pages\.dev\/verify\/P4D1-[A-Za-z0-9\-_]+-[A-Z0-9]{6}$/,
            `${subject.id}: Unexpected footer verification text: ${certId}`
          );

          // Verify stateless /verify/<token> works in a fresh browser context (no localStorage)
          if (subject.id === 'python') {
            const token = certId.split('/verify/')[1].trim();
            const verifyCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
            const verifyPage = await verifyCtx.newPage();
            try {
              await verifyPage.goto(`${baseUrl}/verify/${token}`, { waitUntil: 'load' });
              await verifyPage.getByTestId('verify-valid-badge').waitFor({ state: 'visible' });
              assert.equal(
                (await verifyPage.getByTestId('cert-student-name').innerText()).trim(),
                studentName
              );
              const badToken = token.slice(0, -1) + (token.slice(-1) === 'A' ? 'B' : 'A');
              await verifyPage.goto(`${baseUrl}/verify/${badToken}`, { waitUntil: 'load' });
              await verifyPage.getByTestId('verify-invalid').waitFor({ state: 'visible' });

              await verifyPage.goto(`${baseUrl}/verify`, { waitUntil: 'load' });
              await verifyPage.getByTestId('verify-input').waitFor({ state: 'visible' });
            } finally {
              await verifyCtx.close();
            }
          }

          const verifyToken = certId.split('/verify/')[1].trim();
          const downloadBtnText = (await page.getByTestId('btn-download-certificate').innerText()).trim();
          assert.equal(downloadBtnText, 'Download', `Expected button label "Download", got "${downloadBtnText}"`);

          const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.getByTestId('btn-download-certificate').click(),
          ]);

          await verifyPdfDownload(
            download,
            /^Pages4Dev-Certificate-.*-Aarav-Sharma\.pdf$/,
            verifyToken
          );
          await page.getByTestId('download-confirmation').waitFor({ state: 'visible' });

          // Also check mobile 375x812 certificate aspect ratio & overflow on representative subjects
          if (subject.id === 'javascript' || subject.id === 'html') {
            await page.setViewportSize({ width: 375, height: 812 });
            await assertPageClean(page, `Certificate (${subject.id}, mobile 375x812)`);
            await assertAspectRatio1920x1358(
              page,
              '.certificate-sheet',
              `Certificate (${subject.id}, mobile 375x812)`,
              0.04
            );
            await page.goto(`${baseUrl}/result`, { waitUntil: 'load' });
            await assertPageClean(page, `Result (${subject.id}, mobile 375x812)`);
          }
        } finally {
          await context.close();
        }
      });
    }

    assert.deepEqual(
      runtimeErrors,
      [],
      `Console, page, or HTTP errors detected:\n${runtimeErrors.join('\n')}`
    );

    console.log('ALL E2E TESTS PASSED!');
  } catch (err) {
    if (runtimeErrors.length > 0) {
      console.error('Accumulated runtimeErrors:\n' + runtimeErrors.join('\n'));
    }
    throw err;
  } finally {
    await browser.close();
    await stopServer(server);
  }
};

runTests().catch((err) => {
  console.error('E2E FAILURE:', err);
  process.exitCode = 1;
});
