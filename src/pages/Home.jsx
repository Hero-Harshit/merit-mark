import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import SubjectCard from '../components/SubjectCard';
import { subjects } from '../data/subjects';

const Home = () => {
  const pillars = [
    {
      num: '01',
      title: 'Curated Learning',
      text: 'Concise Quickies, authentic books, and video tutorials across 12 core subjects.',
    },
    {
      num: '02',
      title: 'Skill Assessments',
      text: 'Structured 30-question evaluations built across three progressive tiers.',
    },
    {
      num: '03',
      title: 'Verifiable Credentials',
      text: 'Earn a Certificate of Merit with a permanent link anyone can verify.',
    },
  ];

  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Hero */}
      <section style={styles.heroSection}>
        <div className="portal-container hero-grid">
          <div style={styles.heroCopy}>
            <div style={styles.heroKicker}>
              The only webpages developers need.
            </div>
            <h1 style={styles.heroTitle}>
              The Global Standard<br />
              <span style={styles.heroTitleAccent}>for Tech Skills.</span>
            </h1>
            <p style={styles.heroDesc}>
              Curated guides, authentic books, video tutorials, and verifiable assessments across 12 core engineering domains.
            </p>
            <div style={styles.heroActions}>
              <Link to="/resources">
                <Button variant="primary" size="lg">
                  <span>Explore resources</span>
                  <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to="/assessments">
                <Button variant="secondary" size="lg">
                  Take Exam
                </Button>
              </Link>
            </div>
          </div>

          {/* Premium emerald & gold-foil certificate preview (A4 landscape 1920/1358) */}
          <div className="hero-preview-wrap" aria-label="Sample Certificate of Merit layout">
            <div className="hero-cert-card cert-premium-surface">
              <div className="cert-premium-overlay">
                <div className="cert-premium-title">Certificate of Merit</div>
                <div className="cert-premium-awarded">AWARDED TO</div>
                <div className="cert-premium-name">Your Name</div>
                <div className="cert-premium-line" />
                <div className="cert-premium-subject">
                  For Demonstrating Proficiency in &ldquo;Subject&rdquo;
                </div>
                <div className="cert-premium-pill">
                  <div className="cert-premium-pill-col">
                    <div className="cert-premium-pill-label">SCORE</div>
                    <div className="cert-premium-pill-value">XX / 100</div>
                  </div>
                  <div className="cert-premium-pill-sep" />
                  <div className="cert-premium-pill-col">
                    <div className="cert-premium-pill-label">DATE &amp; TIME</div>
                    <div className="cert-premium-pill-gold">Auto-stamped</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section style={styles.subjectsSection}>
        <div className="portal-container">
          <div style={styles.sectionHead}>
            <h2 style={styles.sectionTitle}>Explore subjects</h2>
            <Link to="/assessments" style={styles.viewAll} className="text-link-hover">
              All certifications <ArrowRight size={15} />
            </Link>
          </div>

          <div className="subjects-grid">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Pillars */}
      <section style={styles.stepsSection}>
        <div className="portal-container">
          <h2 style={styles.stepsHeading}>Inside the ecosystem</h2>
          <div className="steps-row">
            {pillars.map((pillar) => (
              <div key={pillar.num} style={styles.step}>
                <span style={styles.stepNum}>{pillar.num}</span>
                <h3 style={styles.stepTitle}>{pillar.title}</h3>
                <p style={styles.stepText}>{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
  },
  heroSection: {
    padding: 'clamp(3rem, 6.5vw, 5.25rem) 0 clamp(2.75rem, 5.5vw, 4.25rem)',
    borderBottom: '1px solid rgba(212, 178, 95, 0.16)',
  },
  heroCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.15rem',
  },
  heroKicker: {
    fontSize: '0.82rem',
    fontWeight: '700',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--mm-accent)',
  },
  heroTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(2.45rem, 5vw, 4.15rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.07,
    letterSpacing: '-0.025em',
  },
  heroTitleAccent: {
    color: 'var(--mm-gold-bright)',
  },
  heroDesc: {
    fontSize: 'clamp(1rem, 1.5vw, 1.18rem)',
    color: 'var(--ink-secondary)',
    lineHeight: 1.62,
    maxWidth: '560px',
  },
  heroActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem',
    marginTop: '0.25rem',
  },
  subjectsSection: {
    padding: 'clamp(2.75rem, 5vw, 4rem) 0',
  },
  sectionHead: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  sectionTitle: {
    fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    letterSpacing: '-0.02em',
  },
  viewAll: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
  },
  stepsSection: {
    padding: 'clamp(2.5rem, 5vw, 3.75rem) 0',
    borderTop: '1px solid var(--border-light)',
    background: 'rgba(4, 14, 9, 0.45)',
  },
  stepsHeading: {
    fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    letterSpacing: '-0.02em',
    marginBottom: '1.75rem',
  },
  step: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
    borderTop: '1px solid rgba(212, 178, 95, 0.25)',
    paddingTop: '1.05rem',
  },
  stepNum: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.82rem',
    fontWeight: '700',
    color: 'var(--mm-gold-bright)',
  },
  stepTitle: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  stepText: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
};

export default Home;
