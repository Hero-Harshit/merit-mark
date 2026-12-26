import { htmlQuestions } from './html.js';
import { cssQuestions } from './css.js';
import { javascriptQuestions } from './javascript.js';
import { reactQuestions } from './react.js';
import { nodeQuestions } from './node.js';
import { pythonQuestions } from './python.js';
import { javaQuestions } from './java.js';
import { sqlQuestions } from './sql.js';
import { gitQuestions } from './git.js';
import { osQuestions } from './os.js';
import { networksQuestions } from './networks.js';
import { cloudQuestions } from './cloud.js';

export const QUESTIONS_BY_SUBJECT = {
  html: htmlQuestions,
  css: cssQuestions,
  javascript: javascriptQuestions,
  react: reactQuestions,
  node: nodeQuestions,
  python: pythonQuestions,
  java: javaQuestions,
  sql: sqlQuestions,
  git: gitQuestions,
  os: osQuestions,
  networks: networksQuestions,
  cloud: cloudQuestions,
};

/**
 * Returns the 30-question array for a canonical subjectId, or null if invalid.
 * @param {string} subjectId
 * @returns {Array<object> | null}
 */
export const getQuestionsForSubject = (subjectId) => {
  if (typeof subjectId !== 'string') return null;
  const normalized = subjectId.trim().toLowerCase();
  if (!normalized || !Object.prototype.hasOwnProperty.call(QUESTIONS_BY_SUBJECT, normalized)) {
    return null;
  }
  return QUESTIONS_BY_SUBJECT[normalized];
};
