import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const hideShell =
    location.pathname.startsWith('/certificate') ||
    location.pathname.startsWith('/assessment');

  if (hideShell) return null;

  return (
    <footer style={styles.footer} className="no-print">
      <div className="portal-container">
        <div style={styles.top}>
          <div>
            <div style={styles.brand}>MERIT MARK EXAMINATION BOARD</div>
            <p style={styles.tagline}>
              Standardized Computer-Based Testing (CBT) &amp; Technical Skill Assessment Portal
            </p>
          </div>
          <div style={styles.links}>
            <Link to="/" style={styles.link}>Portal Home</Link>
            <Link to="/certifications" style={styles.link}>Exam Directory</Link>
            <Link to="/course/html" style={styles.link}>HTML5 Syllabus</Link>
            <Link to="/assessment/html" style={styles.link}>Start CBT Mock Test</Link>
          </div>
        </div>
        <div style={styles.bottom}>
          <span>© {new Date().getFullYear()} Merit Mark Examination Board. All Rights Reserved.</span>
          <span>Best viewed in 1280×720 or higher resolution • CBT Mock Environment</span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'var(--gov-navy-dark)',
    color: '#cbd5e1',
    marginTop: 'auto',
    padding: '2.25rem 0 1.5rem',
    borderTop: '4px solid var(--gov-saffron)',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1.5rem',
    paddingBottom: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
  },
  brand: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: '0.04em',
    marginBottom: '0.35rem',
  },
  tagline: {
    fontSize: '0.84rem',
    color: '#94a3b8',
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.25rem',
  },
  link: {
    fontSize: '0.86rem',
    color: '#e2e8f0',
    fontWeight: '500',
  },
  bottom: {
    paddingTop: '1.1rem',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.75rem',
    fontSize: '0.78rem',
    color: '#94a3b8',
  },
};

export default Footer;
