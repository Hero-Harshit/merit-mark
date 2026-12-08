import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  User,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { htmlQuestions, htmlSections } from '../data/htmlQuestions';
import { certifications } from '../data/certifications';
import {
  saveAssessmentResult,
  saveAssessmentState,
  getAssessmentState,
  clearAssessmentState,
} from '../utils/storage';
import { generateRollNumber } from '../utils/credential';
import Button from '../components/Button';

const EXAM_DURATION_SECONDS = 45 * 60;

const formatTimer = (secs) => {
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
};

const Assessment = () => {
  const navigate = useNavigate();
  const examMeta = certifications[0];
  const totalQuestions = htmlQuestions.length;

  const saved = getAssessmentState();

  const [hasStarted, setHasStarted] = useState(() => Boolean(saved?.hasStarted));
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [candidateName, setCandidateName] = useState(() => saved?.candidateName || '');
  const [rollNumber] = useState(() => saved?.rollNumber || generateRollNumber());

  const [currentIndex, setCurrentIndex] = useState(() => saved?.currentIndex || 0);
  const [answers, setAnswers] = useState(() => saved?.answers || {});
  const [markedForReview, setMarkedForReview] = useState(() => saved?.markedForReview || []);
  const [visited, setVisited] = useState(() => saved?.visited || [1]);
  const [timeLeft, setTimeLeft] = useState(() =>
    typeof saved?.timeLeft === 'number' ? saved.timeLeft : EXAM_DURATION_SECONDS
  );
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const currentQ = htmlQuestions[currentIndex];

  const goToQuestion = useCallback(
    (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= totalQuestions) return;
      const targetId = htmlQuestions[nextIndex].id;
      setCurrentIndex(nextIndex);
      setVisited((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
    },
    [totalQuestions]
  );

  // Persist exam state
  useEffect(() => {
    if (!hasStarted) return;
    saveAssessmentState({
      hasStarted,
      candidateName,
      rollNumber,
      currentIndex,
      answers,
      markedForReview,
      visited,
      timeLeft,
    });
  }, [hasStarted, candidateName, rollNumber, currentIndex, answers, markedForReview, visited, timeLeft]);

  const finalizeSubmission = useCallback(() => {
    let correctCount = 0;
    let attemptedCount = 0;

    const sectionBreakdown = htmlSections.map((sec) => {
      const secQuestions = htmlQuestions.filter((q) => q.sectionId === sec.id);
      let secCorrect = 0;
      let secAttempted = 0;
      secQuestions.forEach((q) => {
        if (answers[q.id]) {
          secAttempted++;
          if (answers[q.id] === q.correctAnswer) {
            secCorrect++;
          }
        }
      });
      return {
        id: sec.id,
        label: sec.label,
        total: secQuestions.length,
        attempted: secAttempted,
        correct: secCorrect,
      };
    });

    htmlQuestions.forEach((q) => {
      if (answers[q.id]) {
        attemptedCount++;
        if (answers[q.id] === q.correctAnswer) {
          correctCount++;
        }
      }
    });

    const score = (correctCount / totalQuestions) * 100;

    saveAssessmentResult({
      certification: examMeta.title,
      paperCode: examMeta.code,
      candidateName: candidateName.trim(),
      rollNumber,
      score,
      correctCount,
      attemptedCount,
      totalQuestions,
      timeSpentSeconds: EXAM_DURATION_SECONDS - timeLeft,
      sectionBreakdown,
      answers,
      submittedAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    });

    clearAssessmentState();
    navigate('/result');
  }, [answers, candidateName, examMeta.code, examMeta.title, navigate, rollNumber, timeLeft, totalQuestions]);

  // Countdown timer
  useEffect(() => {
    if (!hasStarted) return;
    if (timeLeft <= 0) {
      finalizeSubmission();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [hasStarted, timeLeft, finalizeSubmission]);

  const handleBeginExam = () => {
    if (!declarationChecked) return;
    setHasStarted(true);
    setVisited((prev) => (prev.includes(1) ? prev : [...prev, 1]));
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
    // Unmark review if user explicitly clicks Save & Next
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

  const handleSwitchSection = (sectionId) => {
    const firstIdx = htmlQuestions.findIndex((q) => q.sectionId === sectionId);
    if (firstIdx !== -1) {
      goToQuestion(firstIdx);
    }
  };

  // Compute counts for palette summary
  const answeredCount = Object.keys(answers).length;
  const markedCount = markedForReview.length;
  const visitedUnansweredCount = visited.filter(
    (id) => !answers[id] && !markedForReview.includes(id)
  ).length;
  const notVisitedCount = totalQuestions - visited.length;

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
      outline: isCurrent ? '2px solid var(--gov-navy)' : 'none',
      outlineOffset: isCurrent ? '2px' : '0px',
      boxShadow: isCurrent ? '0 0 0 2px rgba(15, 45, 89, 0.2)' : 'none',
    };
  };

  // ================= PHASE 1: GENERAL INSTRUCTIONS =================
  if (!hasStarted) {
    return (
      <div style={styles.instPage}>
        <div style={styles.cbtTopBar}>
          <div className="portal-container" style={styles.cbtTopInner}>
            <div style={styles.cbtBrand}>
              <ShieldCheck size={20} color="#fcd34d" />
              <span>MERIT MARK CBT PORTAL • GENERAL INSTRUCTIONS</span>
            </div>
            <Link to="/certifications" style={styles.backLink}>
              <ArrowLeft size={15} /> Back to Directory
            </Link>
          </div>
        </div>

        <div className="portal-container" style={styles.instContainer}>
          <div className="inst-grid">
            {/* Left: Instructions */}
            <div style={styles.instMainCard}>
              <div style={styles.instHeader}>
                <h1 style={styles.instTitle}>
                  Please Read the Instructions Carefully
                </h1>
                <span style={styles.paperBadge}>{examMeta.code}</span>
              </div>

              <div style={styles.instBody}>
                <h2 style={styles.instSubhead}>1. General Examination Details</h2>
                <ul style={styles.instList}>
                  <li>
                    Total duration of examination is <strong>{examMeta.durationMinutes} minutes</strong> covering{' '}
                    <strong>{totalQuestions} dummy multiple-choice questions</strong> across 3 sections.
                  </li>
                  <li>
                    The countdown clock at the top right corner displays the remaining time. When the timer reaches zero, the exam submits automatically.
                  </li>
                  <li>
                    <strong>Marking Scheme:</strong> +1 Mark is awarded for each correct response. There is <strong>no negative marking</strong>.
                  </li>
                </ul>

                <h2 style={styles.instSubhead}>2. Question Palette Color Legend</h2>
                <div style={styles.paletteGuideGrid}>
                  <div style={styles.guideItem}>
                    <span style={{ ...styles.guideBox, background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#0f172a' }}>1</span>
                    <span>You have not visited the question yet.</span>
                  </div>
                  <div style={styles.guideItem}>
                    <span style={{ ...styles.guideBox, background: '#dc2626', color: '#fff' }}>2</span>
                    <span>You have visited the question but not answered it.</span>
                  </div>
                  <div style={styles.guideItem}>
                    <span style={{ ...styles.guideBox, background: '#16a34a', color: '#fff' }}>3</span>
                    <span>You have answered the question.</span>
                  </div>
                  <div style={styles.guideItem}>
                    <span style={{ ...styles.guideBox, background: '#7c3aed', color: '#fff' }}>4</span>
                    <span>You have marked the question for review.</span>
                  </div>
                </div>

                <h2 style={styles.instSubhead}>3. Navigating &amp; Answering Questions</h2>
                <ul style={styles.instList}>
                  <li>Click on any question number in the right-hand Question Palette to jump directly to that question.</li>
                  <li>Use section tabs at the top to switch between <strong>Section A, Section B, and Section C</strong>.</li>
                  <li>Click <strong>Save &amp; Next</strong> to confirm and move ahead, <strong>Clear Response</strong> to deselect, or <strong>Mark for Review &amp; Next</strong> to revisit later.</li>
                </ul>

                <div style={styles.declarationBox}>
                  <label style={styles.declarationLabel}>
                    <input
                      type="checkbox"
                      checked={declarationChecked}
                      onChange={(e) => setDeclarationChecked(e.target.checked)}
                      style={styles.checkbox}
                    />
                    <span>
                      I have read and understood all the instructions. I agree that the current question bank consists of dummy practice questions for portal demonstration, and I am ready to begin the Computer-Based Test.
                    </span>
                  </label>
                </div>

                <div style={styles.instActions}>
                  <Link to="/course/html">
                    <Button variant="secondary">Review HTML5 Syllabus</Button>
                  </Link>
                  <Button
                    variant="blue"
                    size="lg"
                    disabled={!declarationChecked}
                    onClick={handleBeginExam}
                  >
                    I am ready to begin <ChevronRight size={18} />
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Candidate Profile Card */}
            <div style={styles.candidateInstCard}>
              <div style={styles.candidateHead}>CANDIDATE DETAILS</div>
              <div style={styles.candidateBody}>
                <div style={styles.avatarBox}>
                  <User size={34} color="var(--gov-navy)" />
                </div>
                <div style={styles.candRow}>
                  <span style={styles.candLabel}>Roll Number</span>
                  <span style={styles.candValMono}>{rollNumber}</span>
                </div>
                <div style={styles.candRow}>
                  <span style={styles.candLabel}>Paper Code</span>
                  <span style={styles.candVal}>{examMeta.code}</span>
                </div>
                <div style={styles.candRow}>
                  <span style={styles.candLabel}>Subject</span>
                  <span style={styles.candVal}>{examMeta.title}</span>
                </div>
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>Candidate Full Name (Optional)</label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Enter your name for scorecard"
                    style={styles.candInput}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= PHASE 2: LIVE CBT EXAM SCREEN =================
  const timerUrgent = timeLeft <= 300;

  return (
    <div style={styles.examShell}>
      {/* Sticky Official CBT Top Bar */}
      <header style={styles.cbtTopBar}>
        <div className="portal-container" style={styles.cbtTopInner}>
          <div style={styles.cbtBrand}>
            <ShieldCheck size={20} color="#fcd34d" />
            <div>
              <div style={styles.cbtExamName}>
                {examMeta.code} — {examMeta.title}
              </div>
              <div style={styles.cbtExamSub}>
                Merit Mark Computer-Based Examination Interface
              </div>
            </div>
          </div>

          <div style={styles.topRightGroup}>
            <div
              style={{
                ...styles.timerBox,
                background: timerUrgent ? '#991b1b' : '#091d3a',
                borderColor: timerUrgent ? '#f87171' : 'rgba(252, 211, 77, 0.45)',
              }}
            >
              <Clock size={16} color={timerUrgent ? '#fecaca' : '#fcd34d'} />
              <span>Time Left:</span>
              <strong style={styles.timerDigits}>{formatTimer(timeLeft)}</strong>
            </div>
          </div>
        </div>
      </header>

      {/* Section Switcher Bar */}
      <div style={styles.sectionBar}>
        <div className="portal-container" style={styles.sectionBarInner}>
          <span style={styles.sectionBarLabel}>SECTIONS:</span>
          <div style={styles.sectionTabs}>
            {htmlSections.map((sec) => {
              const secQs = htmlQuestions.filter((q) => q.sectionId === sec.id);
              const secAnswered = secQs.filter((q) => Boolean(answers[q.id])).length;
              const isActiveSec = currentQ.sectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => handleSwitchSection(sec.id)}
                  style={{
                    ...styles.secTab,
                    ...(isActiveSec ? styles.secTabActive : {}),
                  }}
                >
                  <span>{sec.shortLabel}</span>
                  <span
                    style={{
                      ...styles.secCountPill,
                      background: isActiveSec ? 'rgba(255,255,255,0.2)' : '#e2e8f0',
                      color: isActiveSec ? '#ffffff' : 'var(--ink-primary)',
                    }}
                  >
                    {secAnswered}/{secQs.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="portal-container cbt-workspace" style={styles.workspace}>
        {/* Left: Question Area */}
        <div style={styles.questionColumn}>
          <div style={styles.questionCard}>
            {/* Question Meta Strip */}
            <div style={styles.qHeader}>
              <div style={styles.qNumTitle}>
                Question No. {currentIndex + 1}{' '}
                <span style={styles.qOfTotal}>of {totalQuestions}</span>
              </div>
              <div style={styles.qBadges}>
                <span style={styles.topicBadge}>{currentQ.topic}</span>
                <span style={styles.marksBadge}>+1 Mark | 0 Negative</span>
              </div>
            </div>

            {/* Question Prompt */}
            <div style={styles.qBody}>
              <p style={styles.qPrompt}>{currentQ.question}</p>

              <div style={styles.optionsList}>
                {currentQ.options.map((option, idx) => {
                  const letters = ['A', 'B', 'C', 'D'];
                  const isSelected = answers[currentQ.id] === option;
                  return (
                    <button
                      key={idx}
                      type="button"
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
                      <span style={styles.optionText}>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CBT Action Bar */}
            <div style={styles.cbtFooterBar}>
              <div style={styles.actionGroupLeft}>
                <Button variant="purple" size="sm" onClick={handleMarkForReviewAndNext}>
                  <Bookmark size={15} /> Mark for Review &amp; Next
                </Button>
                <Button variant="secondary" size="sm" onClick={handleClearResponse}>
                  <RotateCcw size={15} /> Clear Response
                </Button>
              </div>

              <div style={styles.actionGroupRight}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => goToQuestion(currentIndex - 1)}
                  disabled={currentIndex === 0}
                >
                  <ChevronLeft size={16} /> Previous
                </Button>
                {currentIndex < totalQuestions - 1 ? (
                  <Button variant="success" size="sm" onClick={handleSaveAndNext}>
                    Save &amp; Next <ChevronRight size={16} />
                  </Button>
                ) : (
                  <Button variant="blue" size="sm" onClick={() => setShowSubmitModal(true)}>
                    Review &amp; Submit <CheckCircle2 size={16} />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Candidate Card + Question Palette */}
        <aside style={styles.sidebarColumn}>
          <div style={styles.candidateMini}>
            <div style={styles.candMiniAvatar}>
              <User size={22} color="var(--gov-navy)" />
            </div>
            <div>
              <div style={styles.candMiniName}>
                {candidateName.trim() || 'Candidate'}
              </div>
              <div style={styles.candMiniRoll}>Roll No: {rollNumber}</div>
            </div>
          </div>

          {/* Status Summary Counters */}
          <div style={styles.summaryCard}>
            <div style={styles.summaryTitle}>Response Summary</div>
            <div style={styles.summaryGrid}>
              <div style={styles.sumItem}>
                <span style={{ ...styles.sumBadge, background: 'var(--status-answered)', color: '#fff' }}>
                  {answeredCount}
                </span>
                <span>Answered</span>
              </div>
              <div style={styles.sumItem}>
                <span style={{ ...styles.sumBadge, background: 'var(--status-not-answered)', color: '#fff' }}>
                  {visitedUnansweredCount}
                </span>
                <span>Not Answered</span>
              </div>
              <div style={styles.sumItem}>
                <span style={{ ...styles.sumBadge, background: 'var(--status-review)', color: '#fff' }}>
                  {markedCount}
                </span>
                <span>Marked Review</span>
              </div>
              <div style={styles.sumItem}>
                <span
                  style={{
                    ...styles.sumBadge,
                    background: 'var(--status-not-visited)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--status-not-visited-border)',
                  }}
                >
                  {notVisitedCount}
                </span>
                <span>Not Visited</span>
              </div>
            </div>
          </div>

          {/* Question Palette */}
          <div style={styles.paletteCard}>
            <div style={styles.paletteHeader}>Question Palette (1 – {totalQuestions})</div>
            <div style={styles.paletteSections}>
              {htmlSections.map((sec) => {
                const secQuestions = htmlQuestions.filter((q) => q.sectionId === sec.id);
                return (
                  <div key={sec.id} style={styles.paletteSecBlock}>
                    <div style={styles.paletteSecTitle}>{sec.shortLabel}</div>
                    <div style={styles.paletteGrid}>
                      {secQuestions.map((q) => {
                        const qIdx = htmlQuestions.findIndex((item) => item.id === q.id);
                        const isMarkedAndAnswered =
                          markedForReview.includes(q.id) && Boolean(answers[q.id]);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => goToQuestion(qIdx)}
                            style={{
                              ...styles.paletteBtn,
                              ...getQuestionStatusStyle(q.id, qIdx),
                            }}
                            title={`Question ${q.id}: ${q.topic}`}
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
                onClick={() => setShowSubmitModal(true)}
              >
                Submit Examination
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <AlertTriangle size={20} color="#d97706" />
              <span>Confirm Final Exam Submission</span>
            </div>
            <div style={styles.modalBody}>
              <p style={styles.modalText}>
                Are you sure you want to submit <strong>{examMeta.code}</strong>? Once submitted, you cannot modify your answers.
              </p>
              <table style={styles.modalTable}>
                <thead>
                  <tr>
                    <th style={styles.mTh}>Total Qs</th>
                    <th style={styles.mTh}>Answered</th>
                    <th style={styles.mTh}>Not Answered</th>
                    <th style={styles.mTh}>Marked Review</th>
                    <th style={styles.mTh}>Not Visited</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={styles.mTd}>{totalQuestions}</td>
                    <td style={{ ...styles.mTd, color: 'var(--status-answered)', fontWeight: '700' }}>{answeredCount}</td>
                    <td style={{ ...styles.mTd, color: 'var(--status-not-answered)', fontWeight: '700' }}>{visitedUnansweredCount}</td>
                    <td style={{ ...styles.mTd, color: 'var(--status-review)', fontWeight: '700' }}>{markedCount}</td>
                    <td style={styles.mTd}>{notVisitedCount}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={styles.modalActions}>
              <Button variant="secondary" onClick={() => setShowSubmitModal(false)}>
                Return to Exam
              </Button>
              <Button variant="success" onClick={finalizeSubmission}>
                Yes, Submit Exam
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  // Instructions Screen
  instPage: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-page)',
  },
  instContainer: {
    padding: '1.75rem 1.25rem 3rem',
  },
  instGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) 310px',
    gap: '1.5rem',
    alignItems: 'start',
  },
  instMainCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  instHeader: {
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
    padding: '1rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  instTitle: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
  },
  paperBadge: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.8rem',
    fontWeight: '700',
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.25rem 0.65rem',
    borderRadius: '4px',
  },
  instBody: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.15rem',
  },
  instSubhead: {
    fontSize: '0.96rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    borderBottom: '1px solid var(--border-light)',
    paddingBottom: '0.35rem',
  },
  instList: {
    paddingLeft: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '0.9rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  paletteGuideGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '0.75rem',
    background: 'var(--bg-subtle)',
    padding: '1rem',
    borderRadius: '6px',
    border: '1px solid var(--border-light)',
  },
  guideItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.7rem',
    fontSize: '0.85rem',
    color: 'var(--ink-secondary)',
  },
  guideBox: {
    width: '28px',
    height: '28px',
    borderRadius: '5px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.8rem',
    flexShrink: 0,
  },
  declarationBox: {
    background: '#fffbeb',
    border: '1px solid #fde68a',
    borderRadius: '6px',
    padding: '1rem',
  },
  declarationLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.7rem',
    fontSize: '0.88rem',
    color: '#78350f',
    cursor: 'pointer',
    lineHeight: 1.5,
  },
  checkbox: {
    marginTop: '3px',
    width: '17px',
    height: '17px',
    cursor: 'pointer',
  },
  instActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    paddingTop: '0.5rem',
  },
  candidateInstCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  candidateHead: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.75rem 1.15rem',
    fontSize: '0.8rem',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  candidateBody: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  avatarBox: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'var(--gov-blue-soft)',
    border: '2px solid #bfdbfe',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 0.25rem',
  },
  candRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.86rem',
    borderBottom: '1px solid var(--border-light)',
    paddingBottom: '0.45rem',
  },
  candLabel: {
    color: 'var(--ink-muted)',
    fontWeight: '600',
  },
  candVal: {
    color: 'var(--ink-primary)',
    fontWeight: '700',
    textAlign: 'right',
  },
  candValMono: {
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: '700',
    color: 'var(--gov-navy)',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    marginTop: '0.25rem',
  },
  inputLabel: {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: 'var(--ink-secondary)',
  },
  candInput: {
    padding: '0.6rem 0.75rem',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    fontSize: '0.88rem',
    outline: 'none',
  },

  // Live CBT Shell
  examShell: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-page)',
  },
  cbtTopBar: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.7rem 0',
    borderBottom: '3px solid var(--gov-saffron)',
    position: 'sticky',
    top: 0,
    zIndex: 40,
  },
  cbtTopInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  cbtBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    fontWeight: '700',
    fontSize: '0.92rem',
  },
  cbtExamName: {
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#ffffff',
  },
  cbtExamSub: {
    fontSize: '0.72rem',
    color: '#bfdbfe',
    fontWeight: '500',
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    fontSize: '0.82rem',
    fontWeight: '600',
    color: '#e2e8f0',
    padding: '0.35rem 0.7rem',
    borderRadius: '4px',
    border: '1px solid rgba(255,255,255,0.25)',
  },
  topRightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  timerBox: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.4rem 0.85rem',
    borderRadius: '6px',
    border: '1px solid',
    fontSize: '0.86rem',
  },
  timerDigits: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '1rem',
    letterSpacing: '0.04em',
  },

  sectionBar: {
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border-strong)',
    padding: '0.6rem 0',
  },
  sectionBarInner: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
  sectionBarLabel: {
    fontSize: '0.76rem',
    fontWeight: '800',
    color: 'var(--ink-muted)',
    letterSpacing: '0.05em',
  },
  sectionTabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  secTab: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.42rem 0.85rem',
    borderRadius: '6px',
    border: '1px solid var(--border-strong)',
    background: 'var(--bg-subtle)',
    color: 'var(--ink-secondary)',
    fontSize: '0.83rem',
    fontWeight: '600',
  },
  secTabActive: {
    background: 'var(--gov-blue)',
    color: '#ffffff',
    borderColor: 'var(--gov-blue)',
  },
  secCountPill: {
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.1rem 0.4rem',
    borderRadius: '999px',
  },

  workspace: {
    padding: '1.25rem',
    flex: 1,
  },
  questionColumn: {
    display: 'flex',
    flexDirection: 'column',
  },
  questionCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '480px',
  },
  qHeader: {
    padding: '0.9rem 1.35rem',
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  qNumTitle: {
    fontSize: '1.02rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
  },
  qOfTotal: {
    fontWeight: '500',
    color: 'var(--ink-muted)',
    fontSize: '0.88rem',
  },
  qBadges: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  topicBadge: {
    fontSize: '0.76rem',
    fontWeight: '700',
    background: 'var(--gov-blue-soft)',
    color: 'var(--gov-blue)',
    border: '1px solid #bfdbfe',
    padding: '0.2rem 0.55rem',
    borderRadius: '4px',
  },
  marksBadge: {
    fontSize: '0.76rem',
    fontWeight: '700',
    background: '#f0fdf4',
    color: 'var(--status-answered)',
    border: '1px solid #bbf7d0',
    padding: '0.2rem 0.55rem',
    borderRadius: '4px',
  },
  qBody: {
    padding: '1.5rem 1.35rem',
    flex: 1,
  },
  qPrompt: {
    fontSize: '1.08rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
    lineHeight: 1.6,
    marginBottom: '1.5rem',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  optionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.9rem',
    width: '100%',
    padding: '0.9rem 1.1rem',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    background: '#ffffff',
    textAlign: 'left',
    fontSize: '0.95rem',
    color: 'var(--ink-primary)',
    transition: 'border-color 0.15s, background 0.15s',
  },
  optionRowSelected: {
    background: 'var(--gov-blue-soft)',
    borderColor: 'var(--gov-blue)',
    boxShadow: 'inset 0 0 0 1px var(--gov-blue)',
  },
  radioCircle: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border-strong)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--ink-secondary)',
    flexShrink: 0,
  },
  radioCircleSelected: {
    background: 'var(--gov-blue)',
    borderColor: 'var(--gov-blue)',
    color: '#ffffff',
  },
  optionText: {
    flex: 1,
    fontWeight: '500',
  },
  cbtFooterBar: {
    padding: '1rem 1.35rem',
    background: 'var(--bg-subtle)',
    borderTop: '1px solid var(--border-strong)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  actionGroupLeft: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.55rem',
  },
  actionGroupRight: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.55rem',
  },

  // Sidebar
  sidebarColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  candidateMini: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '0.85rem 1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    boxShadow: 'var(--shadow-sm)',
  },
  candMiniAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    background: 'var(--gov-blue-soft)',
    border: '1px solid #bfdbfe',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  candMiniName: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  candMiniRoll: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.76rem',
    color: 'var(--ink-muted)',
  },
  summaryCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '0.9rem 1rem',
    boxShadow: 'var(--shadow-sm)',
  },
  summaryTitle: {
    fontSize: '0.76rem',
    fontWeight: '800',
    textTransform: 'uppercase',
    color: 'var(--gov-navy)',
    letterSpacing: '0.04em',
    marginBottom: '0.65rem',
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.55rem',
    fontSize: '0.8rem',
    color: 'var(--ink-secondary)',
  },
  sumItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.45rem',
  },
  sumBadge: {
    minWidth: '24px',
    height: '22px',
    padding: '0 0.35rem',
    borderRadius: '4px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.76rem',
  },
  paletteCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  paletteHeader: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.65rem 1rem',
    fontSize: '0.82rem',
    fontWeight: '700',
  },
  paletteSections: {
    padding: '0.9rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.9rem',
    maxHeight: '360px',
    overflowY: 'auto',
  },
  paletteSecBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
  },
  paletteSecTitle: {
    fontSize: '0.74rem',
    fontWeight: '700',
    color: 'var(--ink-muted)',
    textTransform: 'uppercase',
  },
  paletteGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '0.45rem',
  },
  paletteBtn: {
    height: '34px',
    borderRadius: '5px',
    fontSize: '0.82rem',
    fontWeight: '700',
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
    border: '2px solid #ffffff',
  },
  submitWrap: {
    padding: '0.9rem 1rem',
    borderTop: '1px solid var(--border-strong)',
    background: 'var(--bg-subtle)',
  },

  // Modal
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15, 23, 42, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1rem',
    zIndex: 100,
  },
  modalCard: {
    background: '#ffffff',
    borderRadius: '8px',
    maxWidth: '520px',
    width: '100%',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border-strong)',
  },
  modalHeader: {
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
    padding: '1rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
  },
  modalBody: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  modalText: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  modalTable: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'center',
    fontSize: '0.84rem',
  },
  mTh: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.5rem 0.35rem',
    fontWeight: '600',
    border: '1px solid var(--gov-navy)',
  },
  mTd: {
    padding: '0.6rem 0.35rem',
    border: '1px solid var(--border-strong)',
    fontWeight: '600',
  },
  modalActions: {
    padding: '0.9rem 1.25rem',
    background: 'var(--bg-subtle)',
    borderTop: '1px solid var(--border-strong)',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.75rem',
  },
};

export default Assessment;
