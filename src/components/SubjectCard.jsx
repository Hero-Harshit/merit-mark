import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SubjectIcon from './SubjectIcon';

const SubjectCard = ({ subject }) => {
  return (
    <article
      style={styles.card}
      className="subject-card-link"
      data-testid={`subject-card-${subject.id}`}
    >
      <div style={styles.top}>
        <div style={styles.titleRow}>
          <SubjectIcon subjectId={subject.id} size={22} />
          <h3 style={styles.name}>{subject.name}</h3>
        </div>
        <p style={styles.description}>{subject.description}</p>
      </div>

      <div style={styles.meta}>
        <span>{subject.questionCount} questions</span>
        <span style={styles.sep} aria-hidden="true">/</span>
        <span>{subject.durationMinutes} min</span>
      </div>

      <div style={styles.actions}>
        <Link
          to={subject.resourcePath}
          data-testid={`open-resource-${subject.id}`}
          style={styles.guideLink}
          className="text-link-hover"
        >
          Free resources
        </Link>
        <Link
          to={subject.assessmentPath}
          data-testid={`start-assessment-${subject.id}`}
          style={styles.startLink}
          className="text-link-hover"
        >
          <span>Start test</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
};

const styles = {
  card: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-md)',
    padding: '1.3rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.9rem',
    boxShadow: 'var(--shadow-sm)',
  },
  top: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    flex: 1,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  name: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    letterSpacing: '-0.01em',
  },
  description: {
    fontSize: '0.88rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.52,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.42rem',
    fontSize: '0.8rem',
    color: 'var(--ink-muted)',
    fontFamily: 'var(--font-mono)',
  },
  sep: {
    color: 'rgba(212, 178, 95, 0.45)',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    paddingTop: '0.85rem',
    borderTop: '1px solid var(--border-light)',
  },
  guideLink: {
    fontSize: '0.86rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
  },
  startLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3rem',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
  },
};

export default SubjectCard;
