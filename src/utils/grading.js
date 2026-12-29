export const PASS_RATIO = 0.5;

export const TIER_MARKS = {
  'TIER-1': 2,
  'TIER-2': 3,
  'TIER-3': 5,
};

const TIER_META = [
  { id: 'TIER-1', label: 'Easy (10)', shortLabel: 'Easy', marksPerQuestion: 2 },
  { id: 'TIER-2', label: 'Medium (10)', shortLabel: 'Medium', marksPerQuestion: 3 },
  { id: 'TIER-3', label: 'Extremely Hard (10)', shortLabel: 'Hard', marksPerQuestion: 5 },
];

/**
 * Returns the mark value for a single question based on its difficulty tier.
 * Easy (TIER-1) = 2 marks, Medium (TIER-2) = 3 marks, Hard (TIER-3) = 5 marks.
 * @param {object} question
 * @returns {number}
 */
export const getQuestionMarks = (question) => {
  const key = question?.sectionId;
  return TIER_MARKS[key] ?? 2;
};

/**
 * Determines whether an attempt passes (>= 50%).
 * For 100 total marks (20 + 30 + 50), 49/100 returns false and 50/100 returns true.
 * @param {number} scorePercent
 * @param {number} [scored]
 * @param {number} [total]
 * @returns {boolean}
 */
export const isPassing = (scorePercent, scored, total) => {
  if (
    typeof scored === 'number' &&
    typeof total === 'number' &&
    Number.isFinite(scored) &&
    Number.isFinite(total) &&
    total > 0
  ) {
    return scored / total >= PASS_RATIO;
  }

  return typeof scorePercent === 'number' && Number.isFinite(scorePercent) && scorePercent >= 50;
};

/**
 * Calculates letter grade from score percentage.
 * Requires >= 50% for a passing grade (D or above).
 * @param {number} scorePercent
 * @returns {'O' | 'A' | 'B' | 'C' | 'D' | 'F'}
 */
export const calculateGrade = (scorePercent) => {
  if (typeof scorePercent !== 'number' || !Number.isFinite(scorePercent)) return 'F';
  if (scorePercent >= 90) return 'O';
  if (scorePercent >= 80) return 'A';
  if (scorePercent >= 70) return 'B';
  if (scorePercent >= 60) return 'C';
  if (scorePercent >= 50) return 'D';
  return 'F';
};

/**
 * Evaluates a full assessment attempt across all questions and weighted difficulty tiers.
 * Easy: 10 x 2 = 20 marks, Medium: 10 x 3 = 30 marks, Hard: 10 x 5 = 50 marks (total = 100).
 * @param {Array<object>} questions
 * @param {Record<string | number, string>} answers
 * @returns {{
 *   correctCount: number,
 *   attemptedCount: number,
 *   totalQuestions: number,
 *   marksObtained: number,
 *   totalMarks: number,
 *   scorePercent: number,
 *   passed: boolean,
 *   grade: string,
 *   tierBreakdown: Array<{ id: string, label: string, shortLabel: string, marksPerQuestion: number, total: number, attempted: number, correct: number, marksObtained: number, totalMarks: number, accuracy: number }>
 * }}
 */
export const evaluateAttempt = (questions = [], answers = {}) => {
  const safeQuestions = Array.isArray(questions) ? questions : [];
  const safeAnswers = answers && typeof answers === 'object' ? answers : {};
  const totalQuestions = safeQuestions.length;

  let correctCount = 0;
  let attemptedCount = 0;
  let marksObtained = 0;
  let totalMarks = 0;

  const tierMap = new Map(
    TIER_META.map((tier) => [
      tier.id,
      {
        id: tier.id,
        label: tier.label,
        shortLabel: tier.shortLabel,
        marksPerQuestion: tier.marksPerQuestion,
        total: 0,
        attempted: 0,
        correct: 0,
        marksObtained: 0,
        totalMarks: 0,
        accuracy: 0,
      },
    ])
  );

  for (const question of safeQuestions) {
    const qMarks = getQuestionMarks(question);
    totalMarks += qMarks;

    const userAnswer = safeAnswers[question.id];
    const hasAttempted = typeof userAnswer === 'string' && userAnswer.length > 0;
    const isCorrect = hasAttempted && userAnswer === question.correctAnswer;

    if (hasAttempted) attemptedCount += 1;
    if (isCorrect) {
      correctCount += 1;
      marksObtained += qMarks;
    }

    const tierKey = question.sectionId || 'TIER-1';
    if (!tierMap.has(tierKey)) {
      tierMap.set(tierKey, {
        id: tierKey,
        label: question.difficultyLabel || tierKey,
        shortLabel: question.difficultyLabel || tierKey,
        marksPerQuestion: qMarks,
        total: 0,
        attempted: 0,
        correct: 0,
        marksObtained: 0,
        totalMarks: 0,
        accuracy: 0,
      });
    }

    const bucket = tierMap.get(tierKey);
    bucket.total += 1;
    bucket.totalMarks += qMarks;
    if (hasAttempted) bucket.attempted += 1;
    if (isCorrect) {
      bucket.correct += 1;
      bucket.marksObtained += qMarks;
    }
  }

  const tierBreakdown = Array.from(tierMap.values())
    .filter((tier) => tier.total > 0)
    .map((tier) => ({
      ...tier,
      accuracy: tier.totalMarks > 0 ? Math.round((tier.marksObtained / tier.totalMarks) * 100) : 0,
    }));

  const scorePercent = totalMarks > 0 ? (marksObtained / totalMarks) * 100 : 0;
  const passed = isPassing(scorePercent, marksObtained, totalMarks);
  const grade = passed ? calculateGrade(scorePercent) : 'F';

  return {
    correctCount,
    attemptedCount,
    totalQuestions,
    marksObtained,
    totalMarks,
    scorePercent,
    passed,
    grade,
    tierBreakdown,
  };
};
