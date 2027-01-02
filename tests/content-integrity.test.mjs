import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SUBJECT_IDS, subjects, getSubjectById } from '../src/data/subjects.js';
import { QUESTIONS_BY_SUBJECT, getQuestionsForSubject } from '../src/data/questions/index.js';
import { STUDY_GUIDES_BY_SUBJECT, getStudyGuide } from '../src/data/studyGuides/index.js';
import {
  BOOKS_LIBRARY,
  BOOK_LIBRARY_TABS,
  getBooksForLibraryTab,
  getBooksForSubject,
} from '../src/data/resources/books.js';
import { VIDEOS_BY_SUBJECT, getVideosForSubject } from '../src/data/resources/videos.js';
import { ROADMAPS, getRoadmapById } from '../src/data/roadmaps.js';
import { PASS_RATIO, isPassing, calculateGrade, evaluateAttempt } from '../src/utils/grading.js';
import {
  generateCredentialId,
  generateRollNumber,
  formatCompletionDate,
  formatCompletionTime,
} from '../src/utils/credential.js';
import {
  encodeCertificateToken,
  decodeCertificateToken,
  extractTokenFromInput,
  buildVerificationUrl,
} from '../src/utils/verification.js';
import {
  buildCertificateFilename,
  buildPdfFromJpegBytes,
} from '../src/utils/certificateGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const TEXT_EXTENSIONS = new Set([
  '.html',
  '.js',
  '.jsx',
  '.mjs',
  '.ts',
  '.tsx',
  '.css',
  '.json',
  '.svg',
]);

const collectTextFiles = (dirPath) => {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTextFiles(fullPath));
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results;
};

const SOURCE_FILES = [
  path.join(ROOT_DIR, 'index.html'),
  ...collectTextFiles(path.join(ROOT_DIR, 'src')),
];

const README_PATH = path.join(ROOT_DIR, 'README.md');
const DOC_AND_SOURCE_FILES = fs.existsSync(README_PATH)
  ? [...SOURCE_FILES, README_PATH]
  : SOURCE_FILES;

test('Branding & Copy Integrity: zero occurrences of "mock" or "dummy" in index.html, src/**, and README.md', () => {
  const hits = [];
  for (const filePath of DOC_AND_SOURCE_FILES) {
    const content = fs.readFileSync(filePath, 'utf8');
    const mockMatch = content.match(/mock/i);
    const dummyMatch = content.match(/dummy/i);
    if (mockMatch) {
      hits.push(`${path.relative(ROOT_DIR, filePath)} matched "mock": ${mockMatch[0]}`);
    }
    if (dummyMatch) {
      hits.push(`${path.relative(ROOT_DIR, filePath)} matched "dummy": ${dummyMatch[0]}`);
    }
  }
  assert.deepEqual(hits, [], `Found forbidden wording:\n${hits.join('\n')}`);
});

test('Typography Integrity: zero em dashes in index.html, src/**, and README.md', () => {
  const emDashRegex = /\u2014|&mdash;|&#8212;|&#x2014;/i;
  const hits = [];
  for (const filePath of DOC_AND_SOURCE_FILES) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (emDashRegex.test(line)) {
        hits.push(`${path.relative(ROOT_DIR, filePath)}:${idx + 1}: ${line.trim()}`);
      }
    });
  }
  assert.deepEqual(hits, [], `Found em dashes:\n${hits.join('\n')}`);
});

test('Free Access Integrity: zero monetization or paywall patterns in index.html and src/**', () => {
  const commonPatterns = [
    { name: 'paywall', regex: /paywall/i },
    { name: 'buy now', regex: /buy\s+now/i },
    { name: 'credit card', regex: /credit\s+card/i },
    { name: 'pricing', regex: /pricing/i },
    { name: 'subscription fee', regex: /subscription\s+fee/i },
    { name: 'dollar amount', regex: /\$\d+/ },
  ];

  const gitContentFiles = new Set([
    path.normalize('src/data/questions/git.js'),
    path.normalize('src/data/studyGuides/git.js'),
  ]);

  const hits = [];
  for (const filePath of SOURCE_FILES) {
    const relPath = path.normalize(path.relative(ROOT_DIR, filePath));
    const content = fs.readFileSync(filePath, 'utf8');

    for (const { name, regex } of commonPatterns) {
      const match = content.match(regex);
      if (match) {
        hits.push(`${relPath} matched ${name}: ${match[0]}`);
      }
    }

    // Check "checkout" in UI/code/non-Git content, and payment-context checkout in Git content
    const checkoutRegex = gitContentFiles.has(relPath)
      ? /checkout\s*(page|cart|flow|payment|price|session|now)/i
      : /\bcheckout\b/i;
    const checkoutMatch = content.match(checkoutRegex);
    if (checkoutMatch) {
      hits.push(`${relPath} matched checkout: ${checkoutMatch[0]}`);
    }
  }

  assert.deepEqual(hits, [], `Found monetization/paywall pattern:\n${hits.join('\n')}`);
});

test('Subjects Registry: all 12 canonical subjects configured with 30 Qs, 30 mins, and minPassCorrect 15', () => {
  const expectedIds = [
    'html',
    'css',
    'javascript',
    'react',
    'node',
    'python',
    'java',
    'sql',
    'git',
    'os',
    'networks',
    'cloud',
  ];
  assert.deepEqual(SUBJECT_IDS, expectedIds);
  assert.equal(subjects.length, 12);

  for (const id of expectedIds) {
    const subject = getSubjectById(id);
    assert.ok(subject, `Missing subject ${id}`);
    assert.equal(subject.id, id);
    assert.equal(subject.questionCount, 30);
    assert.equal(subject.durationMinutes, 30);
    assert.equal(subject.passThresholdPercent, 50);
    assert.equal(subject.minPassCorrect, 15);
    assert.equal(subject.assessmentPath, `/assessment/${id}`);
    assert.equal(subject.resourcePath, `/resources/${id}`);
    assert.equal(subject.tiers.length, 3);
    assert.deepEqual(
      subject.tiers.map((t) => [t.id, t.count]),
      [
        ['TIER-1', 10],
        ['TIER-2', 10],
        ['TIER-3', 10],
      ]
    );
  }

  assert.equal(getSubjectById('PYTHON')?.id, 'python');
  assert.equal(getSubjectById('unknown'), null);
  assert.equal(getSubjectById(''), null);
});

test('Question Banks: 12 subjects x 30 questions (360 total), strict 10/10/10 tier split, valid options & answers', () => {
  const expectedIds = [
    'html',
    'css',
    'javascript',
    'react',
    'node',
    'python',
    'java',
    'sql',
    'git',
    'os',
    'networks',
    'cloud',
  ];
  assert.deepEqual(Object.keys(QUESTIONS_BY_SUBJECT).sort(), [...expectedIds].sort());

  let totalCount = 0;

  for (const subjectId of expectedIds) {
    const bank = getQuestionsForSubject(subjectId);
    assert.ok(Array.isArray(bank), `Question bank missing for ${subjectId}`);
    assert.equal(bank.length, 30, `Expected 30 questions for ${subjectId}`);
    totalCount += bank.length;

    const seenIds = new Set();
    const seenPrompts = new Set();
    const tierCounts = { 'TIER-1': 0, 'TIER-2': 0, 'TIER-3': 0 };
    const diffCounts = { easy: 0, medium: 0, hard: 0 };

    for (const q of bank) {
      assert.equal(typeof q.id, 'number');
      assert.ok(q.id >= 1 && q.id <= 30, `${subjectId} invalid id ${q.id}`);
      assert.ok(!seenIds.has(q.id), `${subjectId} duplicate id ${q.id}`);
      seenIds.add(q.id);

      assert.equal(typeof q.question, 'string');
      const normalizedPrompt = q.question.trim().toLowerCase();
      assert.ok(normalizedPrompt.length > 10, `${subjectId} Q${q.id} prompt too short`);
      assert.ok(!seenPrompts.has(normalizedPrompt), `${subjectId} duplicate prompt at Q${q.id}`);
      seenPrompts.add(normalizedPrompt);

      assert.ok(tierCounts[q.sectionId] !== undefined, `${subjectId} Q${q.id} bad sectionId ${q.sectionId}`);
      tierCounts[q.sectionId] += 1;

      assert.ok(diffCounts[q.difficulty] !== undefined, `${subjectId} Q${q.id} bad difficulty ${q.difficulty}`);
      diffCounts[q.difficulty] += 1;

      if (q.sectionId === 'TIER-1') assert.equal(q.difficulty, 'easy');
      if (q.sectionId === 'TIER-2') assert.equal(q.difficulty, 'medium');
      if (q.sectionId === 'TIER-3') assert.equal(q.difficulty, 'hard');

      assert.ok(Array.isArray(q.options) && q.options.length === 4, `${subjectId} Q${q.id} must have 4 options`);
      const trimmedOpts = q.options.map((opt) => {
        assert.equal(typeof opt, 'string');
        assert.ok(opt.trim().length > 0, `${subjectId} Q${q.id} has empty option`);
        assert.ok(!/\(correct\)/i.test(opt), `${subjectId} Q${q.id} leaks "(Correct)" in option`);
        return opt.trim();
      });
      assert.equal(new Set(trimmedOpts).size, 4, `${subjectId} Q${q.id} options must be distinct`);

      assert.ok(
        q.options.includes(q.correctAnswer),
        `${subjectId} Q${q.id} correctAnswer must exactly match one option`
      );
      assert.equal(typeof q.explanation, 'string');
      assert.ok(q.explanation.trim().length > 10, `${subjectId} Q${q.id} explanation missing`);
    }

    assert.deepEqual(tierCounts, { 'TIER-1': 10, 'TIER-2': 10, 'TIER-3': 10 });
    assert.deepEqual(diffCounts, { easy: 10, medium: 10, hard: 10 });
  }

  assert.equal(totalCount, 360);
  assert.equal(getQuestionsForSubject('nonexistent'), null);
});

test('Study Guides: barrel index and all 12 study guides have complete theory-only modules and quick reference', () => {
  assert.deepEqual(Object.keys(STUDY_GUIDES_BY_SUBJECT).sort(), [...SUBJECT_IDS].sort());
  assert.equal(getStudyGuide('unknown'), null);
  assert.equal(getStudyGuide(''), null);

  for (const subjectId of SUBJECT_IDS) {
    const guide = getStudyGuide(subjectId);
    assert.ok(guide, `Missing study guide for ${subjectId}`);
    assert.equal(guide, STUDY_GUIDES_BY_SUBJECT[subjectId]);
    assert.equal(guide.subjectId, subjectId);
    assert.equal(typeof guide.title, 'string');
    assert.ok(guide.title.trim().length > 0);
    assert.equal(typeof guide.overview, 'string');
    assert.ok(guide.overview.trim().length > 20);
    assert.ok(guide.estimatedReadMinutes > 0);

    assert.ok(Array.isArray(guide.modules) && guide.modules.length >= 3);
    const tiers = guide.modules.map((m) => m.tier);
    assert.ok(tiers.includes('Foundation'), `${subjectId} missing Foundation module`);
    assert.ok(tiers.includes('Intermediate'), `${subjectId} missing Intermediate module`);
    assert.ok(tiers.includes('Advanced'), `${subjectId} missing Advanced module`);

    for (const mod of guide.modules) {
      assert.ok(mod.id && mod.title && mod.summary);
      assert.ok(Array.isArray(mod.keyConcepts) && mod.keyConcepts.length >= 2);
      for (const concept of mod.keyConcepts) {
        assert.ok(concept.term?.trim() && concept.description?.trim());
      }
      assert.equal(
        mod.codeExamples,
        undefined,
        `${subjectId} ${mod.id} should not contain codeExamples`
      );
    }

    assert.ok(Array.isArray(guide.quickReference) && guide.quickReference.length >= 5);
    for (const row of guide.quickReference) {
      assert.ok(row.item?.trim() && row.description?.trim());
      assert.equal(row.syntax, undefined, `${subjectId} quickReference should not contain syntax`);
    }
  }
});

test('Grading Utility: >= 50% threshold (14/30 fails, 15/30 passes) & grade boundaries', () => {
  assert.equal(PASS_RATIO, 0.5);

  assert.equal(isPassing(0, 0, 30), false);
  assert.equal(isPassing((14 / 30) * 100, 14, 30), false);
  assert.equal(isPassing(50, 15, 30), true);
  assert.equal(isPassing(53.3333, 16, 30), true);
  assert.equal(isPassing(100, 30, 30), true);

  assert.equal(isPassing(49.99), false);
  assert.equal(isPassing(50), true);

  assert.equal(calculateGrade(0), 'F');
  assert.equal(calculateGrade((14 / 30) * 100), 'F');
  assert.equal(calculateGrade(49.99), 'F');
  assert.equal(calculateGrade(50), 'D');
  assert.equal(calculateGrade((15 / 30) * 100), 'D');
  assert.equal(calculateGrade((16 / 30) * 100), 'D');
  assert.equal(calculateGrade(60), 'C');
  assert.equal(calculateGrade(70), 'B');
  assert.equal(calculateGrade(80), 'A');
  assert.equal(calculateGrade(90), 'O');
  assert.equal(calculateGrade(100), 'O');

  const pyQuestions = getQuestionsForSubject('python');
  // 10 easy (2 each = 20) + 9 medium (3 each = 27) = 47 / 100 -> FAIL
  const fortySevenMarks = {};
  pyQuestions.forEach((q, idx) => {
    fortySevenMarks[q.id] =
      idx < 19
        ? q.correctAnswer
        : q.options.find((opt) => opt !== q.correctAnswer);
  });
  const failEval = evaluateAttempt(pyQuestions, fortySevenMarks);
  assert.equal(failEval.correctCount, 19);
  assert.equal(failEval.marksObtained, 47);
  assert.equal(failEval.totalMarks, 100);
  assert.equal(failEval.attemptedCount, 30);
  assert.equal(failEval.passed, false);
  assert.equal(failEval.grade, 'F');

  // 10 easy (2 each = 20) + 10 medium (3 each = 30) = 50 / 100 -> PASS (Grade D)
  const fiftyMarks = { ...fortySevenMarks };
  fiftyMarks[pyQuestions[19].id] = pyQuestions[19].correctAnswer;
  const passEval = evaluateAttempt(pyQuestions, fiftyMarks);
  assert.equal(passEval.correctCount, 20);
  assert.equal(passEval.marksObtained, 50);
  assert.equal(passEval.totalMarks, 100);
  assert.equal(passEval.passed, true);
  assert.equal(passEval.grade, 'D');

  // All 30 correct = 20 + 30 + 50 = 100 / 100 -> PASS (Grade O)
  const allCorrect = {};
  pyQuestions.forEach((q) => {
    allCorrect[q.id] = q.correctAnswer;
  });
  const perfectEval = evaluateAttempt(pyQuestions, allCorrect);
  assert.equal(perfectEval.marksObtained, 100);
  assert.equal(perfectEval.totalMarks, 100);
  assert.equal(perfectEval.passed, true);
  assert.equal(perfectEval.grade, 'O');
});

test('Credential & Certificate Filename Helpers', () => {
  const credId = generateCredentialId('P4D-PY-102');
  assert.match(credId, /^P4D-PY-[A-Z0-9]{6}$/);

  const roll = generateRollNumber();
  assert.match(roll, /^P4D27-\d{6}$/);

  const fixedDate = new Date('2026-12-26T19:45:12Z');
  assert.match(formatCompletionDate(fixedDate), /^\d{2}\/\d{2}\/\d{4}$/);
  assert.match(formatCompletionTime(fixedDate), /^\d{2}:\d{2}$/);

  assert.equal(
    buildCertificateFilename('Aarav Sharma', 'Python'),
    'Pages4Dev-Certificate-Python-Aarav-Sharma.pdf'
  );
  assert.equal(
    buildCertificateFilename('  Jane O\'Connor  ', 'Node.js'),
    'Pages4Dev-Certificate-Node-js-Jane-O-Connor.pdf'
  );

  // Validate pure-JS PDF 1.4 writer output structure and clickable URI annotation
  const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0xff, 0xd9]);
  const sampleUrl = 'https://pages4dev.pages.dev/verify/P4D1-TEST-123456';
  const pdfBytes = buildPdfFromJpegBytes(fakeJpeg, {
    imageWidth: 1920,
    imageHeight: 1358,
    verifyUrl: sampleUrl,
    linkRect: { left: 400, right: 1520, top: 1278, bottom: 1318 },
  });
  const pdfText = new TextDecoder('latin1').decode(pdfBytes);
  assert.ok(pdfText.startsWith('%PDF-1.4\n'), 'PDF must start with %PDF-1.4 header');
  assert.ok(pdfText.includes('/MediaBox [0 0 841.89 595.28]'), 'PDF must be A4 landscape');
  assert.ok(pdfText.includes('/Filter /DCTDecode'), 'PDF must embed JPEG image stream');
  assert.ok(pdfText.includes(`/URI (${sampleUrl})`), 'PDF must include clickable verification URI');
  assert.ok(pdfText.includes('%%EOF'), 'PDF must end with %%EOF');
});

test('Repository Readiness: .node-version is 22 and README.md exists', () => {
  const nodeVersionPath = path.join(ROOT_DIR, '.node-version');
  assert.ok(fs.existsSync(nodeVersionPath), 'Missing .node-version file');
  assert.equal(fs.readFileSync(nodeVersionPath, 'utf8').trim(), '22');
  assert.ok(fs.existsSync(README_PATH), 'Missing README.md');
});

test('Pass Wording & 2027 Consistency: zero "15 out of 30", "© 2027 Pages4Dev", P4D27-, no stale 2026 copyright/session IDs', () => {
  const forbiddenPassCopy = [];
  const stale2026Hits = [];

  for (const filePath of DOC_AND_SOURCE_FILES) {
    const relPath = path.relative(ROOT_DIR, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    if (/15\s+out\s+of\s+30/i.test(content)) {
      forbiddenPassCopy.push(relPath);
    }
    if (/(?:©|copyright)\s*2026|2026\s+Pages4Dev|2026\s+Merit\s+Mark|MM26-|P4D26-/i.test(content)) {
      stale2026Hits.push(relPath);
    }
  }

  assert.deepEqual(
    forbiddenPassCopy,
    [],
    `Found "15 out of 30" wording in: ${forbiddenPassCopy.join(', ')}`
  );
  assert.deepEqual(
    stale2026Hits,
    [],
    `Found stale 2026 copyright or MM26- session ID in: ${stale2026Hits.join(', ')}`
  );

  const footerSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/Footer.jsx'), 'utf8');
  assert.ok(footerSrc.includes('© 2027 Pages4Dev'), 'Footer.jsx must display "© 2027 Pages4Dev"');

  const credentialSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/utils/credential.js'), 'utf8');
  assert.match(credentialSrc, /P4D27-/, 'credential.js must generate P4D27- session IDs');
});

test('Theme Palette, Certificate Aspect Ratio (1920/1358), and Circular Logos in source', () => {
  const cssSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/index.css'), 'utf8');
  for (const hex of ['#040d09', '#0e2e21', '#cfb05c', '#e6cb7a', '#3ea37e', '#f2efe6']) {
    assert.ok(
      cssSrc.toLowerCase().includes(hex),
      `src/index.css missing required theme color ${hex}`
    );
  }
  assert.match(
    cssSrc,
    /aspect-ratio:\s*1920\s*\/\s*1358/,
    'src/index.css must declare aspect-ratio: 1920 / 1358 for certificates'
  );

  const certGenSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/utils/certificateGenerator.js'),
    'utf8'
  );
  assert.match(certGenSrc, /CANVAS_WIDTH\s*=\s*1920/);
  assert.match(certGenSrc, /CANVAS_HEIGHT\s*=\s*1358/);
  assert.match(certGenSrc, /\/certificate-bg\.webp/);

  // Verify logo style definitions in Navbar.jsx, Footer.jsx, and Assessment.jsx are circular (50%)
  const assertCircularBorderRadius = (styleSnippet, label) => {
    const matches = [...styleSnippet.matchAll(/borderRadius\s*:\s*([^,\n}]+)/gi)];
    assert.ok(matches.length > 0, `${label} must define borderRadius: '50%'`);
    for (const m of matches) {
      const raw = m[1].trim().replace(/^['"]|['"]$/g, '');
      assert.equal(
        raw,
        '50%',
        `${label} must have borderRadius '50%' (found: ${m[1].trim()})`
      );
    }
  };

  const navbarSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/Navbar.jsx'), 'utf8');
  const brandMarkMatch = navbarSrc.match(/const BrandMark\s*=[\s\S]*?^\};/m);
  assert.ok(brandMarkMatch, 'Could not locate BrandMark in Navbar.jsx');
  assertCircularBorderRadius(brandMarkMatch[0], 'Navbar.jsx BrandMark');

  const footerSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/Footer.jsx'), 'utf8');
  const footerLogoStyle = footerSrc.match(/brandLogo:\s*\{[^}]*\}/);
  assert.ok(footerLogoStyle, 'Could not locate brandLogo style in Footer.jsx');
  assertCircularBorderRadius(footerLogoStyle[0], 'Footer.jsx brandLogo');

  const assessmentSrc = fs.readFileSync(
    path.join(ROOT_DIR, 'src/pages/Assessment.jsx'),
    'utf8'
  );
  const assessmentLogoStyle = assessmentSrc.match(/topBarLogo:\s*\{[^}]*\}/);
  assert.ok(assessmentLogoStyle, 'Could not locate topBarLogo style in Assessment.jsx');
  assertCircularBorderRadius(assessmentLogoStyle[0], 'Assessment.jsx topBarLogo');
  const assessmentLogoWrapStyle = assessmentSrc.match(/topBarLogoWrap:\s*\{[^}]*\}/);
  if (assessmentLogoWrapStyle) {
    assertCircularBorderRadius(assessmentLogoWrapStyle[0], 'Assessment.jsx topBarLogoWrap');
  }
});

test('InlineText Token Integrity: zero unbalanced ** outside backtick spans in questions & studyGuides', () => {
  const errors = [];

  const checkProse = (location, text) => {
    if (typeof text !== 'string' || !text.includes('**')) return;
    const stripped = text.replace(/`[^`]*`/g, '');
    const tokens = stripped.match(/\*\*/g);
    if (tokens && tokens.length % 2 !== 0) {
      errors.push(`${location}: unbalanced "**" outside backticks -> ${text}`);
    }
  };

  for (const subjectId of SUBJECT_IDS) {
    const bank = getQuestionsForSubject(subjectId);
    for (const q of bank) {
      checkProse(`questions/${subjectId} Q${q.id} question`, q.question);
      checkProse(`questions/${subjectId} Q${q.id} explanation`, q.explanation);
      checkProse(`questions/${subjectId} Q${q.id} topic`, q.topic);
      q.options.forEach((opt, idx) => {
        checkProse(`questions/${subjectId} Q${q.id} option[${idx}]`, opt);
      });
    }

    const guide = getStudyGuide(subjectId);
    const walkGuide = (val, keyPath) => {
      if (typeof val === 'string') {
        if (keyPath.endsWith('.code') || keyPath.endsWith('.syntax')) return;
        checkProse(`studyGuides/${subjectId} ${keyPath}`, val);
      } else if (Array.isArray(val)) {
        val.forEach((item, idx) => walkGuide(item, `${keyPath}[${idx}]`));
      } else if (val && typeof val === 'object') {
        for (const [k, v] of Object.entries(val)) {
          walkGuide(v, `${keyPath}.${k}`);
        }
      }
    };
    walkGuide(guide, 'guide');
  }

  assert.deepEqual(
    errors,
    [],
    `Found unbalanced "**" markers outside backtick spans:\n${errors.join('\n')}`
  );
});

test('Stateless Verification Tokens: round-trip all 12 subjects, Unicode names, custom totalMarks, and tamper rejection', () => {
  for (const subjectId of SUBJECT_IDS) {
    const token = encodeCertificateToken({
      studentName: 'Aarav Sharma',
      subjectId,
      marksObtained: 74,
      totalMarks: 100,
      submittedAtIso: '2027-03-14T09:30:00.000Z',
    });
    assert.match(token, /^P4D1-[A-Za-z0-9\-_]+-[A-Z0-9]{6}$/);
    const decoded = decodeCertificateToken(token);
    assert.equal(decoded.valid, true, `Failed decode for ${subjectId}`);
    assert.equal(decoded.version, 1);
    assert.equal(decoded.studentName, 'Aarav Sharma');
    assert.equal(decoded.subjectId, subjectId);
    assert.equal(decoded.marksObtained, 74);
    assert.equal(decoded.totalMarks, 100);
    assert.equal(decoded.score, 74);
    assert.match(decoded.completionDate, /^\d{2}\/\d{2}\/\d{4}$/);
    assert.match(decoded.completionTime, /^\d{2}:\d{2}$/);
  }

  // Hyphens, apostrophes, Unicode & non-100 future totalMarks
  const unicodeToken = encodeCertificateToken({
    studentName: "Mary-Jane O'Connor",
    subjectId: 'python',
    marksObtained: 120,
    totalMarks: 150,
    completionDate: '29/12/2027',
    completionTime: '14:05',
  });
  const unicodeDecoded = decodeCertificateToken(unicodeToken);
  assert.equal(unicodeDecoded.valid, true);
  assert.equal(unicodeDecoded.studentName, "Mary-Jane O'Connor");
  assert.equal(unicodeDecoded.marksObtained, 120);
  assert.equal(unicodeDecoded.totalMarks, 150);
  assert.equal(unicodeDecoded.score, 80);

  // URL extraction helper
  const url = buildVerificationUrl(unicodeToken);
  assert.ok(url.startsWith('https://pages4dev.pages.dev/verify/P4D1-'));
  assert.equal(extractTokenFromInput(url), unicodeToken);

  // Tamper rejection (flip last char) & failing-score rejection (< 50%)
  const lastChar = unicodeToken.slice(-1);
  const tampered = unicodeToken.slice(0, -1) + (lastChar === 'A' ? 'B' : 'A');
  assert.equal(decodeCertificateToken(tampered).valid, false);
  assert.equal(decodeCertificateToken('P4D1-not-valid').valid, false);
  assert.equal(decodeCertificateToken('').valid, false);

  const failing10 = encodeCertificateToken({
    studentName: 'Aarav Sharma',
    subjectId: 'python',
    marksObtained: 10,
    totalMarks: 100,
    submittedAtIso: '2027-03-14T09:30:00.000Z',
  });
  const failing49 = encodeCertificateToken({
    studentName: 'Aarav Sharma',
    subjectId: 'python',
    marksObtained: 49,
    totalMarks: 100,
    submittedAtIso: '2027-03-14T09:30:00.000Z',
  });
  const passing50 = encodeCertificateToken({
    studentName: 'Aarav Sharma',
    subjectId: 'python',
    marksObtained: 50,
    totalMarks: 100,
    submittedAtIso: '2027-03-14T09:30:00.000Z',
  });
  assert.equal(decodeCertificateToken(failing10).valid, false);
  assert.match(decodeCertificateToken(failing10).reason, /50%/);
  assert.equal(decodeCertificateToken(failing49).valid, false);
  assert.equal(decodeCertificateToken(passing50).valid, true);
});

test('SEO, Open Graph, robots.txt, sitemap.xml, and Footer Verify link', () => {
  const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  for (const tag of [
    'rel="canonical" href="https://pages4dev.pages.dev/"',
    'property="og:title"',
    'property="og:description"',
    'property="og:image" content="https://pages4dev.pages.dev/og-image.png"',
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'name="twitter:card" content="summary_large_image"',
    'name="twitter:image" content="https://pages4dev.pages.dev/og-image.png"',
  ]) {
    assert.ok(indexHtml.includes(tag), `index.html missing meta tag: ${tag}`);
  }

  const ogPath = path.join(ROOT_DIR, 'public/og-image.png');
  assert.ok(fs.existsSync(ogPath), 'Missing public/og-image.png');
  const ogBytes = fs.readFileSync(ogPath);
  assert.equal(ogBytes.subarray(12, 16).toString('ascii'), 'IHDR');
  assert.equal(ogBytes.readUInt32BE(16), 1200, 'og-image.png width must be 1200');
  assert.equal(ogBytes.readUInt32BE(20), 630, 'og-image.png height must be 630');

  const robots = fs.readFileSync(path.join(ROOT_DIR, 'public/robots.txt'), 'utf8');
  assert.ok(robots.includes('Sitemap: https://pages4dev.pages.dev/sitemap.xml'));
  assert.ok(robots.includes('Disallow: /result'));
  assert.ok(robots.includes('Disallow: /certificate'));

  const sitemap = fs.readFileSync(path.join(ROOT_DIR, 'public/sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://pages4dev.pages.dev/</loc>'));
  assert.ok(sitemap.includes('<loc>https://pages4dev.pages.dev/assessments</loc>'));
  assert.ok(sitemap.includes('<loc>https://pages4dev.pages.dev/resources</loc>'));
  assert.ok(sitemap.includes('<loc>https://pages4dev.pages.dev/roadmaps</loc>'));
  assert.ok(sitemap.includes('<loc>https://pages4dev.pages.dev/verify</loc>'));
  for (const id of SUBJECT_IDS) {
    assert.ok(
      sitemap.includes(`<loc>https://pages4dev.pages.dev/resources/${id}</loc>`),
      `sitemap.xml missing /resources/${id}`
    );
    assert.ok(
      sitemap.includes(`<loc>https://pages4dev.pages.dev/assessment/${id}</loc>`),
      `sitemap.xml missing /assessment/${id}`
    );
  }

  const footerSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/Footer.jsx'), 'utf8');
  assert.ok(footerSrc.includes('to="/verify"'), 'Footer.jsx must include subtle Verify link');
});

test('Pages4Dev PDF Book Library & Curated Videos: all 15 local PDFs + covers exist, <25MB, and all 12 subjects have 4 verified videos', () => {
  assert.equal(BOOKS_LIBRARY.length, 15);
  assert.deepEqual(getBooksForSubject('unknown'), []);
  assert.equal(getBooksForLibraryTab('all').length, 15);

  const bookIds = new Set();
  for (const book of BOOKS_LIBRARY) {
    assert.ok(book.id && !bookIds.has(book.id), `Duplicate or missing book id: ${book.id}`);
    bookIds.add(book.id);
    assert.ok(book.title?.trim() && book.subtitle?.trim() && book.pages > 0);
    assert.ok(book.pdfUrl.startsWith('/books/') && book.pdfUrl.endsWith('.pdf'));
    assert.ok(book.coverUrl.startsWith('/books/covers/') && book.coverUrl.endsWith('.webp'));

    const pdfPath = path.join(ROOT_DIR, 'public', book.pdfUrl);
    assert.ok(fs.existsSync(pdfPath), `Missing PDF file: ${pdfPath}`);
    const pdfSize = fs.statSync(pdfPath).size;
    assert.ok(pdfSize > 10000 && pdfSize < 25 * 1024 * 1024, `Invalid PDF size for ${book.filename}: ${pdfSize}`);

    const coverPath = path.join(ROOT_DIR, 'public', book.coverUrl);
    assert.ok(fs.existsSync(coverPath), `Missing book cover: ${coverPath}`);
    assert.ok(fs.statSync(coverPath).size > 1000, `Empty cover image: ${coverPath}`);
  }

  for (const tab of BOOK_LIBRARY_TABS) {
    assert.ok(
      getBooksForLibraryTab(tab.id).length >= 1,
      `Book library tab "${tab.id}" has zero books`
    );
  }

  assert.deepEqual(Object.keys(VIDEOS_BY_SUBJECT).sort(), [...SUBJECT_IDS].sort());
  assert.deepEqual(getVideosForSubject('unknown'), []);

  for (const id of SUBJECT_IDS) {
    const videos = getVideosForSubject(id);
    assert.ok(
      videos.length >= 10 && videos.length <= 20,
      `${id} must have 10-20 curated YouTube videos (got ${videos.length})`
    );
    const ids = new Set();
    const videoIds = new Set();
    for (const video of videos) {
      assert.ok(video.id && !ids.has(video.id), `${id} duplicate or missing video id: ${video.id}`);
      ids.add(video.id);
      assert.match(video.videoId, /^[A-Za-z0-9_-]{11}$/, `${id} invalid YouTube videoId: ${video.videoId}`);
      assert.ok(!videoIds.has(video.videoId), `${id} duplicate YouTube videoId: ${video.videoId}`);
      videoIds.add(video.videoId);
      assert.equal(
        video.url,
        `https://www.youtube.com/watch?v=${video.videoId}`,
        `${id} video ${video.id} URL must match videoId`
      );
      assert.ok(
        video.title?.trim() &&
          video.creator?.trim() &&
          video.duration?.trim() &&
          video.format?.trim() &&
          video.level?.trim() &&
          video.summary?.trim()
      );
    }
  }
});

test('Learning Roadmaps: Frontend, Backend, and CS tracks resolve all linked subjects and local PDF books', () => {
  assert.deepEqual(
    ROADMAPS.map((r) => r.id),
    ['frontend', 'backend', 'cs']
  );
  assert.equal(getRoadmapById('unknown'), null);
  assert.equal(getRoadmapById('frontend')?.title, 'Frontend Developer');
  assert.equal(getRoadmapById('backend')?.title, 'Backend Developer');
  assert.equal(getRoadmapById('cs')?.title, 'CS Fundamentals');

  for (const track of ROADMAPS) {
    assert.ok(Array.isArray(track.flowLabels) && track.flowLabels.length >= 3);
    assert.ok(Array.isArray(track.steps) && track.steps.length >= 3);
    for (const step of track.steps) {
      const items = step.isChoice ? step.choices : [step];
      for (const item of items) {
        if (item.subjectId) {
          assert.ok(getSubjectById(item.subjectId), `Invalid subjectId in roadmap ${track.id}: ${item.subjectId}`);
        }
        if (item.book) {
          const pdfPath = path.join(ROOT_DIR, 'public', item.book.pdfUrl);
          assert.ok(fs.existsSync(pdfPath), `Missing roadmap PDF: ${pdfPath}`);
        }
      }
    }
  }
});
