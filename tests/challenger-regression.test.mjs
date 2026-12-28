import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

import { calculateGrade, evaluateAttempt, isPassing } from '../src/utils/grading.js';
import { htmlQuestions } from '../src/data/questions/html.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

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
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('chromium-')) {
      const exe = path.join(cacheRoot, entry.name, 'chrome-win64', 'chrome.exe');
      if (fs.existsSync(exe)) return exe;
    }
    if (entry.name.startsWith('chromium_headless_shell-')) {
      const exe = path.join(
        cacheRoot,
        entry.name,
        'chrome-headless-shell-win64',
        'chrome-headless-shell.exe'
      );
      if (fs.existsSync(exe)) return exe;
    }
  }
  return null;
};

const waitForServer = async (url, child, getStderr, timeoutMs = 15000) => {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (child.exitCode !== null) {
      throw new Error(
        `Server at ${url} exited early with code ${child.exitCode}: ${getStderr()}`
      );
    }
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry until timeout
    }
    await sleep(250);
  }
  throw new Error(`Preview server at ${url} failed to start within ${timeoutMs}ms`);
};

describe('Challenger Boundary & Resilience Regressions', () => {
  let server;
  let browser;
  let baseUrl;

  before(async () => {
    const port = await getFreePort();
    baseUrl = `http://127.0.0.1:${port}`;
    const hasDist = fs.existsSync(path.join(ROOT_DIR, 'dist', 'index.html'));
    const viteBin = path.join(ROOT_DIR, 'node_modules/vite/bin/vite.js');
    const args = hasDist
      ? [viteBin, 'preview', '--port', String(port), '--host', '127.0.0.1', '--strictPort']
      : [viteBin, '--port', String(port), '--host', '127.0.0.1', '--strictPort'];

    let stderrBuf = '';
    server = spawn(process.execPath, args, {
      cwd: ROOT_DIR,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    server.stdout.resume();
    server.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      if (stderrBuf.length > 4096) stderrBuf = stderrBuf.slice(-4096);
    });

    await waitForServer(baseUrl, server, () => stderrBuf);
    const executablePath = findCachedChromiumExecutable();
    browser = await chromium.launch({
      ...(executablePath ? { executablePath } : {}),
      headless: true,
    });
  });

  after(async () => {
    if (browser) await browser.close();
    if (server && server.exitCode === null) {
      server.kill('SIGTERM');
      await Promise.race([
        new Promise((resolve) => server.once('exit', resolve)),
        sleep(3000).then(() => {
          if (server.exitCode === null) server.kill('SIGKILL');
        }),
      ]);
    }
  });

  test('grading.js enforces >=50% boundary and overrides forged scorePercent', () => {
    assert.equal(isPassing(0, 0, 30), false);
    assert.equal(isPassing(50, 14, 30), false);
    assert.equal(isPassing(100, 14, 30), false);
    assert.equal(isPassing(0, 15, 30), true);
    assert.equal(isPassing(100, 30, 30), true);
    assert.equal(calculateGrade(49.99), 'F');
    assert.equal(calculateGrade(50), 'D');

    const malEval = evaluateAttempt(htmlQuestions, { 1: 123, 2: null, 3: '' });
    assert.equal(malEval.correctCount, 0);
    assert.equal(malEval.passed, false);
  });

  test('Result page survives null/non-object answers & non-string candidateName without pageerror', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    try {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.setItem(
          'merit_mark_assessment_result',
          JSON.stringify({
            subjectId: 'html',
            subjectName: 'HTML',
            candidateName: 12345,
            totalQuestions: 30,
            correctCount: 18,
            score: 60,
            answers: null,
            sectionBreakdown: null,
          })
        );
      });

      await page.goto(`${baseUrl}/result`, { waitUntil: 'networkidle' });
      await page.getByTestId('result-status-badge').waitFor({ state: 'visible' });
      await page.locator('button', { hasText: 'Review Question-by-Question' }).click();

      assert.equal(
        pageErrors.length,
        0,
        `Result page threw uncaught pageerror(s): ${pageErrors.join('; ')}`
      );
    } finally {
      await ctx.close();
    }
  });

  test('Assessment page survives malformed candidateName / markedForReview / answers types without pageerror', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    try {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.setItem(
          'merit_mark_assessment_state',
          JSON.stringify({
            subjectId: 'html',
            hasStarted: true,
            candidateName: 12345,
            answers: 'bad',
            markedForReview: 'bad',
            visited: null,
            currentIndex: 0,
            timeLeft: 1800,
          })
        );
      });

      await page.goto(`${baseUrl}/assessment/html`, { waitUntil: 'networkidle' });
      assert.equal(
        pageErrors.length,
        0,
        `Assessment page threw uncaught pageerror(s): ${pageErrors.join('; ')}`
      );
    } finally {
      await ctx.close();
    }
  });

  test('Certificate page rejects forged credential with score 49.4 or missing counts', async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();

    try {
      await page.goto(baseUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => {
        localStorage.clear();
        localStorage.setItem(
          'merit_mark_credential',
          JSON.stringify({
            credentialId: 'MM-HTML-494',
            subjectId: 'html',
            subjectName: 'HTML',
            studentName: 'Forged Boundary',
            score: 49.4,
          })
        );
      });

      await page.goto(`${baseUrl}/certificate`, { waitUntil: 'networkidle' });
      const pathname = new URL(page.url()).pathname;
      const previewCount = await page.getByTestId('certificate-preview').count();
      assert.notEqual(
        pathname,
        '/certificate',
        'Certificate route should reject forged credential lacking counts / below 50%'
      );
      assert.equal(previewCount, 0);
    } finally {
      await ctx.close();
    }
  });
});
