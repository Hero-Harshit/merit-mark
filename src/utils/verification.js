import { getSubjectById } from '../data/subjects.js';
import { formatCompletionDate, formatCompletionTime } from './credential.js';
import { PASS_RATIO } from './grading.js';

export const CURRENT_CERT_VERSION = 1;
export const PUBLIC_SITE_URL = 'https://pages4dev.pages.dev';

// Fixed epoch: 2026-01-01T00:00:00Z (stores timestamp as integer minutes)
const EPOCH_MS = Date.UTC(2026, 0, 1, 0, 0, 0);
const TOKEN_SALT = 'P4D-V1-VERIFY-SALT-2027';

// Append-only short aliases for compact URLs. Never delete or reuse an existing alias.
const SUBJECT_TO_ALIAS = {
  html: 'html',
  css: 'css',
  javascript: 'js',
  react: 'react',
  node: 'node',
  python: 'py',
  java: 'java',
  sql: 'sql',
  git: 'git',
  os: 'os',
  networks: 'net',
  cloud: 'cloud',
};

const ALIAS_TO_SUBJECT_ID = Object.fromEntries(
  Object.entries(SUBJECT_TO_ALIAS).map(([id, alias]) => [alias, id])
);

const utf8ToBase64Url = (str) => {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof btoa === 'function'
      ? btoa(binary)
      : Buffer.from(bytes).toString('base64');
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const base64UrlToUtf8 = (input) => {
  if (typeof input !== 'string' || !/^[A-Za-z0-9\-_]+$/.test(input)) {
    throw new Error('Invalid base64url characters');
  }
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  let bytes;
  if (typeof atob === 'function') {
    const binary = atob(padded);
    bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
  } else {
    bytes = new Uint8Array(Buffer.from(padded, 'base64'));
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
};

// Deterministic 32-bit FNV-1a checksum encoded as 6 uppercase base36 chars
const computeChecksum = (value) => {
  let hash = 0x811c9dc5;
  const salted = `${TOKEN_SALT}:${value}`;
  for (let i = 0; i < salted.length; i += 1) {
    hash ^= salted.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const unsigned = hash >>> 0;
  return unsigned.toString(36).toUpperCase().padStart(6, '0').slice(-6);
};

const parseCompletionMinutes = (credential) => {
  if (typeof credential?.submittedAtIso === 'string' && credential.submittedAtIso) {
    const parsed = Date.parse(credential.submittedAtIso);
    if (!Number.isNaN(parsed)) {
      return Math.max(0, Math.floor((parsed - EPOCH_MS) / 60000));
    }
  }

  // Parse dd/mm/yyyy + hh:mm if available
  const dateStr = typeof credential?.completionDate === 'string' ? credential.completionDate.trim() : '';
  const timeStr = typeof credential?.completionTime === 'string' ? credential.completionTime.trim() : '';
  const dateMatch = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dateMatch) {
    const day = Number(dateMatch[1]);
    const month = Number(dateMatch[2]) - 1;
    const year = Number(dateMatch[3]);
    const timeMatch = timeStr.match(/^(\d{2}):(\d{2})$/);
    const hour = timeMatch ? Number(timeMatch[1]) : 0;
    const minute = timeMatch ? Number(timeMatch[2]) : 0;
    const localDate = new Date(year, month, day, hour, minute, 0, 0);
    if (!Number.isNaN(localDate.getTime())) {
      return Math.max(0, Math.floor((localDate.getTime() - EPOCH_MS) / 60000));
    }
  }

  return Math.max(0, Math.floor((Date.now() - EPOCH_MS) / 60000));
};

/**
 * Encodes a certificate credential into a compact, versioned, checksum-protected token.
 * Format: P4D{version}-{base64urlPayload}-{checksum}
 * @param {object} credential
 * @returns {string}
 */
export const encodeCertificateToken = (credential) => {
  const version = CURRENT_CERT_VERSION;
  const studentName = String(credential?.studentName || '').trim();
  const subjectId = String(credential?.subjectId || '').trim().toLowerCase();
  const subjectAlias = SUBJECT_TO_ALIAS[subjectId] || subjectId || 'general';
  const marksObtained = Number.isFinite(credential?.marksObtained)
    ? Math.round(credential.marksObtained)
    : Number.isFinite(credential?.score)
      ? Math.round(credential.score)
      : 0;
  const totalMarks =
    Number.isFinite(credential?.totalMarks) && credential.totalMarks > 0
      ? Math.round(credential.totalMarks)
      : 100;
  const minutes = parseCompletionMinutes(credential);

  const payload = utf8ToBase64Url(
    JSON.stringify([studentName, subjectAlias, marksObtained, totalMarks, minutes])
  );
  const body = `P4D${version}-${payload}`;
  const checksum = computeChecksum(body);
  return `${body}-${checksum}`;
};

/**
 * Decodes and validates a certificate verification token.
 * @param {string} rawToken
 * @returns {{
 *   valid: true,
 *   token: string,
 *   version: number,
 *   studentName: string,
 *   subjectId: string,
 *   subjectName: string,
 *   marksObtained: number,
 *   totalMarks: number,
 *   score: number,
 *   completionDate: string,
 *   completionTime: string,
 * } | {
 *   valid: false,
 *   reason: string,
 * }}
 */
export const decodeCertificateToken = (rawToken) => {
  if (typeof rawToken !== 'string') {
    return { valid: false, reason: 'No certificate ID provided.' };
  }

  const trimmed = rawToken.trim();
  const match = trimmed.match(/^(P4D(\d+)-([A-Za-z0-9\-_]+))-([A-Z0-9]{6})$/);
  if (!match) {
    return { valid: false, reason: 'Certificate ID format is invalid.' };
  }

  const body = match[1];
  const version = Number(match[2]);
  const payloadB64 = match[3];
  const providedChecksum = match[4];

  if (!Number.isInteger(version) || version < 1 || version > CURRENT_CERT_VERSION) {
    return { valid: false, reason: 'Unsupported certificate version.' };
  }

  const expectedChecksum = computeChecksum(body);
  if (providedChecksum !== expectedChecksum) {
    return { valid: false, reason: 'Certificate ID checksum does not match.' };
  }

  let parsed;
  try {
    parsed = JSON.parse(base64UrlToUtf8(payloadB64));
  } catch {
    return { valid: false, reason: 'Certificate payload could not be decoded.' };
  }

  if (!Array.isArray(parsed) || parsed.length !== 5) {
    return { valid: false, reason: 'Certificate data structure is invalid.' };
  }

  const [studentName, subjectAlias, marksObtained, totalMarks, minutes] = parsed;

  if (typeof studentName !== 'string' || !studentName.trim()) {
    return { valid: false, reason: 'Missing student name.' };
  }
  if (typeof subjectAlias !== 'string' || !subjectAlias.trim()) {
    return { valid: false, reason: 'Missing subject code.' };
  }
  if (
    typeof marksObtained !== 'number' ||
    typeof totalMarks !== 'number' ||
    !Number.isFinite(marksObtained) ||
    !Number.isFinite(totalMarks) ||
    totalMarks <= 0 ||
    marksObtained < 0 ||
    marksObtained > totalMarks
  ) {
    return { valid: false, reason: 'Invalid certificate score.' };
  }
  if (marksObtained / totalMarks < PASS_RATIO) {
    return { valid: false, reason: 'Score does not meet the 50% passing requirement.' };
  }
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes < 0) {
    return { valid: false, reason: 'Invalid certificate timestamp.' };
  }

  const subjectId = ALIAS_TO_SUBJECT_ID[subjectAlias] || subjectAlias;
  const subject = getSubjectById(subjectId);
  const subjectName = subject ? subject.name : subjectAlias.toUpperCase();

  const completionDateObj = new Date(EPOCH_MS + minutes * 60000);
  const score = Math.round((marksObtained / totalMarks) * 100);

  return {
    valid: true,
    token: trimmed,
    version,
    studentName: studentName.trim(),
    subjectId,
    subjectName,
    marksObtained,
    totalMarks,
    score,
    completionDate: formatCompletionDate(completionDateObj),
    completionTime: formatCompletionTime(completionDateObj),
  };
};

/**
 * Extracts a clean token if the user pasted a full URL or just the token itself.
 * @param {string} input
 * @returns {string}
 */
export const extractTokenFromInput = (input) => {
  if (typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';

  const pathMatch = trimmed.match(/\/verify\/(P4D\d+-[A-Za-z0-9\-_]+-[A-Z0-9]{6})/i);
  if (pathMatch) return pathMatch[1];

  const queryMatch = trimmed.match(/[?&]id=(P4D\d+-[A-Za-z0-9\-_]+-[A-Z0-9]{6})/i);
  if (queryMatch) return queryMatch[1];

  return trimmed;
};

/**
 * Builds the canonical public verification URL for a certificate token.
 * @param {string} token
 * @returns {string}
 */
export const buildVerificationUrl = (token) => {
  const clean = typeof token === 'string' ? token.trim() : '';
  return `${PUBLIC_SITE_URL}/verify/${clean}`;
};

/**
 * Builds the display URL without protocol for sleek footer placement on certificates.
 * @param {string} token
 * @returns {string}
 */
export const buildDisplayVerificationUrl = (token) => {
  const clean = typeof token === 'string' ? token.trim() : '';
  const host = PUBLIC_SITE_URL.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  return `${host}/verify/${clean}`;
};
