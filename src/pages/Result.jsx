import React, { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import {
  Award,
  ArrowRight,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  FileText,
} from 'lucide-react';
import { getAssessmentResult, saveCredential } from '../utils/storage';
import { calculateGrade, isPassing } from '../utils/grading';
import { generateCredentialId, formatDate } from '../utils/credential';
import { htmlQuestions } from '../data/htmlQuestions';
import Button from '../components/Button';

const Result = () => {
  const navigate = useNavigate();
  const result = getAssessmentResult();

  const [name, setName] = useState(() => result?.candidateName || '');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [showResponses, setShowResponses] = useState(false);

  if (!result) {
    return <Navigate to="/" />;
  }

  const {
    score,
    correctCount,
    attemptedCount = correctCount,
    totalQuestions,
    certification,
    paperCode = 'MM-HTML-101',
    rollNumber = 'MM26-100001',
    submittedAt,
    sectionBreakdown = [],
    answers = {},
  } = result;

  const grade = calculateGrade(score);
  const passed = isPassing(score);
  const roundedScore = Math.round(score);

  const handleGenerateCertificate = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter candidate full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    const credential = {
      credentialId: generateCredentialId(),
      rollNumber,
      paperCode,
      studentName: name.trim(),
      email: email.trim(),
      certification,
      score: roundedScore,
      correctCount,
      totalQuestions,
      grade,
      issueDate: formatDate(),
    };

    saveCredential(credential);
    navigate('/certificate');
  };

  return (
    <div className="animate-fade-in portal-container" style={styles.container}>
      {/* Official Scorecard Header */}
      <div style={styles.scoreCard}>
        <div style={styles.boardBanner}>
          <div>
            <div style={styles.boardName}>MERIT MARK EXAMINATION BOARD</div>
            <h1 style={styles.cardTitle}>PROVISIONAL EXAMINATION SCORE CARD</h1>
          </div>
          <div
            style={{
              ...styles.statusBadge,
              background: passed ? '#16a34a' : '#dc2626',
            }}
          >
            {passed ? (
              <>
                <CheckCircle2 size={16} /> QUALIFIED
              </>
            ) : (
              <>
                <XCircle size={16} /> NOT QUALIFIED
              </>
            )}
          </div>
        </div>

        {/* Candidate & Paper Metadata */}
        <div style={styles.metaGrid}>
          <div style={styles.metaCell}>
            <span style={styles.metaLabel}>Roll Number</span>
            <span style={styles.metaMono}>{rollNumber}</span>
          </div>
          <div style={styles.metaCell}>
            <span style={styles.metaLabel}>Paper Code</span>
            <span style={styles.metaMono}>{paperCode}</span>
          </div>
          <div style={styles.metaCell}>
            <span style={styles.metaLabel}>Examination Subject</span>
            <span style={styles.metaVal}>{certification}</span>
          </div>
          <div style={styles.metaCell}>
            <span style={styles.metaLabel}>Submitted On</span>
            <span style={styles.metaVal}>{submittedAt || formatDate()}</span>
          </div>
        </div>

        {/* Main Score Summary */}
        <div style={styles.summaryStrip}>
          <div style={styles.bigScoreBox}>
            <span style={styles.bigScoreLabel}>PERCENTAGE SCORE</span>
            <span
              style={{
                ...styles.bigScoreVal,
                color: passed ? 'var(--status-answered)' : 'var(--status-not-answered)',
              }}
            >
              {roundedScore}%
            </span>
            <span style={styles.gradeTag}>Grade {grade} • Cutoff 50%</span>
          </div>

          <div style={styles.statsBoxes}>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Total Questions</span>
              <span style={styles.statVal}>{totalQuestions}</span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Attempted</span>
              <span style={styles.statVal}>{attemptedCount}</span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Correct (+1)</span>
              <span style={{ ...styles.statVal, color: 'var(--status-answered)' }}>
                {correctCount}
              </span>
            </div>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>Incorrect / Unanswered</span>
              <span style={{ ...styles.statVal, color: 'var(--status-not-answered)' }}>
                {totalQuestions - correctCount}
              </span>
            </div>
          </div>
        </div>

        {/* Section-wise Performance Table */}
        {sectionBreakdown.length > 0 && (
          <div style={styles.sectionBlock}>
            <h2 style={styles.blockHeading}>Section-Wise Performance Summary</h2>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Section</th>
                    <th style={styles.thCenter}>Total Qs</th>
                    <th style={styles.thCenter}>Attempted</th>
                    <th style={styles.thCenter}>Correct</th>
                    <th style={styles.thCenter}>Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {sectionBreakdown.map((sec) => {
                    const pct = sec.total > 0 ? Math.round((sec.correct / sec.total) * 100) : 0;
                    return (
                      <tr key={sec.id}>
                        <td style={styles.td}>{sec.label}</td>
                        <td style={styles.tdCenter}>{sec.total}</td>
                        <td style={styles.tdCenter}>{sec.attempted}</td>
                        <td style={{ ...styles.tdCenter, fontWeight: '700', color: 'var(--gov-navy)' }}>
                          {sec.correct}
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

        {/* Certificate Claim or Retake Section */}
        <div style={styles.claimBlock}>
          {passed ? (
            <div style={styles.claimBox}>
              <div style={styles.claimHead}>
                <Award size={22} color="var(--gov-navy)" />
                <div>
                  <h3 style={styles.claimTitle}>Issue Provisional Certificate of Merit</h3>
                  <p style={styles.claimSub}>
                    Confirm candidate details below to generate and print your official Merit Mark certificate.
                  </p>
                </div>
              </div>

              <form onSubmit={handleGenerateCertificate} style={styles.form}>
                <div style={styles.formRow}>
                  <div style={styles.inputGroup}>
                    <label style={styles.inputLabel}>Candidate Full Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      style={styles.input}
                    />
                  </div>
                  <div style={styles.inputGroup}>
                    <label style={styles.inputLabel}>Candidate Email Address *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="candidate@example.com"
                      style={styles.input}
                    />
                  </div>
                </div>
                {error && <p style={styles.errorText}>{error}</p>}
                <div style={styles.formActions}>
                  <Link to="/certifications">
                    <Button type="button" variant="secondary">
                      Back to Directory
                    </Button>
                  </Link>
                  <Button type="submit" variant="primary" size="md">
                    Generate Certificate <ArrowRight size={17} />
                  </Button>
                </div>
              </form>
            </div>
          ) : (
            <div style={styles.failBox}>
              <p style={styles.failText}>
                A minimum score of <strong>50% ({Math.ceil(totalQuestions / 2)} / {totalQuestions})</strong> is required to qualify for the Certificate of Merit. Review the HTML5 syllabus and re-attempt the examination.
              </p>
              <div style={styles.failActions}>
                <Link to="/course/html">
                  <Button variant="secondary">Review HTML5 Syllabus</Button>
                </Link>
                <Button variant="primary" onClick={() => navigate('/assessment/html')}>
                  <RefreshCcw size={16} /> Re-attempt Examination
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Collapsible Question-wise Response Sheet */}
        <div style={styles.responseSection}>
          <button
            type="button"
            onClick={() => setShowResponses((prev) => !prev)}
            style={styles.responseToggle}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={17} />
              {showResponses ? 'Hide' : 'View'} Candidate Response Sheet &amp; Answer Key ({totalQuestions} Questions)
            </span>
            {showResponses ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {showResponses && (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Q.No</th>
                    <th style={styles.th}>Topic</th>
                    <th style={styles.th}>Your Response</th>
                    <th style={styles.th}>Correct Answer</th>
                    <th style={styles.thCenter}>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {htmlQuestions.map((q) => {
                    const userAns = answers[q.id];
                    const isCorrect = userAns === q.correctAnswer;
                    return (
                      <tr key={q.id}>
                        <td style={styles.td}>{q.id}</td>
                        <td style={styles.td}>{q.topic}</td>
                        <td style={styles.td}>{userAns || <em style={{ color: 'var(--ink-muted)' }}>Unattempted</em>}</td>
                        <td style={styles.td}>{q.correctAnswer}</td>
                        <td style={styles.tdCenter}>
                          {!userAns ? (
                            <span style={{ color: 'var(--ink-muted)', fontWeight: '600' }}>—</span>
                          ) : isCorrect ? (
                            <span style={{ color: 'var(--status-answered)', fontWeight: '700' }}>+1 Correct</span>
                          ) : (
                            <span style={{ color: 'var(--status-not-answered)', fontWeight: '700' }}>0 Wrong</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem 1.25rem 3.5rem',
  },
  scoreCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-md)',
  },
  boardBanner: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '1.35rem 1.75rem',
    borderBottom: '4px solid var(--gov-saffron)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  boardName: {
    fontSize: '0.76rem',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#bfdbfe',
    marginBottom: '0.2rem',
  },
  cardTitle: {
    fontSize: '1.35rem',
    fontWeight: '800',
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.4rem 0.9rem',
    borderRadius: '999px',
    fontSize: '0.82rem',
    fontWeight: '800',
    letterSpacing: '0.04em',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    padding: '1.25rem 1.75rem',
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
  },
  metaCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  metaLabel: {
    fontSize: '0.72rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  metaVal: {
    fontSize: '0.94rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  metaMono: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.94rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
  },
  summaryStrip: {
    padding: '1.5rem 1.75rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.5rem',
    alignItems: 'center',
    borderBottom: '1px solid var(--border-light)',
  },
  bigScoreBox: {
    flex: '0 1 250px',
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '1.15rem 1.35rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  bigScoreLabel: {
    fontSize: '0.72rem',
    fontWeight: '800',
    letterSpacing: '0.06em',
    color: 'var(--ink-muted)',
  },
  bigScoreVal: {
    fontSize: '3rem',
    fontWeight: '800',
    lineHeight: 1.1,
    margin: '0.3rem 0',
  },
  gradeTag: {
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
    background: 'var(--gov-blue-soft)',
    padding: '0.2rem 0.7rem',
    borderRadius: '999px',
  },
  statsBoxes: {
    flex: '1 1 420px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
    gap: '0.85rem',
  },
  statBox: {
    border: '1px solid var(--border-light)',
    borderRadius: '8px',
    padding: '0.9rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  statLabel: {
    fontSize: '0.74rem',
    fontWeight: '700',
    color: 'var(--ink-muted)',
    textTransform: 'uppercase',
  },
  statVal: {
    fontSize: '1.55rem',
    fontWeight: '800',
    color: 'var(--ink-primary)',
  },
  sectionBlock: {
    padding: '1.35rem 1.75rem',
    borderBottom: '1px solid var(--border-light)',
  },
  blockHeading: {
    fontSize: '1rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    marginBottom: '0.85rem',
  },
  tableWrap: {
    overflowX: 'auto',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.88rem',
  },
  th: {
    background: 'var(--bg-subtle)',
    textAlign: 'left',
    padding: '0.65rem 0.9rem',
    borderBottom: '1px solid var(--border-strong)',
    color: 'var(--gov-navy)',
    fontWeight: '700',
  },
  thCenter: {
    background: 'var(--bg-subtle)',
    textAlign: 'center',
    padding: '0.65rem 0.9rem',
    borderBottom: '1px solid var(--border-strong)',
    color: 'var(--gov-navy)',
    fontWeight: '700',
  },
  td: {
    padding: '0.65rem 0.9rem',
    borderBottom: '1px solid var(--border-light)',
    color: 'var(--ink-secondary)',
  },
  tdCenter: {
    padding: '0.65rem 0.9rem',
    borderBottom: '1px solid var(--border-light)',
    textAlign: 'center',
    color: 'var(--ink-secondary)',
  },
  claimBlock: {
    padding: '1.5rem 1.75rem',
    borderBottom: '1px solid var(--border-light)',
  },
  claimBox: {
    background: 'var(--gov-blue-soft)',
    border: '1px solid #bfdbfe',
    borderRadius: '8px',
    padding: '1.35rem',
  },
  claimHead: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  claimTitle: {
    fontSize: '1.05rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
  },
  claimSub: {
    fontSize: '0.86rem',
    color: 'var(--ink-secondary)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.9rem',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '0.9rem',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  inputLabel: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
  },
  input: {
    padding: '0.68rem 0.85rem',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    background: '#ffffff',
    fontSize: '0.92rem',
    outline: 'none',
  },
  errorText: {
    color: 'var(--error)',
    fontSize: '0.84rem',
    fontWeight: '600',
  },
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: '0.75rem',
    marginTop: '0.25rem',
  },
  failBox: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '8px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  failText: {
    fontSize: '0.92rem',
    color: '#7f1d1d',
  },
  failActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  responseSection: {
    padding: '1.25rem 1.75rem 1.75rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  responseToggle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '0.85rem 1.1rem',
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '0.9rem',
    color: 'var(--gov-navy)',
  },
};

export default Result;
