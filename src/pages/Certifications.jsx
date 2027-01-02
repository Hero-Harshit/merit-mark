import React, { useState } from 'react';
import { Search } from 'lucide-react';
import SubjectCard from '../components/SubjectCard';
import { subjects, SUBJECT_CATEGORIES } from '../data/subjects';
import Button from '../components/Button';

const Certifications = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSubjects = subjects.filter((subject) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      subject.name.toLowerCase().includes(q) ||
      subject.title.toLowerCase().includes(q) ||
      subject.description.toLowerCase().includes(q);
    const matchesCategory =
      activeCategory === 'All' || subject.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-fade-in portal-container" style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Certifications</h1>
        <p style={styles.subtitle}>
          12 core domains. 30 questions, 30 minutes each.
        </p>
      </div>

      <div style={styles.controls}>
        <div className="mm-search-slant" style={styles.searchWrap}>
          <Search size={17} style={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search certifications"
            placeholder="Search subjects..."
            className="mm-search-slant-input"
            style={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div style={styles.tabsRow} role="group" aria-label="Filter by category">
          {SUBJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`mm-chip-slant ${active ? 'active' : ''}`.trim()}
                style={{
                  ...styles.tabBtn,
                  ...(active ? styles.tabBtnActive : {}),
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredSubjects.length > 0 ? (
        <div className="subjects-grid">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      ) : (
        <div style={styles.emptyBox}>
          <p style={styles.emptyText}>No subjects match that search.</p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
          >
            Show all subjects
          </Button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    paddingTop: '2.5rem',
    paddingBottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.75rem',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.9rem, 3.5vw, 2.5rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '1rem',
    color: 'var(--ink-secondary)',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.85rem',
  },
  searchWrap: {
    position: 'relative',
    flex: '1 1 260px',
    maxWidth: '360px',
  },
  searchIcon: {
    position: 'absolute',
    left: '0.85rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-muted)',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '0.6rem 0.9rem 0.6rem 2.4rem',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '0.92rem',
    color: 'var(--ink-primary)',
    background: 'var(--bg-code)',
  },
  tabsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.4rem',
  },
  tabBtn: {
    padding: '0.44rem 0.9rem',
    borderRadius: 'var(--radius-sm)',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'var(--border-strong)',
    background: 'var(--bg-surface)',
    color: 'var(--ink-secondary)',
    fontSize: '0.86rem',
    fontWeight: '500',
  },
  tabBtnActive: {
    background: 'var(--mm-gold)',
    color: '#040d09',
    borderColor: 'var(--mm-gold-deep)',
    fontWeight: '700',
  },
  emptyBox: {
    background: 'var(--bg-surface)',
    border: '1px dashed var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: '2.5rem 1.5rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.9rem',
  },
  emptyText: {
    fontSize: '0.95rem',
    color: 'var(--ink-secondary)',
  },
};

export default Certifications;
