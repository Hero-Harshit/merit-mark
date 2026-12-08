import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X, FileText, BookOpen, Home } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const hideShell =
    location.pathname.startsWith('/certificate') ||
    location.pathname.startsWith('/assessment');

  if (hideShell) return null;

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { to: '/', label: 'Portal Home', icon: Home },
    { to: '/certifications', label: 'Examination Directory', icon: FileText },
    { to: '/course/html', label: 'HTML5 Course & Syllabus', icon: BookOpen },
  ];

  return (
    <header style={styles.wrapper} className="no-print">
      {/* Top Institutional Utility Bar */}
      <div style={styles.topStrip}>
        <div className="portal-container" style={styles.topStripInner}>
          <span style={styles.topStripText}>
            MERIT MARK EXAMINATION BOARD (MMEB) • NATIONAL COMPUTER-BASED TESTING (CBT) PORTAL
          </span>
          <span style={styles.topStripBadge}>SESSION 2026–27 • MOCK PORTAL</span>
        </div>
      </div>

      {/* Main Header */}
      <div style={styles.mainHeader}>
        <div className="portal-container" style={styles.headerInner}>
          <Link to="/" style={styles.brand} onClick={() => setMobileOpen(false)}>
            <div style={styles.emblem}>
              <ShieldCheck size={26} color="#ffffff" />
            </div>
            <div>
              <div style={styles.brandTitle}>MERIT MARK</div>
              <div style={styles.brandSub}>National Technical &amp; Skill Assessment Board</div>
            </div>
          </Link>

          <button
            type="button"
            className="portal-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={`portal-nav-links ${mobileOpen ? 'open' : ''}`}>
            {navItems.map(({ to, label, icon: Icon }) => {
              const active = isActive(to);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    ...styles.navLink,
                    ...(active ? styles.navLinkActive : {}),
                  }}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              );
            })}
            <Link
              to="/assessment/html"
              onClick={() => setMobileOpen(false)}
              style={styles.ctaLink}
            >
              Launch HTML5 CBT
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

const styles = {
  wrapper: {
    position: 'sticky',
    top: 0,
    zIndex: 50,
    boxShadow: 'var(--shadow-sm)',
  },
  topStrip: {
    background: 'var(--gov-navy-dark)',
    color: '#cbd5e1',
    fontSize: '0.72rem',
    fontWeight: '600',
    letterSpacing: '0.04em',
    padding: '0.4rem 0',
    borderBottom: '2px solid var(--gov-saffron)',
  },
  topStripInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  topStripText: {
    color: '#e2e8f0',
  },
  topStripBadge: {
    background: 'rgba(217, 119, 6, 0.2)',
    color: '#fcd34d',
    border: '1px solid rgba(252, 211, 77, 0.35)',
    padding: '0.12rem 0.55rem',
    borderRadius: '4px',
    fontSize: '0.68rem',
  },
  mainHeader: {
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border-strong)',
    position: 'relative',
  },
  headerInner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.85rem 1.25rem',
    gap: '1rem',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
  },
  emblem: {
    width: '44px',
    height: '44px',
    borderRadius: '8px',
    background: 'var(--gov-navy)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'inset 0 0 0 2px rgba(217, 119, 6, 0.65)',
    flexShrink: 0,
  },
  brandTitle: {
    fontSize: '1.2rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    letterSpacing: '0.04em',
    lineHeight: 1.15,
  },
  brandSub: {
    fontSize: '0.75rem',
    color: 'var(--ink-muted)',
    fontWeight: '500',
  },
  navLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.5rem 0.85rem',
    borderRadius: '6px',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--ink-secondary)',
    transition: 'background 0.15s, color 0.15s',
  },
  navLinkActive: {
    background: 'var(--gov-blue-soft)',
    color: 'var(--gov-blue)',
  },
  ctaLink: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontSize: '0.86rem',
    fontWeight: '700',
    background: 'var(--gov-navy)',
    color: '#ffffff',
    marginLeft: '0.25rem',
  },
};

export default Navbar;
