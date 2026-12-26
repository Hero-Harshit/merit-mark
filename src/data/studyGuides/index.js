import { htmlStudyGuide } from './html.js';
import { cssStudyGuide } from './css.js';
import { javascriptStudyGuide } from './javascript.js';
import { reactStudyGuide } from './react.js';
import { nodeStudyGuide } from './node.js';
import { pythonStudyGuide } from './python.js';
import { javaStudyGuide } from './java.js';
import { sqlStudyGuide } from './sql.js';
import { gitStudyGuide } from './git.js';
import { osStudyGuide } from './os.js';
import { networksStudyGuide } from './networks.js';
import { cloudStudyGuide } from './cloud.js';

export const STUDY_GUIDES_BY_SUBJECT = {
  html: htmlStudyGuide,
  css: cssStudyGuide,
  javascript: javascriptStudyGuide,
  react: reactStudyGuide,
  node: nodeStudyGuide,
  python: pythonStudyGuide,
  java: javaStudyGuide,
  sql: sqlStudyGuide,
  git: gitStudyGuide,
  os: osStudyGuide,
  networks: networksStudyGuide,
  cloud: cloudStudyGuide,
};

/**
 * Resolves the study guide object for a canonical subject id.
 * @param {string} subjectId
 * @returns {object | null}
 */
export const getStudyGuide = (subjectId) => {
  if (typeof subjectId !== 'string') return null;
  const normalized = subjectId.trim().toLowerCase();
  if (!normalized) return null;
  return STUDY_GUIDES_BY_SUBJECT[normalized] || null;
};
