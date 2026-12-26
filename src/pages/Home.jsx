import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import SubjectCard from '../components/SubjectCard';
import { subjects } from '../data/subjects';

const Home = () => {
  const steps = [
    {
      num: '01',
      title: 'Pick a subject',
      text: 'Choose from 12 topics. Read the free resource first if you like.',
    },
    {
      num: '02',
      title: 'Take the test',
      text: '30 questions in 30 minutes: 10 easy, 10 medium, 10 hard.',
    },
    {
      num: '03',
      title: 'Get your certificate',
      text: 'Score 50% or higher. Type your name and download the PNG.',
    },
  ];

  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Hero */}
      <section style={styles.heroSection}>
        <div className="portal-container hero-grid">
          <div style={styles.heroCopy}>
            <h1 style={styles.heroTitle}>
              Free tech tests.<br />
              <span style={styles.heroTitleAccent}>Real certificates.</span>
            </h1>
            <p style={styles.heroDesc}>
              Test what you know in 12 subjects. Score 50% or higher to download your Certificate of Merit right away.
            </p>
            <div style={styles.heroActions}>
              <Link to="/assessments">
                <Button variant="primary" size="lg">
                  <span>Take a test</span>
                  <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to="/resources">
                <Button variant="secondary" size="lg">
                  Free resources
                </Button>
              </Link>
            </div>
            <p style={styles.heroNote}>
              Free for students. No account needed.
            </p>
          </div>

          {/* Redesigned midnight-pine & satin-gold certificate preview (A4 landscape 1.414:1) */}
          <div className="hero-preview-wrap" aria-label="Sample Certificate of Merit layout">
            <div className="hero-cert-card">
              <div className="hero-cert-outer">
                <div className="hero-cert-inner">
                  <span className="cert-corner cert-corner-tl" aria-hidden="true" />
                  <span className="cert-corner cert-corner-tr" aria-hidden="true" />
                  <span className="cert-corner cert-corner-bl" aria-hidden="true" />
                  <span className="cert-corner cert-corner-br" aria-hidden="true" />

                  <div style={styles.certBrandBlock}>
                    <span style={styles.certLogoWrap}>
                      <img
                        src="/merit-mark-logo.png"
                        alt="Merit Mark logo"
                        width={42}
                        height={42}
                        style={styles.certLogo}
                      />
                    </span>
                    <div style={styles.certTop}>MERIT MARK</div>
                    <div style={styles.certOrnament}>
                      <span style={styles.certOrnLine} />
                      <span style={styles.certOrnDiamond} />
                      <span style={styles.certOrnLine} />
                    </div>
                  </div>

                  <div style={styles.certBodyBlock}>
                    <div style={styles.certHeading}>Certificate of Merit</div>
                    <div style={styles.certAwarded}>AWARDED TO</div>
                    <div style={styles.certName}>Your Name</div>
                    <div style={styles.certLine} />
                    <div style={styles.certSubject}>Python, SQL, React, and more</div>
                  </div>

                  <div style={styles.certMetaRow}>
                    <div>
                      <div style={styles.certMetaLabel}>Score</div>
                      <div style={styles.certMetaValue}>24 / 30</div>
                    </div>
                    <div style={styles.certMetaSep} />
                    <div>
                      <div style={styles.certMetaLabel}>Date &amp; Time</div>
                      <div style={styles.certMetaValueTeal}>Auto-stamped</div>
                    </div>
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
            <h2 style={styles.sectionTitle}>Pick a subject</h2>
            <Link to="/assessments" style={styles.viewAll} className="text-link-hover">
              All tests <ArrowRight size={15} />
            </Link>
          </div>

          <div className="subjects-grid">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={styles.stepsSection}>
        <div className="portal-container">
          <h2 style={styles.stepsHeading}>How it works</h2>
          <div className="steps-row">
            {steps.map((step) => (
              <div key={step.num} style={styles.step}>
                <span style={styles.stepNum}>{step.num}</span>
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepText}>{step.text}</p>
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
    gap: '1.25rem',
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
  heroNote: {
    fontSize: '0.86rem',
    color: 'var(--ink-muted)',
  },
  certBrandBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.25rem',
  },
  certBodyBlock: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.22rem',
  },
  certLogoWrap: {
    width: '42px',
    height: '42px',
    overflow: 'hidden',
    display: 'block',
  },
  certLogo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: 'scale(1.08)',
    display: 'block',
  },
  certTop: {
    fontSize: '0.68rem',
    fontWeight: '700',
    letterSpacing: '0.24em',
    color: '#ecd084',
  },
  certOrnament: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.55rem',
    width: '190px',
    marginTop: '0.08rem',
  },
  certOrnLine: {
    flex: 1,
    height: '1px',
    background: 'rgba(212, 178, 95, 0.45)',
  },
  certOrnDiamond: {
    width: '6px',
    height: '6px',
    transform: 'rotate(45deg)',
    background: '#d4b25f',
  },
  certHeading: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.3rem, 2.1vw, 1.65rem)',
    fontWeight: '700',
    color: '#f2efe6',
    lineHeight: 1.15,
  },
  certAwarded: {
    fontSize: '0.6rem',
    letterSpacing: '0.2em',
    color: '#869c97',
    marginTop: '0.18rem',
  },
  certName: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.55rem, 2.4vw, 1.95rem)',
    color: '#ecd084',
    lineHeight: 1.15,
  },
  certLine: {
    width: '210px',
    height: '1px',
    background:
      'linear-gradient(90deg, transparent, #45b3a4, #d4b25f, #45b3a4, transparent)',
  },
  certSubject: {
    fontSize: '0.84rem',
    color: '#b6c5c2',
    marginTop: '0.12rem',
  },
  certMetaRow: {
    padding: '0.58rem 1.2rem',
    border: '1px solid rgba(212, 178, 95, 0.28)',
    borderRadius: '8px',
    background: 'rgba(5, 12, 20, 0.65)',
    width: '100%',
    maxWidth: '420px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: '1rem',
  },
  certMetaSep: {
    width: '1px',
    height: '28px',
    background: 'rgba(212, 178, 95, 0.25)',
  },
  certMetaLabel: {
    fontSize: '0.64rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#869c97',
  },
  certMetaValue: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: '#f2efe6',
    fontFamily: 'var(--font-mono)',
  },
  certMetaValueTeal: {
    fontSize: '0.88rem',
    fontWeight: '700',
    color: '#6fe0cf',
    fontFamily: 'var(--font-mono)',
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
    background: 'rgba(6, 15, 25, 0.42)',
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
