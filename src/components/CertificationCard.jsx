import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock, FileCheck2, Award } from 'lucide-react';
import Button from './Button';

const CertificationCard = ({ cert }) => {
  return (
    <div style={styles.card}>
      <div style={styles.cardTop}>
        <div style={styles.topRow}>
          <span style={styles.codeBadge}>{cert.code}</span>
          <span style={styles.liveBadge}>● {cert.status || 'LIVE'}</span>
        </div>
        <div style={styles.categoryLine}>
          {cert.category} • {cert.level}
        </div>
        <h3 style={styles.title}>{cert.title}</h3>
      </div>

      <div style={styles.body}>
        <p style={styles.description}>{cert.description}</p>

        <div style={styles.specsGrid}>
          <div style={styles.specBox}>
            <span style={styles.specLabel}>Questions</span>
            <span style={styles.specValue}>{cert.questionCount} MCQs</span>
          </div>
          <div style={styles.specBox}>
            <span style={styles.specLabel}>Duration</span>
            <span style={styles.specValue}>
              <Clock size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              {cert.durationMinutes} Mins
            </span>
          </div>
          <div style={styles.specBox}>
            <span style={styles.specLabel}>Qualifying</span>
            <span style={styles.specValue}>
              <Award size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              {cert.passMark}%
            </span>
          </div>
          <div style={styles.specBox}>
            <span style={styles.specLabel}>Marking</span>
            <span style={styles.specValue}>
              <FileCheck2 size={14} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
              +1 / 0
            </span>
          </div>
        </div>

        {cert.sections && (
          <div style={styles.sectionsWrap}>
            <div style={styles.sectionsHeading}>Exam Paper Sections</div>
            <div style={styles.sectionTags}>
              {cert.sections.map((sec) => (
                <span key={sec.id} style={styles.sectionTag}>
                  {sec.name} ({sec.questionCount})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={styles.footer}>
        {cert.coursePath && (
          <Link to={cert.coursePath} style={{ flex: 1 }}>
            <Button variant="secondary" fullWidth>
              <BookOpen size={16} /> Syllabus &amp; Notes
            </Button>
          </Link>
        )}
        <Link to={cert.path} style={{ flex: 1 }}>
          <Button variant="primary" fullWidth>
            Start CBT Exam <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '10px',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  cardTop: {
    background: 'linear-gradient(135deg, #0f2d59 0%, #173f7a 100%)',
    color: '#ffffff',
    padding: '1.35rem 1.5rem',
    borderBottom: '3px solid var(--gov-saffron)',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.75rem',
  },
  codeBadge: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.78rem',
    fontWeight: '700',
    background: 'rgba(255,255,255,0.14)',
    border: '1px solid rgba(255,255,255,0.28)',
    padding: '0.2rem 0.6rem',
    borderRadius: '4px',
    letterSpacing: '0.04em',
  },
  liveBadge: {
    fontSize: '0.72rem',
    fontWeight: '700',
    background: '#16a34a',
    color: '#ffffff',
    padding: '0.18rem 0.55rem',
    borderRadius: '999px',
    letterSpacing: '0.04em',
  },
  categoryLine: {
    fontSize: '0.78rem',
    color: '#bfdbfe',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    marginBottom: '0.35rem',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: '700',
    lineHeight: 1.3,
  },
  body: {
    padding: '1.35rem 1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.15rem',
    flex: 1,
  },
  description: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.6,
  },
  specsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.75rem',
  },
  specBox: {
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border-light)',
    borderRadius: '6px',
    padding: '0.6rem 0.8rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15rem',
  },
  specLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
    letterSpacing: '0.04em',
  },
  specValue: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  sectionsWrap: {
    borderTop: '1px solid var(--border-light)',
    paddingTop: '0.95rem',
  },
  sectionsHeading: {
    fontSize: '0.76rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
    letterSpacing: '0.04em',
    marginBottom: '0.5rem',
  },
  sectionTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  sectionTag: {
    fontSize: '0.78rem',
    fontWeight: '600',
    background: 'var(--gov-blue-soft)',
    color: 'var(--gov-navy)',
    border: '1px solid #bfdbfe',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
  },
  footer: {
    padding: '1rem 1.5rem 1.35rem',
    borderTop: '1px solid var(--border-light)',
    background: 'var(--bg-subtle)',
    display: 'flex',
    gap: '0.75rem',
    flexWrap: 'wrap',
  },
};

export default CertificationCard;
