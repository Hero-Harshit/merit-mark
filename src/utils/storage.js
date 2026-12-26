const KEYS = {
  CREDENTIAL: 'merit_mark_credential',
  ASSESSMENT_RESULT: 'merit_mark_assessment_result',
  ASSESSMENT_STATE: 'merit_mark_assessment_state',
};

const getStorage = () => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
};

const safeParse = (raw) => {
  if (typeof raw !== 'string' || !raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const safeRead = (key) => {
  const storage = getStorage();
  if (!storage) return null;
  try {
    return safeParse(storage.getItem(key));
  } catch {
    return null;
  }
};

const safeWrite = (key, value) => {
  const storage = getStorage();
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const safeRemove = (key) => {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage removal errors in restricted environments
  }
};

export const saveCredential = (credential) => {
  if (!credential || typeof credential !== 'object') return false;
  return safeWrite(KEYS.CREDENTIAL, credential);
};

export const getCredential = () => {
  return safeRead(KEYS.CREDENTIAL);
};

export const clearCredential = () => {
  safeRemove(KEYS.CREDENTIAL);
};

export const saveAssessmentResult = (result) => {
  if (!result || typeof result !== 'object') return false;
  return safeWrite(KEYS.ASSESSMENT_RESULT, result);
};

export const getAssessmentResult = () => {
  return safeRead(KEYS.ASSESSMENT_RESULT);
};

/**
 * Persists active assessment progress scoped to a specific subjectId.
 * @param {object} state
 * @returns {boolean}
 */
export const saveAssessmentState = (state) => {
  if (!state || typeof state !== 'object' || typeof state.subjectId !== 'string' || !state.subjectId) {
    return false;
  }
  return safeWrite(KEYS.ASSESSMENT_STATE, state);
};

/**
 * Reads active assessment progress only if it belongs to the requested subjectId.
 * Prevents cross-subject state leakage when switching assessments.
 * @param {string} subjectId
 * @returns {object | null}
 */
export const getAssessmentState = (subjectId) => {
  if (typeof subjectId !== 'string' || !subjectId) return null;
  const parsed = safeRead(KEYS.ASSESSMENT_STATE);
  if (!parsed || parsed.subjectId !== subjectId) {
    return null;
  }
  return parsed;
};

/**
 * Clears active assessment state (optionally only if matching subjectId).
 * @param {string} [subjectId]
 */
export const clearAssessmentState = (subjectId) => {
  if (typeof subjectId === 'string' && subjectId) {
    const parsed = safeRead(KEYS.ASSESSMENT_STATE);
    if (parsed && parsed.subjectId !== subjectId) {
      return;
    }
  }
  safeRemove(KEYS.ASSESSMENT_STATE);
};
