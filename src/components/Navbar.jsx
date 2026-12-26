import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const BrandMark = ({ size = 36 }) => (
  <span
    style={{
      width: `${size}px`,
      height: `${size}px`,
      overflow: 'hidden',
      display: 'block',
      flexShrink: 0,
    }}
  >
    <img
      src="/merit-mark-logo.png"
      alt="Merit Mark logo"
      width={size}
      height={size}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: 'scale(1.08)',
        display: 'block',
      }}
    />
  </span>
);

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const hideShell =
    location.pathname === '/certificate' ||
    location.pathname.startsWith('/certificate/') ||
    location.pathname.startsWith('/assessment/');

  if (hideShell) return null;

  const isNavActive = (path) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/assessments') {
      return (
        location.pathname === '/assessments' ||
        location.pathname === '/certifications'
      );
    }
    if (path === '/resources') {
      return location.pathname.startsWith('/resources');
    }
    return location.pathname === path;
  };

  const navItems = [
    { to: '/', label: 'Home', testId: 'nav-home' },
    { to: '/assessments', label: 'Tests', testId: 'nav-assessments' },
    { to: '/resources', label: 'Free Resources', testId: 'nav-resources' },
  ];

  return (
    <header style={styles.wrapper} className="no-print">
      <div className="portal-container" style={styles.inner}>
        <Link to="/" style={styles.brand} onClick={() => setMobileOpen(false)}>
          <BrandMark size={36} />
          <span style={styles.brandName}>Merit Mark</span>
        </Link>

        <button
          type="button"
          className="portal-mobile-toggle"
          data-testid="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <nav
          aria-label="Primary navigation"
          className={`portal-nav-links ${mobileOpen ? 'open' : ''}`}
        >
          {navItems.map(({ to, label, testId }) => {
            const active = isNavActive(to);
            return (
              <Link
                key={to}
                to={to}
                data-testid={testId}
                className="nav-item-link"
                onClick={() => setMobileOpen(false)}
                style={{
                  ...styles.navLink,
                  ...(active ? styles.navLinkActive : {}),
                }}
              >
                {label}
              </Link>
            );
          })}
          <Link
            to="/assessments"
            onClick={() => setMobileOpen(false)}
            className="mm-btn-primary"
            style={styles.ctaLink}
          >
            <span>Start a test</span>
            <ArrowRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
};

const styles = {
  wrapper: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    background: 'linear-gradient(90deg, rgba(7, 18, 32, 0.96) 0%, rgba(11, 33, 33, 0.96) 100%)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(212, 178, 95, 0.2)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
    gap: '1rem',
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.68rem',
  },
  brandName: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--mm-gold-bright)',
    letterSpacing: '0.03em',
  },
  navLink: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.45rem 0.85rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
    transition: 'background-color 0.15s ease, color 0.15s ease',
  },
  navLinkActive: {
    background: 'var(--mm-gold-soft)',
    color: 'var(--mm-gold-bright)',
    fontWeight: '600',
  },
  ctaLink: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.35rem',
    padding: '0.48rem 1rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.88rem',
    fontWeight: '700',
    background: 'var(--mm-gold)',
    color: '#071220',
    border: '1px solid var(--mm-gold-deep)',
    marginLeft: '0.45rem',
    transition: 'background-color 0.15s ease',
  },
};

export default Navbar;
