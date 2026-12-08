import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Clock, FileCheck2, Layers, ShieldAlert } from 'lucide-react';
import Button from '../components/Button';
import { certifications } from '../data/certifications';

const HtmlCourse = () => {
  const course = certifications[0];

  return (
    <div className="animate-fade-in portal-container" style={styles.container}>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        <Link to="/" style={styles.breadLink}>Portal Home</Link>
        <span>/</span>
        <Link to="/certifications" style={styles.breadLink}>Examination Directory</Link>
        <span>/</span>
        <span>{course.code} Syllabus</span>
      </div>

      {/* Course Header Banner */}
      <div style={styles.banner}>
        <div style={styles.bannerLeft}>
          <div style={styles.badgesRow}>
            <span style={styles.codeBadge}>{course.code}</span>
            <span style={styles.levelBadge}>{course.level}</span>
            <span style={styles.liveBadge}>● MOCK CBT ACTIVE</span>
          </div>
          <h1 style={styles.title}>{course.title}</h1>
          <p style={styles.desc}>{course.description}</p>
        </div>

        <div style={styles.bannerAction}>
          <Link to={course.path} style={{ width: '100%' }}>
            <Button variant="blue" size="lg" fullWidth>
              Launch CBT Examination <ArrowRight size={18} />
            </Button>
          </Link>
          <span style={styles.noteHint}>
            Includes 30 Dummy Questions across 3 Sections
          </span>
        </div>
      </div>

      {/* Exam Pattern Summary Strip */}
      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <Layers size={20} color="var(--gov-navy)" />
          <div>
            <div style={styles.statLabel}>Paper Structure</div>
            <div style={styles.statValue}>3 Sections (10 Qs each)</div>
          </div>
        </div>
        <div style={styles.statCard}>
          <Clock size={20} color="var(--gov-navy)" />
          <div>
            <div style={styles.statLabel}>Exam Duration</div>
            <div style={styles.statValue}>{course.durationMinutes} Minutes</div>
          </div>
        </div>
        <div style={styles.statCard}>
          <FileCheck2 size={20} color="var(--gov-navy)" />
          <div>
            <div style={styles.statLabel}>Marking Scheme</div>
            <div style={styles.statValue}>+1 Correct • 0 Negative</div>
          </div>
        </div>
        <div style={styles.statCard}>
          <BookOpen size={20} color="var(--gov-navy)" />
          <div>
            <div style={styles.statLabel}>Qualifying Cutoff</div>
            <div style={styles.statValue}>{course.passMark}% (15 / 30)</div>
          </div>
        </div>
      </div>

      {/* Dummy Question Bank Notice */}
      <div style={styles.noticeBox}>
        <ShieldAlert size={19} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Practice Bank Notice:</strong> The assessment currently uses <strong>30 clearly labeled dummy questions</strong> (10 per section) so you can test section switching, question palette states, timer behavior, and scorecard output before inserting final exam items.
        </div>
      </div>

      {/* 3-Section Course Syllabus & Study Notes */}
      <div>
        <h2 style={styles.sectionHeading}>Course Modules, Syllabus &amp; Quick Revision Notes</h2>
        <div className="syllabus-grid">
          {course.sections.map((sec) => (
            <div key={sec.id} style={styles.moduleCard}>
              <div style={styles.moduleHead}>
                <span style={styles.moduleId}>{sec.id}</span>
                <span style={styles.moduleWeight}>{sec.questionCount} Questions • {sec.weightage}</span>
              </div>
              <div style={styles.moduleBody}>
                <h3 style={styles.moduleTitle}>{sec.name}</h3>

                <div style={styles.subHead}>Syllabus Topics Covered</div>
                <ul style={styles.topicList}>
                  {sec.topics.map((topic, i) => (
                    <li key={i} style={styles.topicItem}>
                      <CheckCircle2 size={15} color="var(--gov-blue)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div style={styles.notesBox}>
                  <div style={styles.notesTitle}>Key Exam Takeaways</div>
                  <ul style={styles.notesList}>
                    {sec.quickNotes.map((note, i) => (
                      <li key={i}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={styles.bottomCta}>
        <div>
          <h3 style={styles.bottomTitle}>Ready to Attempt {course.code}?</h3>
          <p style={styles.bottomSub}>
            Proceed to the General Instructions &amp; Candidate Declaration screen to start your timed CBT session.
          </p>
        </div>
        <Link to={course.path}>
          <Button variant="primary" size="lg">
            Proceed to Examination <ArrowRight size={18} />
          </Button>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '1.75rem 1.25rem 3.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.84rem',
    color: 'var(--ink-muted)',
    fontWeight: '500',
  },
  breadLink: {
    color: 'var(--gov-blue)',
    fontWeight: '600',
  },
  banner: {
    background: 'linear-gradient(135deg, #0f2d59 0%, #173f7a 100%)',
    color: '#ffffff',
    borderRadius: '10px',
    padding: '2rem',
    borderBottom: '4px solid var(--gov-saffron)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.5rem',
    boxShadow: 'var(--shadow-md)',
  },
  bannerLeft: {
    flex: '1 1 520px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  badgesRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    alignItems: 'center',
  },
  codeBadge: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.78rem',
    fontWeight: '700',
    background: 'rgba(255,255,255,0.16)',
    border: '1px solid rgba(255,255,255,0.3)',
    padding: '0.2rem 0.6rem',
    borderRadius: '4px',
  },
  levelBadge: {
    fontSize: '0.78rem',
    fontWeight: '600',
    color: '#dbeafe',
  },
  liveBadge: {
    fontSize: '0.72rem',
    fontWeight: '700',
    background: '#16a34a',
    padding: '0.18rem 0.55rem',
    borderRadius: '999px',
  },
  title: {
    fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
    fontWeight: '800',
    lineHeight: 1.2,
  },
  desc: {
    fontSize: '0.95rem',
    color: '#e2e8f0',
    lineHeight: 1.6,
    maxWidth: '720px',
  },
  bannerAction: {
    flex: '0 1 280px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.55rem',
  },
  noteHint: {
    fontSize: '0.78rem',
    color: '#cbd5e1',
    textAlign: 'center',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1rem',
  },
  statCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '1rem 1.15rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    boxShadow: 'var(--shadow-sm)',
  },
  statLabel: {
    fontSize: '0.74rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  statValue: {
    fontSize: '0.98rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  noticeBox: {
    background: 'var(--gov-saffron-soft)',
    border: '1px solid #fcd34d',
    borderRadius: '8px',
    padding: '0.9rem 1.15rem',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    fontSize: '0.9rem',
    color: '#78350f',
    lineHeight: 1.5,
  },
  sectionHeading: {
    fontSize: '1.35rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    marginBottom: '1rem',
  },
  moduleCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-sm)',
  },
  moduleHead: {
    background: 'var(--bg-subtle)',
    borderBottom: '1px solid var(--border-strong)',
    padding: '0.7rem 1.1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moduleId: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.76rem',
    fontWeight: '700',
    color: '#ffffff',
    background: 'var(--gov-navy)',
    padding: '0.18rem 0.5rem',
    borderRadius: '4px',
  },
  moduleWeight: {
    fontSize: '0.78rem',
    fontWeight: '600',
    color: 'var(--ink-muted)',
  },
  moduleBody: {
    padding: '1.15rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
    flex: 1,
  },
  moduleTitle: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
  },
  subHead: {
    fontSize: '0.75rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
    letterSpacing: '0.04em',
  },
  topicList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.55rem',
    fontSize: '0.88rem',
    color: 'var(--ink-secondary)',
  },
  topicItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.45rem',
    lineHeight: 1.45,
  },
  notesBox: {
    marginTop: 'auto',
    background: 'var(--gov-blue-soft)',
    border: '1px solid #bfdbfe',
    borderRadius: '6px',
    padding: '0.85rem 1rem',
  },
  notesTitle: {
    fontSize: '0.76rem',
    fontWeight: '800',
    textTransform: 'uppercase',
    color: 'var(--gov-navy)',
    marginBottom: '0.45rem',
  },
  notesList: {
    paddingLeft: '1.1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontSize: '0.82rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.45,
  },
  bottomCta: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '1.35rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    boxShadow: 'var(--shadow-sm)',
  },
  bottomTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
    marginBottom: '0.2rem',
  },
  bottomSub: {
    fontSize: '0.88rem',
    color: 'var(--ink-muted)',
  },
};

export default HtmlCourse;
