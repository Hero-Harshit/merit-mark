export const PASS_RATIO = 0.5;

const TIER_META = [
  { id: 'TIER-1', label: 'Easy (10)', shortLabel: 'Easy' },
  { id: 'TIER-2', label: 'Medium (10)', shortLabel: 'Medium' },
  { id: 'TIER-3', label: 'Extremely Hard (10)', shortLabel: 'Hard' },
];

/**
 * Determines whether an attempt passes (>= 50%).
 * For 30 questions, 14/30 (46.67%) returns false and 15/30 (50%) returns true.
 * @param {number} scorePercent
 * @param {number} [correctCount]
 * @param {number} [totalQuestions]
 * @returns {boolean}
 */
export const isPassing = (scorePercent, correctCount, totalQuestions) => {
  if (
    typeof correctCount === 'number' &&
    typeof totalQuestions === 'number' &&
    Number.isFinite(correctCount) &&
    Number.isFinite(totalQuestions) &&
    totalQuestions > 0
  ) {
    return correctCount / totalQuestions >= PASS_RATIO;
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
 * Evaluates a full assessment attempt across all questions and difficulty tiers.
 * @param {Array<object>} questions
 * @param {Record<string | number, string>} answers
 * @returns {{
 *   correctCount: number,
 *   attemptedCount: number,
 *   totalQuestions: number,
 *   scorePercent: number,
 *   passed: boolean,
 *   grade: string,
 *   tierBreakdown: Array<{ id: string, label: string, shortLabel: string, total: number, attempted: number, correct: number, accuracy: number }>
 * }}
 */
export const evaluateAttempt = (questions = [], answers = {}) => {
  const safeQuestions = Array.isArray(questions) ? questions : [];
  const safeAnswers = answers && typeof answers === 'object' ? answers : {};
  const totalQuestions = safeQuestions.length;

  let correctCount = 0;
  let attemptedCount = 0;

  const tierMap = new Map(
    TIER_META.map((tier) => [
      tier.id,
      {
        id: tier.id,
        label: tier.label,
        shortLabel: tier.shortLabel,
        total: 0,
        attempted: 0,
        correct: 0,
        accuracy: 0,
      },
    ])
  );

  for (const question of safeQuestions) {
    const userAnswer = safeAnswers[question.id];
    const hasAttempted = typeof userAnswer === 'string' && userAnswer.length > 0;
    const isCorrect = hasAttempted && userAnswer === question.correctAnswer;

    if (hasAttempted) attemptedCount += 1;
    if (isCorrect) correctCount += 1;

    const tierKey = question.sectionId || 'TIER-1';
    if (!tierMap.has(tierKey)) {
      tierMap.set(tierKey, {
        id: tierKey,
        label: question.difficultyLabel || tierKey,
        shortLabel: question.difficultyLabel || tierKey,
        total: 0,
        attempted: 0,
        correct: 0,
        accuracy: 0,
      });
    }

    const bucket = tierMap.get(tierKey);
    bucket.total += 1;
    if (hasAttempted) bucket.attempted += 1;
    if (isCorrect) bucket.correct += 1;
  }

  const tierBreakdown = Array.from(tierMap.values())
    .filter((tier) => tier.total > 0)
    .map((tier) => ({
      ...tier,
      accuracy: tier.total > 0 ? Math.round((tier.correct / tier.total) * 100) : 0,
    }));

  const scorePercent = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
  const passed = isPassing(scorePercent, correctCount, totalQuestions);
  const grade = passed ? calculateGrade(scorePercent) : 'F';

  return {
    correctCount,
    attemptedCount,
    totalQuestions,
    scorePercent,
    passed,
    grade,
    tierBreakdown,
  };
};
