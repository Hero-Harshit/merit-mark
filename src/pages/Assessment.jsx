import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, Navigate, Link } from 'react-router-dom';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  RotateCcw,
  CheckCircle2,
  ArrowLeft,
  LayoutGrid,
  X,
} from 'lucide-react';
import { getSubjectById } from '../data/subjects';
import { getQuestionsForSubject } from '../data/questions';
import { evaluateAttempt, getQuestionMarks } from '../utils/grading';
import {
  generateRollNumber,
  formatCompletionDate,
  formatCompletionTime,
} from '../utils/credential';
import {
  saveAssessmentResult,
  saveAssessmentState,
  getAssessmentState,
  clearAssessmentState,
  clearCredential,
} from '../utils/storage';
import Button from '../components/Button';
import InlineText from '../components/InlineText';

const formatTimer = (secs) => {
  const safeSecs = Math.max(0, Math.floor(secs));
  const mins = Math.floor(safeSecs / 60);
  const rem = safeSecs % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

const getTierBadgeStyle = (sectionId) => {
  if (sectionId === 'TIER-3') {
    return {
      background: 'rgba(214, 69, 69, 0.14)',
      color: '#fca5a5',
      border: '1px solid rgba(248, 113, 113, 0.35)',
    };
  }
  if (sectionId === 'TIER-2') {
    return {
      background: 'rgba(212, 178, 95, 0.14)',
      color: '#ecd084',
      border: '1px solid rgba(212, 178, 95, 0.35)',
    };
  }
  return {
    background: 'rgba(82, 184, 114, 0.14)',
    color: '#7ee2a3',
    border: '1px solid rgba(82, 184, 114, 0.35)',
  };
};

const AssessmentSession = ({ subject, questions }) => {
  const navigate = useNavigate();
  const totalQuestions = questions.length;
  const EXAM_DURATION_SECONDS = (subject.durationMinutes || 30) * 60;
  const tiers = subject.tiers || [];

  const saved = getAssessmentState(subject.id);

  const [hasStarted, setHasStarted] = useState(() => Boolean(saved?.hasStarted));
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [nameError, setNameError] = useState('');
  const [candidateName, setCandidateName] = useState(() =>
    typeof saved?.candidateName === 'string' ? saved.candidateName : ''
  );
  const [rollNumber] = useState(() =>
    typeof saved?.rollNumber === 'string' && saved.rollNumber.trim()
      ? saved.rollNumber
      : generateRollNumber()
  );

  const [currentIndex, setCurrentIndex] = useState(() => {
    if (
      typeof saved?.currentIndex === 'number' &&
      Number.isInteger(saved.currentIndex) &&
      totalQuestions > 0
    ) {
      return Math.min(Math.max(0, saved.currentIndex), totalQuestions - 1);
    }
    return 0;
  });
  const [answers, setAnswers] = useState(() => {
    if (!saved?.answers || typeof saved.answers !== 'object' || Array.isArray(saved.answers)) {
      return {};
    }
    const clean = {};
    for (const q of questions) {
      const val = saved.answers[q.id];
      if (typeof val === 'string' && val.length > 0 && q.options.includes(val)) {
        clean[q.id] = val;
      }
    }
    return clean;
  });
  const [markedForReview, setMarkedForReview] = useState(() => {
    const validIds = new Set(questions.map((q) => q.id));
    return Array.isArray(saved?.markedForReview)
      ? [...new Set(saved.markedForReview.filter((id) => validIds.has(id)))]
      : [];
  });
  const [visited, setVisited] = useState(() => {
    const validIds = new Set(questions.map((q) => q.id));
    if (Array.isArray(saved?.visited)) {
      const filtered = [...new Set(saved.visited.filter((id) => validIds.has(id)))];
      if (filtered.length > 0) return filtered;
    }
    return [questions[0]?.id || 1];
  });
  const [timeLeft, setTimeLeft] = useState(() =>
    typeof saved?.timeLeft === 'number' && Number.isFinite(saved.timeLeft)
      ? Math.min(Math.max(0, Math.floor(saved.timeLeft)), EXAM_DURATION_SECONDS)
      : EXAM_DURATION_SECONDS
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const submittedRef = useRef(false);
  const currentQ = questions[currentIndex];

  const goToQuestion = useCallback(
    (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= totalQuestions) return;
      const targetId = questions[nextIndex].id;
      setCurrentIndex(nextIndex);
      setVisited((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
      setPaletteOpen(false);
    },
    [questions, totalQuestions]
  );

  useEffect(() => {
    if (!hasStarted || submittedRef.current) return;
    saveAssessmentState({
      subjectId: subject.id,
      hasStarted,
      candidateName,
      rollNumber,
      currentIndex,
      answers,
      markedForReview,
      visited,
      timeLeft,
    });
  }, [
    subject.id,
    hasStarted,
    candidateName,
    rollNumber,
    currentIndex,
    answers,
    markedForReview,
    visited,
    timeLeft,
  ]);

  const finalizeSubmission = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    clearCredential();

    const evaluation = evaluateAttempt(questions, answers);
    const now = new Date();
    const completionDate = formatCompletionDate(now);
    const completionTime = formatCompletionTime(now);

    saveAssessmentResult({
      subjectId: subject.id,
      subjectName: subject.name,
      certification: subject.title,
      paperCode: subject.code,
      candidateName: candidateName.trim(),
      rollNumber,
      score: evaluation.scorePercent,
      scoreRounded: Math.round(evaluation.scorePercent),
      marksObtained: evaluation.marksObtained,
      totalMarks: evaluation.totalMarks,
      correctCount: evaluation.correctCount,
      attemptedCount: evaluation.attemptedCount,
      totalQuestions: evaluation.totalQuestions,
      passed: evaluation.passed,
      grade: evaluation.grade,
      timeSpentSeconds: Math.max(0, EXAM_DURATION_SECONDS - timeLeft),
      sectionBreakdown: evaluation.tierBreakdown,
      answers,
      submittedAtIso: now.toISOString(),
      completionDate,
      completionTime,
      submittedAt: `${completionDate}, ${completionTime}`,
    });

    clearAssessmentState(subject.id);
    navigate('/result');
  }, [
    EXAM_DURATION_SECONDS,
    answers,
    candidateName,
    navigate,
    questions,
    rollNumber,
    subject.code,
    subject.id,
    subject.name,
    subject.title,
    timeLeft,
  ]);

  useEffect(() => {
    if (!hasStarted) return undefined;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [hasStarted]);

  useEffect(() => {
    if (hasStarted && timeLeft <= 0) {
      finalizeSubmission();
    }
  }, [hasStarted, timeLeft, finalizeSubmission]);

  const handleBeginExam = () => {
    const trimmedName = candidateName.trim();
    if (!trimmedName) {
      setNameError('Enter your full name to start the test.');
      return;
    }
    if (!declarationChecked) return;
    setNameError('');
    clearCredential();
    const initialVisited = questions[0] ? [questions[0].id] : [1];
    setVisited(initialVisited);
    saveAssessmentState({
      subjectId: subject.id,
      hasStarted: true,
      candidateName: trimmedName,
      rollNumber,
      currentIndex: 0,
      answers: {},
      markedForReview: [],
      visited: initialVisited,
      timeLeft: EXAM_DURATION_SECONDS,
    });
    setCandidateName(trimmedName);
    setHasStarted(true);
  };

  const handleSelectOption = (option) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: option,
    }));
  };

  const handleClearResponse = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setMarkedForReview((prev) => prev.filter((id) => id !== currentQ.id));
  };

  const handleSaveAndNext = () => {
    setMarkedForReview((prev) => prev.filter((id) => id !== currentQ.id));
    if (currentIndex < totalQuestions - 1) {
      goToQuestion(currentIndex + 1);
    }
  };

  const handleMarkForReviewAndNext = () => {
    setMarkedForReview((prev) =>
      prev.includes(currentQ.id) ? prev : [...prev, currentQ.id]
    );
    if (currentIndex < totalQuestions - 1) {
      goToQuestion(currentIndex + 1);
    }
  };

  const handleSwitchTier = (sectionId) => {
    const firstIdx = questions.findIndex((q) => q.sectionId === sectionId);
    if (firstIdx !== -1) {
      goToQuestion(firstIdx);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const markedCount = markedForReview.length;
  const visitedUnansweredCount = visited.filter(
    (id) => !answers[id] && !markedForReview.includes(id)
  ).length;
  const notVisitedCount = Math.max(0, totalQuestions - visited.length);

  const getQuestionStatusStyle = (qId, idx) => {
    const isCurrent = idx === currentIndex;
    const isAnswered = Boolean(answers[qId]);
    const isMarked = markedForReview.includes(qId);
    const isVisited = visited.includes(qId);

    let bg = 'var(--status-not-visited)';
    let color = 'var(--ink-primary)';
    let border = '1px solid var(--status-not-visited-border)';

    if (isMarked) {
      bg = 'var(--status-review)';
      color = '#ffffff';
      border = '1px solid var(--status-review)';
    } else if (isAnswered) {
      bg = 'var(--status-answered)';
      color = '#ffffff';
      border = '1px solid var(--status-answered)';
    } else if (isVisited) {
      bg = 'var(--status-not-answered)';
      color = '#ffffff';
      border = '1px solid var(--status-not-answered)';
    }

    return {
      background: bg,
      color,
      border,
      outline: isCurrent ? '2px solid var(--ink-primary)' : 'none',
      outlineOffset: isCurrent ? '2px' : '0px',
    };
  };

  // Phase 1: Briefing
  if (!hasStarted) {
    return (
      <div style={styles.instPage}>
        <header style={styles.topBar}>
          <div className="portal-container" style={styles.topBarInner}>
            <Link to="/assessments" style={styles.backLink} className="text-link-hover">
              <ArrowLeft size={16} /> All tests
            </Link>
            <span style={styles.topBarBrand}>
              <span style={styles.topBarLogoWrap}>
                <img
                  src="/pages4dev-logo.webp"
                  alt="Pages4Dev logo"
                  width={26}
                  height={26}
                  style={styles.topBarLogo}
                />
              </span>
              <span>Pages4Dev</span>
            </span>
          </div>
        </header>

        <div className="portal-container" style={styles.instContainer}>
          <div className="inst-grid">
            <div style={styles.instMainCard} data-testid="assessment-declaration">
              <div style={styles.instHeader}>
                <div style={styles.instSubject}>{subject.name}</div>
                <h1 style={styles.instTitle}>{subject.title}</h1>
              </div>

              <div style={styles.specStrip}>
                <div style={styles.specItem}>
                  <span style={styles.specLabel}>Questions</span>
                  <strong style={styles.specVal}>{totalQuestions}</strong>
                </div>
                <div style={styles.specItem}>
                  <span style={styles.specLabel}>Total marks</span>
                  <strong style={styles.specVal}>100</strong>
                </div>
                <div style={styles.specItem}>
                  <span style={styles.specLabel}>Time</span>
                  <strong style={styles.specVal} data-testid="assessment-timer-preview">
                    {formatTimer(EXAM_DURATION_SECONDS)}
                  </strong>
                </div>
                <div style={styles.specItem}>
                  <span style={styles.specLabel}>Pass mark</span>
                  <strong style={styles.specVal}>
                    {subject.passThresholdPercent}%
                  </strong>
                </div>
              </div>

              <ul style={styles.rulesList}>
                <li>10 easy (2 marks each = 20), 10 medium (3 marks each = 30), and 10 hard (5 marks each = 50). Total: 100 marks.</li>
                <li>No negative marking. Auto-submits when the timer hits 00:00.</li>
                <li>Free to take. Pass with 50% (50 / 100) or higher to download your certificate.</li>
              </ul>

              <div style={styles.legendRow}>
                <span style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'var(--status-not-visited)', border: '1px solid var(--border-strong)' }} />
                  Not visited
                </span>
                <span style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'var(--status-not-answered)' }} />
                  Skipped
                </span>
                <span style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'var(--status-answered)' }} />
                  Answered
                </span>
                <span style={styles.legendItem}>
                  <span style={{ ...styles.legendDot, background: 'var(--status-review)' }} />
                  Review
                </span>
              </div>

              <label style={styles.declarationLabel}>
                <input
                  type="checkbox"
                  checked={declarationChecked}
                  onChange={(e) => setDeclarationChecked(e.target.checked)}
                  style={styles.checkbox}
                />
                <span>I am ready to start the 30-minute {subject.name} test.</span>
              </label>

              <div style={styles.instActions}>
                <Link to={subject.resourcePath}>
                  <Button variant="secondary" type="button">
                    Free resources
                  </Button>
                </Link>
                <Button
                  variant="primary"
                  size="lg"
                  type="button"
                  disabled={!declarationChecked || !candidateName.trim()}
                  onClick={handleBeginExam}
                  data-testid="btn-begin-assessment"
                >
                  Start test <ChevronRight size={17} />
                </Button>
              </div>
            </div>

            <aside style={styles.sideCard}>
              <h2 style={styles.sideHeading}>Your details</h2>
              <div style={styles.inputGroup}>
                <label htmlFor="cand-name-prefill" style={styles.inputLabel}>
                  Full name <span style={{ color: 'var(--error)' }}>*</span>
                </label>
                <input
                  id="cand-name-prefill"
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => {
                    setCandidateName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="Enter your full name"
                  style={styles.candInput}
                />
                {nameError ? (
                  <p style={{ fontSize: '0.78rem', color: 'var(--error)', marginTop: '0.2rem' }}>
                    {nameError}
                  </p>
                ) : (
                  <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                    Required. Printed on your certificate.
                  </p>
                )}
              </div>
              <div style={styles.sideMeta}>
                <div style={styles.metaPair}>
                  <span style={styles.metaKey}>Session ID</span>
                  <span style={styles.metaMono}>{rollNumber}</span>
                </div>
                <div style={styles.metaPair}>
                  <span style={styles.metaKey}>Cost</span>
                  <span style={styles.metaFree}>Free</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2: Live Test
  const timerUrgent = timeLeft <= 300;
  const activeTierBadgeStyle = getTierBadgeStyle(currentQ.sectionId);

  return (
    <div style={styles.examShell}>
      <header style={styles.topBar}>
        <div className="portal-container" style={styles.topBarInner}>
          <div style={styles.liveTitleWrap}>
            <span style={styles.liveSubject}>{subject.name}</span>
            <span style={styles.liveCounter}>
              {currentIndex + 1} / {totalQuestions}
            </span>
          </div>

          <div style={styles.topRightGroup}>
            <div
              style={{
                ...styles.timerBox,
                background: timerUrgent ? 'rgba(214, 69, 69, 0.18)' : 'var(--bg-code)',
                borderColor: timerUrgent ? 'rgba(248, 113, 113, 0.45)' : 'var(--border-gold)',
                color: timerUrgent ? '#fca5a5' : 'var(--mm-gold-bright)',
              }}
            >
              <Clock size={15} />
              <strong style={styles.timerDigits} data-testid="exam-timer">
                {formatTimer(timeLeft)}
              </strong>
            </div>

            <button
              type="button"
              className="cbt-palette-toggle"
              onClick={() => setPaletteOpen((prev) => !prev)}
              aria-label="Toggle question list"
              aria-expanded={paletteOpen}
            >
              <LayoutGrid size={15} />
              <span>{answeredCount}/{totalQuestions}</span>
            </button>
          </div>
        </div>
      </header>

      <div style={styles.sectionBar}>
        <div className="portal-container" style={styles.sectionTabs}>
          {tiers.map((tier) => {
            const tierQs = questions.filter((q) => q.sectionId === tier.id);
            const tierAnswered = tierQs.filter((q) => Boolean(answers[q.id])).length;
            const isActiveTier = currentQ.sectionId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                data-testid={`tier-tab-${tier.id}`}
                onClick={() => handleSwitchTier(tier.id)}
                style={{
                  ...styles.secTab,
                  ...(isActiveTier ? styles.secTabActive : {}),
                }}
              >
                <span>{tier.shortLabel || tier.label}</span>
                <span style={styles.secCount}>
                  {tierAnswered}/{tierQs.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="portal-container cbt-workspace" style={styles.workspace}>
        <div style={styles.questionCard}>
          <div style={styles.qHeader}>
            <span style={styles.qNumTitle}>
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <div style={styles.qBadges}>
              <span style={{ ...styles.tierBadge, ...activeTierBadgeStyle }}>
                {currentQ.difficultyLabel}
              </span>
              <span style={styles.topicBadge}>
                {getQuestionMarks(currentQ)} marks
              </span>
              <span style={styles.topicBadge}>
                <InlineText text={currentQ.topic} />
              </span>
            </div>
          </div>

          <div style={styles.qBody}>
            <p style={styles.qPrompt} data-testid="question-prompt">
              <InlineText text={currentQ.question} />
            </p>

            {currentQ.codeSnippet && (
              <pre className="mm-code-block" style={{ marginBottom: '1.25rem' }}>
                <code>{currentQ.codeSnippet}</code>
              </pre>
            )}

            <div style={styles.optionsList}>
              {currentQ.options.map((option, idx) => {
                const letters = ['A', 'B', 'C', 'D'];
                const isSelected = answers[currentQ.id] === option;
                return (
                  <button
                    key={`${currentQ.id}-${idx}`}
                    type="button"
                    data-testid={`option-${idx}`}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOption(option)}
                    style={{
                      ...styles.optionRow,
                      ...(isSelected ? styles.optionRowSelected : {}),
                    }}
                  >
                    <span
                      style={{
                        ...styles.radioCircle,
                        ...(isSelected ? styles.radioCircleSelected : {}),
                      }}
                    >
                      {letters[idx]}
                    </span>
                    <span style={styles.optionText}>
                      <InlineText text={option} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={styles.cbtFooterBar}>
            <div style={styles.actionGroup}>
              <Button
                variant="secondary"
                size="sm"
                type="button"
                onClick={handleMarkForReviewAndNext}
                data-testid="btn-mark-review"
              >
                <Bookmark size={14} /> Review
              </Button>
              <Button
                variant="ghost"
                size="sm"
                type="button"
                onClick={handleClearResponse}
                data-testid="btn-clear-response"
              >
                <RotateCcw size={14} /> Clear
              </Button>
            </div>

            <div style={styles.actionGroup}>
              <Button
                variant="secondary"
                size="sm"
                type="button"
                onClick={() => goToQuestion(currentIndex - 1)}
                disabled={currentIndex === 0}
                data-testid="btn-prev-question"
              >
                <ChevronLeft size={15} /> Back
              </Button>
              {currentIndex < totalQuestions - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  type="button"
                  onClick={handleSaveAndNext}
                  data-testid="btn-save-next"
                >
                  Save &amp; next <ChevronRight size={15} />
                </Button>
              ) : (
                <Button
                  variant="success"
                  size="sm"
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  data-testid="btn-footer-submit"
                >
                  Submit <CheckCircle2 size={15} />
                </Button>
              )}
            </div>
          </div>
        </div>

        <div
          className={`cbt-palette-backdrop ${paletteOpen ? 'open' : ''}`}
          onClick={() => setPaletteOpen(false)}
          aria-hidden="true"
        />

        <aside
          className={`cbt-sidebar ${paletteOpen ? 'open' : ''}`}
          style={styles.sidebarColumn}
        >
          {paletteOpen && (
            <div style={styles.mobileDrawerBar}>
              <span style={styles.mobileDrawerTitle}>Questions</span>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                style={styles.mobileCloseBtn}
                aria-label="Close question list"
              >
                <X size={17} />
              </button>
            </div>
          )}

          <div style={styles.paletteCard}>
            <div style={styles.paletteStats}>
              <span>{answeredCount} answered</span>
              <span>{markedCount} review</span>
              <span>{notVisitedCount} left</span>
            </div>

            <div style={styles.paletteSections}>
              {tiers.map((tier) => {
                const tierQuestions = questions.filter((q) => q.sectionId === tier.id);
                return (
                  <div key={tier.id} style={styles.paletteSecBlock}>
                    <div style={styles.paletteSecTitle}>{tier.label}</div>
                    <div style={styles.paletteGrid}>
                      {tierQuestions.map((q) => {
                        const qIdx = questions.findIndex((item) => item.id === q.id);
                        const isMarkedAndAnswered =
                          markedForReview.includes(q.id) && Boolean(answers[q.id]);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            data-testid={`palette-btn-${q.id}`}
                            onClick={() => goToQuestion(qIdx)}
                            style={{
                              ...styles.paletteBtn,
                              ...getQuestionStatusStyle(q.id, qIdx),
                            }}
                            title={`Question ${q.id}`}
                          >
                            {q.id}
                            {isMarkedAndAnswered && <span style={styles.paletteDot} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={styles.submitWrap}>
              <Button
                variant="primary"
                fullWidth
                size="md"
                type="button"
                onClick={() => {
                  setPaletteOpen(false);
                  setShowSubmitModal(true);
                }}
                data-testid="btn-open-submit"
              >
                Finish test
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {showSubmitModal && (
        <div
          style={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="mm-card-slant" style={styles.modalCard}>
            <h2 style={styles.modalTitle} id="submit-modal-title">
              Submit your {subject.name} test?
            </h2>
            <p style={styles.modalText}>
              {answeredCount} of {totalQuestions} answered, {visitedUnansweredCount} skipped, {markedCount} marked for review.
            </p>
            <div style={styles.modalActions}>
              <Button variant="secondary" type="button" onClick={() => setShowSubmitModal(false)}>
                Keep going
              </Button>
              <Button
                variant="primary"
                type="button"
                onClick={finalizeSubmission}
                data-testid="btn-confirm-submit"
              >
                Submit test
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Assessment = () => {
  const { subjectId } = useParams();
  const subject = getSubjectById(subjectId);
  const questions = getQuestionsForSubject(subjectId);

  if (!subject || !questions) {
    return <Navigate to="/assessments" replace />;
  }

  return <AssessmentSession key={subject.id} subject={subject} questions={questions} />;
};

const styles = {
  topBar: {
    background: 'linear-gradient(90deg, rgba(7, 18, 32, 0.96) 0%, rgba(11, 33, 33, 0.96) 100%)',
    borderBottom: '1px solid rgba(212, 178, 95, 0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 40,
  },
  topBarInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '60px',
    gap: '1rem',
  },
  topBarBrand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.96rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  topBarLogoWrap: {
    width: '26px',
    height: '26px',
    overflow: 'hidden',
    display: 'block',
    flexShrink: 0,
    borderRadius: '50%',
  },
  topBarLogo: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    display: 'block',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    fontSize: '0.88rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
  },
  instPage: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'transparent',
  },
  instContainer: {
    paddingTop: '2.25rem',
    paddingBottom: '3.5rem',
  },
  instMainCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: 'clamp(1.35rem, 3vw, 2rem)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.35rem',
  },
  instHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  instSubject: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--mm-accent)',
  },
  instTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  specStrip: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
    gap: '0.75rem',
    padding: '0.95rem 1rem',
    background: 'var(--bg-code)',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-sm)',
  },
  specItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15rem',
  },
  specLabel: {
    fontSize: '0.75rem',
    color: 'var(--ink-muted)',
  },
  specVal: {
    fontSize: '0.96rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    fontFamily: 'var(--font-mono)',
  },
  rulesList: {
    paddingLeft: '1.2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    fontSize: '0.93rem',
    color: 'var(--ink-secondary)',
  },
  legendRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    fontSize: '0.82rem',
    color: 'var(--ink-secondary)',
  },
  legendItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  legendDot: {
    width: '12px',
    height: '12px',
    borderRadius: '0',
    display: 'inline-block',
  },
  declarationLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    padding: '0.9rem 1rem',
    background: 'var(--mm-gold-soft)',
    border: '1px solid var(--border-gold)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.92rem',
    fontWeight: '500',
    color: 'var(--ink-primary)',
    cursor: 'pointer',
  },
  checkbox: {
    width: '17px',
    height: '17px',
    accentColor: '#d4b25f',
    cursor: 'pointer',
    flexShrink: 0,
  },
  instActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  sideCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: '1.35rem',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  sideHeading: {
    fontSize: '0.98rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  inputLabel: {
    fontSize: '0.82rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
  },
  candInput: {
    padding: '0.6rem 0.78rem',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.92rem',
    width: '100%',
    background: 'var(--bg-code)',
    color: 'var(--ink-primary)',
  },
  sideMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    paddingTop: '0.85rem',
    borderTop: '1px solid var(--border-light)',
  },
  metaPair: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.84rem',
  },
  metaKey: {
    color: 'var(--ink-muted)',
  },
  metaMono: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '600',
    color: 'var(--ink-primary)',
  },
  metaFree: {
    fontWeight: '600',
    color: 'var(--mm-accent)',
  },
  examShell: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'transparent',
  },
  liveTitleWrap: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '0.65rem',
    minWidth: 0,
  },
  liveSubject: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  liveCounter: {
    fontSize: '0.84rem',
    fontFamily: 'var(--font-mono)',
    color: 'var(--ink-muted)',
  },
  topRightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.55rem',
  },
  timerBox: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.38rem 0.78rem',
    borderRadius: 'var(--radius-sm)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--border-gold)',
    fontSize: '0.88rem',
  },
  timerDigits: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.96rem',
  },
  sectionBar: {
    background: 'rgba(6, 15, 25, 0.55)',
    borderBottom: '1px solid var(--border-light)',
    padding: '0.65rem 0',
  },
  sectionTabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  secTab: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.38rem 0.8rem',
    borderRadius: 'var(--radius-sm)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--border-strong)',
    background: 'var(--bg-surface)',
    color: 'var(--ink-secondary)',
    fontSize: '0.84rem',
    fontWeight: '500',
  },
  secTabActive: {
    background: 'var(--mm-gold)',
    color: '#040d09',
    borderColor: 'var(--mm-gold-deep)',
    fontWeight: '700',
  },
  secCount: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.76rem',
    opacity: 0.85,
  },
  workspace: {
    paddingTop: '1.35rem',
    paddingBottom: '2.5rem',
    flex: 1,
  },
  questionCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '440px',
    minWidth: 0,
  },
  qHeader: {
    padding: '0.9rem 1.25rem',
    borderBottom: '1px solid var(--border-light)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.6rem',
  },
  qNumTitle: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--ink-muted)',
  },
  qBadges: {
    display: 'flex',
    gap: '0.4rem',
    flexWrap: 'wrap',
  },
  tierBadge: {
    fontSize: '0.74rem',
    fontWeight: '600',
    padding: '0.18rem 0.52rem',
    borderRadius: '0',
  },
  topicBadge: {
    fontSize: '0.74rem',
    fontWeight: '500',
    background: 'var(--bg-subtle)',
    color: 'var(--ink-secondary)',
    padding: '0.18rem 0.52rem',
    borderRadius: '0',
  },
  qBody: {
    padding: '1.4rem 1.25rem',
    flex: 1,
    minWidth: 0,
  },
  qPrompt: {
    fontSize: '1.08rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
    lineHeight: 1.55,
    marginBottom: '1.25rem',
    overflowWrap: 'anywhere',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.65rem',
  },
  optionRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.8rem',
    width: '100%',
    minWidth: 0,
    padding: '0.85rem 1rem',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    background: 'var(--bg-subtle)',
    textAlign: 'left',
    fontSize: '0.94rem',
    color: 'var(--ink-primary)',
    transition: 'border-color 0.15s, background 0.15s',
  },
  optionRowSelected: {
    background: 'var(--mm-teal-soft)',
    borderColor: 'var(--mm-gold)',
    boxShadow: 'inset 0 0 0 1px var(--mm-gold)',
  },
  radioCircle: {
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.06)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.78rem',
    fontWeight: '700',
    color: 'var(--ink-secondary)',
    flexShrink: 0,
    marginTop: '1px',
  },
  radioCircleSelected: {
    background: 'var(--mm-gold)',
    color: '#040d09',
  },
  optionText: {
    flex: 1,
    minWidth: 0,
    fontWeight: '500',
    lineHeight: 1.48,
    overflowWrap: 'anywhere',
  },
  cbtFooterBar: {
    padding: '0.95rem 1.25rem',
    borderTop: '1px solid var(--border-light)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.65rem',
  },
  actionGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  sidebarColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  mobileDrawerBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: '0.5rem',
    borderBottom: '1px solid var(--border-strong)',
  },
  mobileDrawerTitle: {
    fontWeight: '700',
    fontSize: '0.92rem',
    color: 'var(--ink-primary)',
  },
  mobileCloseBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '0',
    border: '1px solid var(--border-strong)',
    background: 'var(--bg-surface)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--ink-primary)',
  },
  paletteCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  paletteStats: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '0.5rem',
    padding: '0.75rem 1rem',
    fontSize: '0.78rem',
    color: 'var(--ink-muted)',
    borderBottom: '1px solid var(--border-light)',
    fontFamily: 'var(--font-mono)',
  },
  paletteSections: {
    padding: '0.9rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  paletteSecBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  paletteSecTitle: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'var(--ink-muted)',
  },
  paletteGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '0.4rem',
  },
  paletteBtn: {
    height: '34px',
    borderRadius: '0',
    fontSize: '0.82rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  paletteDot: {
    position: 'absolute',
    bottom: '-2px',
    right: '-2px',
    width: '9px',
    height: '9px',
    borderRadius: '50%',
    background: '#16a34a',
    border: '2px solid var(--bg-surface)',
  },
  submitWrap: {
    padding: '0.9rem 1rem',
    borderTop: '1px solid var(--border-light)',
  },
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(2, 8, 16, 0.72)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    zIndex: 120,
  },
  modalCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-gold)',
    borderRadius: 'var(--radius-md)',
    padding: '1.5rem',
    width: '100%',
    maxWidth: '420px',
    boxShadow: 'var(--shadow-lg)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  modalTitle: {
    fontSize: '1.15rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  modalText: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.5,
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.6rem',
    marginTop: '0.35rem',
  },
};

export default Assessment;
