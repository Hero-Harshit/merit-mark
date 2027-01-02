import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const BrandMark = ({ size = 54 }) => (
  <span
    className="floating-nav-logo"
    style={{
      width: `${size}px`,
      height: `${size}px`,
      overflow: 'hidden',
      display: 'block',
      flexShrink: 0,
      borderRadius: '50%',
    }}
  >
    <img
      src="/pages4dev-logo.webp"
      alt="Pages4Dev logo"
      width={size}
      height={size}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '50%',
        display: 'block',
      }}
    />
  </span>
);

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideShell =
    location.pathname === '/certificate' ||
    location.pathname.startsWith('/certificate/') ||
    location.pathname.startsWith('/assessment/');

  if (hideShell) return null;

  const isNavActive = (path) => {
    if (path === '/assessments') {
      return (
        location.pathname === '/assessments' ||
        location.pathname === '/certifications'
      );
    }
    if (path === '/resources') {
      return location.pathname.startsWith('/resources');
    }
    if (path === '/roadmaps') {
      return location.pathname.startsWith('/roadmaps');
    }
    return location.pathname === path;
  };

  const navItems = [
    { to: '/assessments', label: 'Certifications', testId: 'nav-assessments' },
    { to: '/resources', label: 'Resources', testId: 'nav-resources' },
    { to: '/roadmaps', label: 'Roadmaps', testId: 'nav-roadmaps' },
  ];

  return (
    <header
      className={`floating-nav-wrap no-print ${scrolled ? 'scrolled' : ''}`}
    >
      <div className={`floating-nav-row ${scrolled ? 'scrolled' : ''}`}>
        <Link
          to="/"
          className={`floating-nav-brand-pill ${scrolled ? 'scrolled' : ''}`}
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark size={54} />
          <span style={styles.brandName}>Pages4Dev</span>
        </Link>

        <button
          type="button"
          className={`portal-mobile-toggle ${scrolled ? 'scrolled' : ''}`}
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
                className={`floating-nav-item-pill ${active ? 'active' : ''} ${scrolled ? 'scrolled' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

const styles = {
  brandName: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--mm-gold-bright)',
    letterSpacing: '0.03em',
    whiteSpace: 'nowrap',
  },
};

export default Navbar;
