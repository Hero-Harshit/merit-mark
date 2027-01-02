import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';

const NotFound = () => {
  return (
    <div className="animate-fade-in portal-container" style={styles.wrap}>
      <div className="mm-card-slant" style={styles.card} data-testid="not-found-page">
        <div style={styles.code}>404</div>
        <h1 style={styles.heading}>Page not found</h1>
        <p style={styles.text}>
          That link does not exist on Pages4Dev. Explore resources or take an assessment instead.
        </p>
        <div style={styles.actions}>
          <Link to="/assessments">
            <Button variant="primary" size="md">
              <span>Browse tests</span>
              <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/resources">
            <Button variant="secondary" size="md">
              Free resources
            </Button>
          </Link>
        </div>
        <Link to="/" className="text-link-hover" style={styles.homeLink}>
          Back to Home
        </Link>
      </div>
    </div>
  );
};

const styles = {
  wrap: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(2.75rem, 7vw, 5rem) 1rem',
  },
  card: {
    width: '100%',
    maxWidth: '580px',
    padding: 'clamp(2rem, 4.5vw, 3rem)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.95rem',
  },
  code: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.92rem',
    fontWeight: '700',
    letterSpacing: '0.2em',
    color: 'var(--mm-gold-bright)',
    padding: '0.32rem 0.8rem',
    background: 'var(--mm-gold-soft)',
    border: '1px solid var(--border-gold)',
  },
  heading: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.75rem, 3.2vw, 2.3rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.15,
  },
  text: {
    fontSize: '0.95rem',
    color: 'var(--ink-secondary)',
    maxWidth: '420px',
    lineHeight: 1.58,
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '0.75rem',
    marginTop: '0.4rem',
  },
  homeLink: {
    marginTop: '0.35rem',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
  },
};

export default NotFound;
