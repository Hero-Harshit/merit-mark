import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  ArrowRight,
  BookOpen,
  MonitorCheck,
  ClipboardList,
  Award,
  CheckCircle2,
  Info,
} from 'lucide-react';
import Button from '../components/Button';
import { certifications } from '../data/certifications';

const Home = () => {
  const htmlExam = certifications[0];

  const workflowSteps = [
    {
      num: '01',
      title: 'Select Examination Paper',
      desc: 'Browse the Examination Directory, review paper syllabus and marking scheme, and open the mock CBT module.',
      icon: ClipboardList,
    },
    {
      num: '02',
      title: 'Read General Instructions',
      desc: 'Confirm candidate roll details, review CBT palette rules, and accept the examination declaration.',
      icon: Info,
    },
    {
      num: '03',
      title: 'Attempt Computer-Based Test',
      desc: 'Navigate across sections, Save & Next, Clear Response, or Mark for Review with live countdown timer.',
      icon: MonitorCheck,
    },
    {
      num: '04',
      title: 'Scorecard & Certificate',
      desc: 'Inspect section-wise accuracy, review the response sheet, and print your official Certificate of Merit.',
      icon: Award,
    },
  ];

  const paletteLegend = [
    { label: 'Not Visited', desc: 'You have not visited the question yet.', bg: '#f1f5f9', border: '#cbd5e1', color: '#334155' },
    { label: 'Not Answered', desc: 'You visited the question but did not select an option.', bg: '#dc2626', border: '#dc2626', color: '#ffffff' },
    { label: 'Answered', desc: 'Your selected response is saved for evaluation.', bg: '#16a34a', border: '#16a34a', color: '#ffffff' },
    { label: 'Marked for Review', desc: 'Flagged for revisiting before final submission.', bg: '#7c3aed', border: '#7c3aed', color: '#ffffff' },
    { label: 'Answered & Marked', desc: 'Saved response that is also flagged for review.', bg: '#7c3aed', border: '#16a34a', color: '#ffffff', dot: true },
  ];

  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Official Notice Bar */}
      <div style={styles.noticeStrip}>
        <div className="portal-container" style={styles.noticeInner}>
          <span style={styles.noticeTag}>
            <Bell size={13} /> PUBLIC NOTICE
          </span>
          <span style={styles.noticeText}>
            <strong>{htmlExam.code} (HTML5 Fundamentals)</strong> Mock CBT Portal is now LIVE with{' '}
            {htmlExam.questionCount} dummy practice questions across 3 sections ({htmlExam.durationMinutes} Mins).
          </span>
          <Link to="/assessment/html" style={styles.noticeAction}>
            Attempt Now →
          </Link>
        </div>
      </div>

      {/* Main Split Hero */}
      <section style={styles.heroSection}>
        <div className="portal-container hero-grid">
          <div style={styles.heroCard}>
            <div style={styles.officialKicker}>
              NATIONAL COMPUTER-BASED TESTING (CBT) PLATFORM
            </div>
            <h1 style={styles.heroTitle}>
              Merit Mark Standardized Examination Portal
            </h1>
            <p style={styles.heroDesc}>
              An official-style Computer-Based Test interface engineered after national competitive
              examinations (JEE / MHT-CET pattern). Review subject syllabi, attempt timed section-wise
              assessments, and generate instant scorecards.
            </p>
            <div style={styles.heroActions}>
              <Link to="/assessment/html">
                <Button variant="primary" size="lg">
                  Start HTML5 CBT Exam <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/course/html">
                <Button variant="secondary" size="lg">
                  <BookOpen size={18} /> HTML5 Course &amp; Syllabus
                </Button>
              </Link>
              <Link to="/certifications">
                <Button variant="ghost" size="lg">
                  Examination Directory
                </Button>
              </Link>
            </div>
          </div>

          {/* Active Examination Bulletin Box */}
          <div style={styles.scheduleCard}>
            <div style={styles.scheduleHeader}>
              <span>ACTIVE EXAMINATION SCHEDULE</span>
              <span style={styles.liveChip}>● LIVE</span>
            </div>
            <div style={styles.scheduleBody}>
              <table style={styles.table}>
                <tbody>
                  <tr>
                    <td style={styles.tdLabel}>Paper Code</td>
                    <td style={styles.tdVal}><code>{htmlExam.code}</code></td>
                  </tr>
                  <tr>
                    <td style={styles.tdLabel}>Subject</td>
                    <td style={styles.tdVal}><strong>{htmlExam.title}</strong></td>
                  </tr>
                  <tr>
                    <td style={styles.tdLabel}>Exam Pattern</td>
                    <td style={styles.tdVal}>3 Sections × 10 Dummy MCQs (30 Total)</td>
                  </tr>
                  <tr>
                    <td style={styles.tdLabel}>Duration</td>
                    <td style={styles.tdVal}>{htmlExam.durationMinutes} Minutes (Timed CBT)</td>
                  </tr>
                  <tr>
                    <td style={styles.tdLabel}>Marking Scheme</td>
                    <td style={styles.tdVal}>+1 Mark / Question • No Negative Marking</td>
                  </tr>
                  <tr>
                    <td style={styles.tdLabel}>Passing Criteria</td>
                    <td style={styles.tdVal}>{htmlExam.passMark}% (15 / 30 Marks)</td>
                  </tr>
                </tbody>
              </table>

              <div style={styles.scheduleFooter}>
                <Link to="/course/html" style={{ flex: 1 }}>
                  <Button variant="secondary" fullWidth size="sm">
                    Read Syllabus
                  </Button>
                </Link>
                <Link to="/assessment/html" style={{ flex: 1 }}>
                  <Button variant="blue" fullWidth size="sm">
                    Launch Mock Test
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Examination Procedure Steps */}
      <section style={styles.section}>
        <div className="portal-container">
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Examination Workflow</h2>
            <p style={styles.sectionSub}>
              Follow the standard four-stage CBT examination cycle from syllabus review to scorecard.
            </p>
          </div>
          <div style={styles.stepsGrid}>
            {workflowSteps.map(({ num, title, desc, icon: Icon }) => (
              <div key={num} style={styles.stepCard}>
                <div style={styles.stepTop}>
                  <span style={styles.stepNum}>STEP {num}</span>
                  <Icon size={20} color="var(--gov-navy)" />
                </div>
                <h3 style={styles.stepTitle}>{title}</h3>
                <p style={styles.stepDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Information Bulletin & Palette Legend */}
      <section style={{ ...styles.section, paddingBottom: '3.5rem' }}>
        <div className="portal-container two-col-grid">
          <div style={styles.panel}>
            <div style={styles.panelHeader}>CANDIDATE GUIDELINES &amp; CONDUCT</div>
            <ul style={styles.guidelineList}>
              <li style={styles.guidelineItem}>
                <CheckCircle2 size={17} color="var(--status-answered)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Questions are divided into <strong>Section A, Section B, and Section C</strong> for structured evaluation.</span>
              </li>
              <li style={styles.guidelineItem}>
                <CheckCircle2 size={17} color="var(--status-answered)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Use <strong>Save &amp; Next</strong> to confirm your answer before moving forward, or <strong>Mark for Review</strong> to revisit later.</span>
              </li>
              <li style={styles.guidelineItem}>
                <CheckCircle2 size={17} color="var(--status-answered)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Exam progress is automatically preserved in your browser session in case of accidental refresh.</span>
              </li>
              <li style={styles.guidelineItem}>
                <CheckCircle2 size={17} color="var(--status-answered)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Candidates scoring <strong>50% or above</strong> qualify for the printable Certificate of Merit.</span>
              </li>
            </ul>
          </div>

          <div style={styles.panel}>
            <div style={styles.panelHeader}>CBT QUESTION PALETTE LEGEND</div>
            <div style={styles.legendList}>
              {paletteLegend.map((item) => (
                <div key={item.label} style={styles.legendRow}>
                  <span
                    style={{
                      ...styles.legendSwatch,
                      background: item.bg,
                      borderColor: item.border,
                      color: item.color,
                    }}
                  >
                    1
                    {item.dot && <span style={styles.legendDot} />}
                  </span>
                  <div>
                    <div style={styles.legendLabel}>{item.label}</div>
                    <div style={styles.legendDesc}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  noticeStrip: {
    background: 'var(--gov-saffron-soft)',
    borderBottom: '1px solid #fde68a',
    padding: '0.65rem 0',
  },
  noticeInner: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    flexWrap: 'wrap',
    fontSize: '0.86rem',
  },
  noticeTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    background: '#b45309',
    color: '#ffffff',
    padding: '0.18rem 0.55rem',
    borderRadius: '4px',
    fontSize: '0.72rem',
    fontWeight: '700',
    letterSpacing: '0.04em',
  },
  noticeText: {
    color: '#78350f',
    flex: 1,
    minWidth: '220px',
  },
  noticeAction: {
    fontWeight: '700',
    color: 'var(--gov-navy)',
    textDecoration: 'underline',
  },
  heroSection: {
    paddingTop: '0.5rem',
  },
  heroCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderTop: '4px solid var(--gov-navy)',
    borderRadius: '10px',
    padding: '2.25rem',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '1.15rem',
  },
  officialKicker: {
    fontSize: '0.76rem',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: 'var(--gov-blue)',
    background: 'var(--gov-blue-soft)',
    border: '1px solid #bfdbfe',
    padding: '0.28rem 0.7rem',
    borderRadius: '4px',
    width: 'fit-content',
  },
  heroTitle: {
    fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    lineHeight: 1.18,
    letterSpacing: '-0.02em',
  },
  heroDesc: {
    fontSize: '0.98rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.65,
  },
  heroActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
    marginTop: '0.35rem',
  },
  scheduleCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
  },
  scheduleHeader: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    padding: '0.85rem 1.25rem',
    fontSize: '0.82rem',
    fontWeight: '700',
    letterSpacing: '0.06em',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveChip: {
    background: '#16a34a',
    color: '#ffffff',
    padding: '0.15rem 0.55rem',
    borderRadius: '999px',
    fontSize: '0.72rem',
  },
  scheduleBody: {
    padding: '1rem 1.25rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    flex: 1,
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.88rem',
  },
  tdLabel: {
    padding: '0.52rem 0.4rem',
    color: 'var(--ink-muted)',
    fontWeight: '600',
    borderBottom: '1px solid var(--border-light)',
    width: '40%',
  },
  tdVal: {
    padding: '0.52rem 0.4rem',
    color: 'var(--ink-primary)',
    borderBottom: '1px solid var(--border-light)',
  },
  scheduleFooter: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: 'auto',
  },
  section: {
    padding: '0.5rem 0',
  },
  sectionHead: {
    marginBottom: '1.25rem',
  },
  sectionTitle: {
    fontSize: '1.45rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    marginBottom: '0.25rem',
  },
  sectionSub: {
    fontSize: '0.92rem',
    color: 'var(--ink-muted)',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '1rem',
  },
  stepCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '1.25rem',
    boxShadow: 'var(--shadow-sm)',
  },
  stepTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.75rem',
  },
  stepNum: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--gov-blue)',
    background: 'var(--gov-blue-soft)',
    padding: '0.2rem 0.55rem',
    borderRadius: '4px',
  },
  stepTitle: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    marginBottom: '0.4rem',
  },
  stepDesc: {
    fontSize: '0.86rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  panel: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
  },
  panelHeader: {
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
    padding: '0.8rem 1.2rem',
    fontSize: '0.8rem',
    fontWeight: '800',
    letterSpacing: '0.05em',
    color: 'var(--gov-navy)',
  },
  guidelineList: {
    listStyle: 'none',
    padding: '1.15rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    fontSize: '0.9rem',
    color: 'var(--ink-secondary)',
  },
  guidelineItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.6rem',
    lineHeight: 1.5,
  },
  legendList: {
    padding: '1.1rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  legendRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
  },
  legendSwatch: {
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    border: '2px solid transparent',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '0.82rem',
    flexShrink: 0,
    position: 'relative',
  },
  legendDot: {
    position: 'absolute',
    bottom: '-3px',
    right: '-3px',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: '#16a34a',
    border: '2px solid #ffffff',
  },
  legendLabel: {
    fontSize: '0.86rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  legendDesc: {
    fontSize: '0.8rem',
    color: 'var(--ink-muted)',
  },
};

export default Home;
