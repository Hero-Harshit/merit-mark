import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { subjects } from '../data/subjects';

const Footer = () => {
  const location = useLocation();
  const hideShell =
    location.pathname === '/certificate' ||
    location.pathname.startsWith('/certificate/') ||
    location.pathname.startsWith('/assessment/');

  if (hideShell) return null;

  return (
    <footer style={styles.footer} className="no-print">
      <div className="portal-container">
        <div style={styles.topRow}>
          <div style={styles.brandBlock}>
            <Link to="/" style={styles.brandRow}>
              <span style={styles.brandLogoWrap}>
                <img
                  src="/pages4dev-logo.webp"
                  alt="Pages4Dev logo"
                  width={30}
                  height={30}
                  style={styles.brandLogo}
                />
              </span>
              <span style={styles.brand}>Pages4Dev</span>
            </Link>
            <p style={styles.tagline}>
              The Global Standard for Tech Skills.
            </p>
          </div>

          <div className="footer-links-area">
            <div style={styles.linkGroup}>
              <Link to="/" style={styles.link} className="text-link-hover">Home</Link>
              <Link to="/assessments" style={styles.link} className="text-link-hover">Certifications</Link>
              <Link to="/resources" style={styles.link} className="text-link-hover">Resources</Link>
              <Link to="/roadmaps" style={styles.link} className="text-link-hover">Roadmaps</Link>
              <Link to="/verify" style={styles.link} className="text-link-hover" data-testid="footer-verify-link">Verify</Link>
            </div>
            <div style={styles.subjectRow}>
              {subjects.map((subject) => (
                <Link
                  key={subject.id}
                  to={subject.assessmentPath}
                  style={styles.subjectLink}
                  className="text-link-hover"
                >
                  {subject.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.bottomRow}>
          <span>© 2027 Pages4Dev</span>
          <span>The only webpages developers need.</span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: 'rgba(3, 12, 8, 0.72)',
    borderTop: '1px solid rgba(212, 178, 95, 0.18)',
    marginTop: 'auto',
    padding: '2.25rem 0 1.65rem',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1.5rem',
    paddingBottom: '1.5rem',
    borderBottom: '1px solid var(--border-light)',
  },
  brandBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  brandRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.55rem',
    width: 'fit-content',
  },
  brandLogoWrap: {
    width: '30px',
    height: '30px',
    overflow: 'hidden',
    display: 'block',
    flexShrink: 0,
    borderRadius: '50%',
  },
  brandLogo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
    display: 'block',
  },
  brand: {
    fontSize: '1.02rem',
    fontWeight: '700',
    color: 'var(--mm-gold-bright)',
    letterSpacing: '0.02em',
  },
  tagline: {
    fontSize: '0.88rem',
    color: 'var(--ink-muted)',
  },
  linkGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1.25rem',
  },
  link: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
  },
  subjectRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.85rem',
  },
  subjectLink: {
    fontSize: '0.82rem',
    color: 'var(--ink-muted)',
  },
  bottomRow: {
    paddingTop: '1.15rem',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem',
    fontSize: '0.8rem',
    color: 'var(--ink-muted)',
  },
};

export default Footer;
