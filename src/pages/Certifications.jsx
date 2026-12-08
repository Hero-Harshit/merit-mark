import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import CertificationCard from '../components/CertificationCard';
import { certifications, categories } from '../data/certifications';

const Certifications = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Examinations');

  const filteredCerts = certifications.filter((cert) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.code.toLowerCase().includes(q) ||
      cert.description.toLowerCase().includes(q);
    const matchesCategory =
      activeCategory === 'All Examinations' || cert.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-fade-in portal-container" style={styles.container}>
      {/* Page Banner */}
      <div style={styles.headerCard}>
        <div>
          <div style={styles.kicker}>EXAMINATION DIRECTORY • SESSION 2026–27</div>
          <h1 style={styles.title}>Notified Examinations &amp; Mock Tests</h1>
          <p style={styles.subtitle}>
            Select an active Computer-Based Test (CBT) paper below to review syllabus details or begin the examination.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={styles.filterPanel}>
        <div style={styles.searchWrap}>
          <Search size={18} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search by paper code (e.g. MM-HTML-101) or subject..."
            style={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={styles.categoriesRow}>
          <span style={styles.filterLabel}>
            <Filter size={14} /> Subject Filter:
          </span>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  ...styles.catBtn,
                  ...(active ? styles.catBtnActive : {}),
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.resultCount}>
        Showing <strong>{filteredCerts.length}</strong> notified{' '}
        {filteredCerts.length === 1 ? 'examination' : 'examinations'}
      </div>

      {filteredCerts.length > 0 ? (
        <div style={styles.grid}>
          {filteredCerts.map((cert) => (
            <CertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      ) : (
        <div style={styles.emptyBox}>
          <h3 style={styles.emptyTitle}>No Matching Examination Found</h3>
          <p style={styles.emptyText}>
            {searchQuery
              ? 'No examination matches your search query. Try clearing the search box.'
              : 'Examinations under this subject category will be notified in upcoming sessions.'}
          </p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem 1.25rem 3.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  headerCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderLeft: '5px solid var(--gov-navy)',
    borderRadius: '8px',
    padding: '1.5rem 1.75rem',
    boxShadow: 'var(--shadow-sm)',
  },
  kicker: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--gov-blue)',
    letterSpacing: '0.06em',
    marginBottom: '0.3rem',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: '800',
    color: 'var(--gov-navy)',
    marginBottom: '0.35rem',
  },
  subtitle: {
    fontSize: '0.95rem',
    color: 'var(--ink-secondary)',
  },
  filterPanel: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: '8px',
    padding: '1.15rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    boxShadow: 'var(--shadow-sm)',
  },
  searchWrap: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: '0.95rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-muted)',
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 2.65rem',
    border: '1px solid var(--border-strong)',
    borderRadius: '6px',
    fontSize: '0.94rem',
    color: 'var(--ink-primary)',
    background: 'var(--bg-subtle)',
    outline: 'none',
  },
  categoriesRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  filterLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--ink-muted)',
    marginRight: '0.35rem',
  },
  catBtn: {
    padding: '0.4rem 0.9rem',
    borderRadius: '6px',
    border: '1px solid var(--border-strong)',
    background: '#ffffff',
    color: 'var(--ink-secondary)',
    fontSize: '0.84rem',
    fontWeight: '600',
  },
  catBtnActive: {
    background: 'var(--gov-navy)',
    color: '#ffffff',
    borderColor: 'var(--gov-navy)',
  },
  resultCount: {
    fontSize: '0.88rem',
    color: 'var(--ink-muted)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
    gap: '1.25rem',
  },
  emptyBox: {
    background: 'var(--bg-surface)',
    border: '1px dashed var(--border-strong)',
    borderRadius: '8px',
    padding: '3rem 1.5rem',
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: '1.15rem',
    fontWeight: '700',
    color: 'var(--gov-navy)',
    marginBottom: '0.4rem',
  },
  emptyText: {
    fontSize: '0.92rem',
    color: 'var(--ink-muted)',
  },
};

export default Certifications;
