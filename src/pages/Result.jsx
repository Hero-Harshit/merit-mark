import React, { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { getAssessmentResult, saveCredential } from '../utils/storage';
import { calculateGrade, evaluateAttempt, isPassing } from '../utils/grading';
import {
  generateCredentialId,
  formatCompletionDate,
  formatCompletionTime,
} from '../utils/credential';
import { encodeCertificateToken } from '../utils/verification';
import { getSubjectById } from '../data/subjects';
import { getQuestionsForSubject } from '../data/questions';
import Button from '../components/Button';
import InlineText from '../components/InlineText';

const Result = () => {
  const navigate = useNavigate();
  const result = getAssessmentResult();

  const [name, setName] = useState(() =>
    typeof result?.candidateName === 'string' ? result.candidateName : ''
  );
  const [error, setError] = useState('');
  const [showResponses, setShowResponses] = useState(false);

  const subject = result?.subjectId ? getSubjectById(result.subjectId) : null;

  if (
    !result ||
    !subject ||
    typeof result.totalQuestions !== 'number' ||
    !Number.isFinite(result.totalQuestions) ||
    result.totalQuestions <= 0 ||
    typeof result.correctCount !== 'number' ||
    !Number.isFinite(result.correctCount) ||
    result.correctCount < 0 ||
    result.correctCount > result.totalQuestions
  ) {
    return <Navigate to="/assessments" replace />;
  }

  const questions = getQuestionsForSubject(subject.id) || [];
  const { correctCount, totalQuestions } = result;
  const rollNumber =
    typeof result.rollNumber === 'string' && result.rollNumber.trim()
      ? result.rollNumber
      : 'P4D27-100001';
  const completionDate =
    typeof result.completionDate === 'string' ? result.completionDate : '';
  const completionTime =
    typeof result.completionTime === 'string' ? result.completionTime : '';
  const sectionBreakdown = Array.isArray(result.sectionBreakdown)
    ? result.sectionBreakdown
    : [];
  const answers =
    result.answers && typeof result.answers === 'object' && !Array.isArray(result.answers)
      ? result.answers
      : {};
  const hasWeightedMarks =
    typeof result.marksObtained === 'number' &&
    Number.isFinite(result.marksObtained) &&
    typeof result.totalMarks === 'number' &&
    Number.isFinite(result.totalMarks) &&
    result.totalMarks > 0;
  const liveEval = evaluateAttempt(questions, answers);
  const marksObtained = hasWeightedMarks ? result.marksObtained : liveEval.marksObtained;
  const totalMarks = hasWeightedMarks ? result.totalMarks : liveEval.totalMarks || 100;
  const score = totalMarks > 0 ? (marksObtained / totalMarks) * 100 : 0;

  const passed = isPassing(score, marksObtained, totalMarks);
  const roundedScore = Math.round(score);
  const grade = passed ? calculateGrade(score) : 'F';
  const passThresholdPercent = subject.passThresholdPercent || 50;

  const resolvedBreakdown =
    sectionBreakdown.length > 0
      ? sectionBreakdown
      : evaluateAttempt(questions, answers).tierBreakdown;

  const displayDate =
    completionDate ||
    (typeof result.submittedAt === 'string' && result.submittedAt) ||
    formatCompletionDate();
  const displayTime = completionTime || '';

  const handleGenerateCertificate = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Enter your name to create your certificate.');
      return;
    }

    const finalCompletionDate = result.completionDate || formatCompletionDate();
    const finalCompletionTime = result.completionTime || formatCompletionTime();

    const credential = {
      credentialId: generateCredentialId(subject.code),
      rollNumber,
      paperCode: subject.code,
      subjectId: subject.id,
      subjectName: subject.name,
      paperTitle: subject.title,
      certification: subject.title,
      studentName: trimmedName,
      score: roundedScore,
      marksObtained,
      totalMarks,
      correctCount,
      totalQuestions,
      grade,
      completionDate: finalCompletionDate,
      completionTime: finalCompletionTime,
      ...(result.submittedAtIso ? { submittedAtIso: result.submittedAtIso } : {}),
      issueDate: finalCompletionDate,
    };
    credential.verificationToken = encodeCertificateToken(credential);

    saveCredential(credential);
    navigate('/certificate');
  };

  return (
    <div className="animate-fade-in portal-container" style={styles.container}>
      <div className="mm-card-slant" style={styles.card}>
        {/* Top Row */}
        <div style={styles.header}>
          <div>
            <div style={styles.subjectLabel}>{subject.name} test result</div>
            <h1 style={styles.scoreTitle}>
              <span
                data-testid="result-score-value"
                style={{
                  color: passed
                    ? 'var(--status-answered-text)'
                    : 'var(--status-not-answered-text)',
                }}
              >
                {roundedScore}%
              </span>
              <span data-testid="result-fraction-value" style={styles.fraction}>
                {marksObtained} / {totalMarks} marks
              </span>
            </h1>
          </div>

          <div
            data-testid="result-status-badge"
            style={{
              ...styles.statusBadge,
              background: passed ? 'var(--status-answered-bg)' : 'var(--status-not-answered-bg)',
              color: passed ? 'var(--status-answered-text)' : 'var(--status-not-answered-text)',
              borderColor: passed ? 'var(--status-answered-border)' : 'var(--status-not-answered-border)',
            }}
          >
            {passed ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
            <span>{passed ? 'QUALIFIED' : 'NOT QUALIFIED'}</span>
          </div>
        </div>

        {/* Meta line */}
        <div style={styles.metaRow}>
          <span>Grade: <strong>{grade}</strong></span>
          <span>Correct: <strong>{correctCount} / {totalQuestions}</strong></span>
          <span>Date: <strong>{displayDate}</strong></span>
          {displayTime && <span>Time: <strong>{displayTime}</strong></span>}
          <span>Pass mark: <strong>{passThresholdPercent}%</strong></span>
        </div>

        {/* Pass / Fail Box */}
        {passed ? (
          <div className="mm-card-slant-sm" style={styles.claimBox} data-testid="certificate-claim-section">
            <h2 style={styles.boxHeading}>You passed. Get your certificate.</h2>
            <p style={styles.boxSub}>
              Enter your name as you want it printed on your free {subject.name} Certificate of Merit.
            </p>
            <form onSubmit={handleGenerateCertificate} style={styles.form} noValidate>
              <label htmlFor="student-full-name" style={styles.inputLabel}>
                Full name
              </label>
              <div style={styles.inputRow}>
                <input
                  id="student-full-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g. Aarav Sharma"
                  style={styles.input}
                  data-testid="input-student-name"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  data-testid="btn-generate-certificate"
                >
                  Get certificate <ArrowRight size={16} />
                </Button>
              </div>
              {error && <p style={styles.errorText}>{error}</p>}
            </form>
          </div>
        ) : (
          <div className="mm-card-slant-sm" style={styles.failBox} data-testid="result-not-qualified-box">
            <h2 style={styles.failHeading}>Not quite there yet</h2>
            <p style={styles.failText}>
              You need at least {passThresholdPercent}% to unlock a certificate. Check the free {subject.name} guide and try again.
            </p>
            <div style={styles.failActions}>
              <Link to={subject.resourcePath}>
                <Button variant="secondary" type="button">
                  Free resources
                </Button>
              </Link>
              <Button
                variant="primary"
                type="button"
                onClick={() => navigate(subject.assessmentPath)}
              >
                <RefreshCcw size={15} /> Try again
              </Button>
            </div>
          </div>
        )}

        {/* Tier Breakdown */}
        {resolvedBreakdown.length > 0 && (
          <div style={styles.breakdown}>
            <h2 style={styles.sectionTitle}>Score by difficulty</h2>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Level</th>
                    <th style={styles.thCenter}>Correct</th>
                    <th style={styles.thCenter}>Marks</th>
                    <th style={styles.thCenter}>Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedBreakdown.map((tier) => {
                    const tierMarksTotal =
                      typeof tier.totalMarks === 'number' && tier.totalMarks > 0
                        ? tier.totalMarks
                        : tier.total * (tier.id === 'TIER-3' ? 5 : tier.id === 'TIER-2' ? 3 : 2);
                    const tierMarksGot =
                      typeof tier.marksObtained === 'number'
                        ? tier.marksObtained
                        : tier.correct * (tier.id === 'TIER-3' ? 5 : tier.id === 'TIER-2' ? 3 : 2);
                    const pct =
                      typeof tier.accuracy === 'number'
                        ? tier.accuracy
                        : tierMarksTotal > 0
                          ? Math.round((tierMarksGot / tierMarksTotal) * 100)
                          : 0;
                    return (
                      <tr key={tier.id}>
                        <td style={styles.td}>{tier.label}</td>
                        <td style={styles.tdCenter}>
                          {tier.correct} / {tier.total}
                        </td>
                        <td style={styles.tdCenter}>
                          {tierMarksGot} / {tierMarksTotal}
                        </td>
                        <td style={styles.tdCenter}>{pct}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Expandable Answer Review */}
        {questions.length > 0 && (
          <div style={styles.reviewSection}>
            <button
              type="button"
              onClick={() => setShowResponses((prev) => !prev)}
              style={styles.reviewToggle}
              aria-expanded={showResponses}
            >
              <span>
                {showResponses ? 'Hide' : 'Review'} Question-by-Question Answers ({questions.length})
              </span>
              {showResponses ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </button>

            {showResponses && (
              <div style={styles.reviewList}>
                {questions.map((q) => {
                  const userAns = answers[q.id];
                  const isAttempted = typeof userAns === 'string' && userAns.length > 0;
                  const isCorrect = isAttempted && userAns === q.correctAnswer;

                  return (
                    <div key={q.id} style={styles.reviewCard}>
                      <div style={styles.reviewTop}>
                        <span style={styles.reviewQNum}>Q{q.id} · {q.difficultyLabel}</span>
                        <span
                          style={{
                            ...styles.reviewPill,
                            background: !isAttempted
                              ? 'var(--bg-subtle)'
                              : isCorrect
                                ? 'var(--status-answered-bg)'
                                : 'var(--status-not-answered-bg)',
                            color: !isAttempted
                              ? 'var(--ink-muted)'
                              : isCorrect
                                ? 'var(--status-answered-text)'
                                : 'var(--status-not-answered-text)',
                          }}
                        >
                          {!isAttempted ? 'Skipped' : isCorrect ? 'Correct' : 'Wrong'}
                        </span>
                      </div>

                      <p style={styles.reviewQuestion}>
                        <InlineText text={q.question} />
                      </p>

                      {q.codeSnippet && (
                        <pre className="mm-code-block" style={{ marginBottom: '0.7rem' }}>
                          <code>{q.codeSnippet}</code>
                        </pre>
                      )}

                      <div style={styles.answerLines}>
                        <div>
                          <span style={styles.answerLabel}>Your answer: </span>
                          <span>{isAttempted ? <InlineText text={userAns} /> : 'None'}</span>
                        </div>
                        <div>
                          <span style={styles.answerLabel}>Correct answer: </span>
                          <span style={{ color: 'var(--status-answered-text)', fontWeight: '600' }}>
                            <InlineText text={q.correctAnswer} />
                          </span>
                        </div>
                      </div>

                      {q.explanation && (
                        <p style={styles.explanation}>
                          <InlineText text={q.explanation} />
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    paddingTop: '2.5rem',
    paddingBottom: '4rem',
    maxWidth: '1080px',
  },
  card: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-lg)',
    padding: 'clamp(1.35rem, 3vw, 2.25rem)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  subjectLabel: {
    fontSize: '0.84rem',
    fontWeight: '600',
    color: 'var(--ink-muted)',
    marginBottom: '0.2rem',
  },
  scoreTitle: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.75rem',
    fontSize: 'clamp(2.4rem, 5vw, 3.2rem)',
    fontWeight: '800',
    lineHeight: 1.05,
  },
  fraction: {
    fontSize: '1.15rem',
    fontWeight: '600',
    color: 'var(--ink-secondary)',
    fontFamily: 'var(--font-mono)',
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.38rem',
    padding: '0.38rem 0.85rem',
    borderRadius: '0',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    fontSize: '0.78rem',
    fontWeight: '700',
    letterSpacing: '0.04em',
  },
  metaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.65rem 1.5rem',
    fontSize: '0.86rem',
    color: 'var(--ink-secondary)',
    paddingBottom: '1.15rem',
    borderBottom: '1px solid var(--border-light)',
  },
  claimBox: {
    background: 'linear-gradient(110deg, rgba(212, 178, 95, 0.1) 0%, rgba(69, 179, 164, 0.08) 100%)',
    border: '1px solid var(--border-gold)',
    borderRadius: 'var(--radius-md)',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  boxHeading: {
    fontSize: '1.12rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  boxSub: {
    fontSize: '0.9rem',
    color: 'var(--ink-secondary)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    marginTop: '0.4rem',
  },
  inputLabel: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
  },
  inputRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.65rem',
  },
  input: {
    flex: '1 1 220px',
    padding: '0.62rem 0.85rem',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--bg-code)',
    color: 'var(--ink-primary)',
    fontSize: '0.95rem',
  },
  errorText: {
    color: 'var(--error)',
    fontSize: '0.84rem',
    fontWeight: '500',
  },
  failBox: {
    background: 'var(--status-not-answered-bg)',
    border: '1px solid var(--status-not-answered-border)',
    borderRadius: 'var(--radius-md)',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.65rem',
  },
  failHeading: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: '#fecaca',
  },
  failText: {
    fontSize: '0.92rem',
    color: '#fca5a5',
    lineHeight: 1.5,
  },
  failActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.65rem',
    marginTop: '0.2rem',
  },
  breakdown: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  sectionTitle: {
    fontSize: '0.96rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  tableWrap: {
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-sm)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.88rem',
  },
  th: {
    textAlign: 'left',
    padding: '0.6rem 0.9rem',
    background: 'var(--bg-subtle)',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
    borderBottom: '1px solid var(--border-light)',
  },
  thCenter: {
    textAlign: 'center',
    padding: '0.6rem 0.9rem',
    background: 'var(--bg-subtle)',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
    borderBottom: '1px solid var(--border-light)',
  },
  td: {
    padding: '0.6rem 0.9rem',
    borderBottom: '1px solid var(--border-light)',
    color: 'var(--ink-primary)',
  },
  tdCenter: {
    padding: '0.6rem 0.9rem',
    borderBottom: '1px solid var(--border-light)',
    textAlign: 'center',
    fontFamily: 'var(--font-mono)',
    color: 'var(--ink-secondary)',
  },
  reviewSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  reviewToggle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '0.8rem 1rem',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--bg-subtle)',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
    textAlign: 'left',
  },
  reviewList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  reviewCard: {
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-sm)',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.55rem',
  },
  reviewTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.5rem',
  },
  reviewQNum: {
    fontSize: '0.78rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--ink-muted)',
  },
  reviewPill: {
    fontSize: '0.74rem',
    fontWeight: '600',
    padding: '0.16rem 0.55rem',
    borderRadius: '0',
  },
  reviewQuestion: {
    fontSize: '0.94rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
    overflowWrap: 'anywhere',
  },
  answerLines: {
    fontSize: '0.86rem',
    color: 'var(--ink-secondary)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  answerLabel: {
    color: 'var(--ink-muted)',
  },
  explanation: {
    fontSize: '0.85rem',
    color: 'var(--ink-secondary)',
    background: 'var(--bg-code)',
    border: '1px solid var(--border-light)',
    borderRadius: '0',
    padding: '0.6rem 0.8rem',
    lineHeight: 1.5,
  },
};

export default Result;
