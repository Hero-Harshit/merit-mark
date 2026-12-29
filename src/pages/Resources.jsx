import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import Button from '../components/Button';
import InlineText from '../components/InlineText';
import SubjectIcon from '../components/SubjectIcon';
import { subjects, getSubjectById } from '../data/subjects';
import { getStudyGuide } from '../data/studyGuides';

const TIER_STYLES = {
  Foundation: {
    background: 'rgba(82, 184, 114, 0.14)',
    color: '#7ee2a3',
    borderColor: 'rgba(82, 184, 114, 0.35)',
  },
  Intermediate: {
    background: 'rgba(69, 179, 164, 0.14)',
    color: '#7fe3d5',
    borderColor: 'rgba(69, 179, 164, 0.35)',
  },
  Advanced: {
    background: 'rgba(212, 178, 95, 0.14)',
    color: '#ecd084',
    borderColor: 'rgba(212, 178, 95, 0.35)',
  },
};

const CodeExampleCard = ({ example }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div style={styles.exampleWrap}>
      <div className="mm-code-card" style={styles.codeCardStretch}>
        <div style={styles.codeHeader}>
          <span style={styles.codeTitle}>
            <InlineText text={example.title} />
          </span>
          <button
            type="button"
            onClick={handleCopy}
            style={styles.copyBtn}
            aria-label={`Copy code for ${example.title}`}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="mm-code-block" style={styles.codePreStretch}>
          <code>{example.code}</code>
        </pre>
      </div>
      {example.note && (
        <p style={styles.exampleNote}>
          <InlineText text={example.note} />
        </p>
      )}
    </div>
  );
};

const ResourceView = ({ subject, guide }) => {
  const [expandedModules, setExpandedModules] = useState(() => {
    const initial = {};
    guide.modules.forEach((mod) => {
      initial[mod.id] = true;
    });
    return initial;
  });

  const allExpanded = guide.modules.every((mod) => expandedModules[mod.id]);

  const toggleModule = (modId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const toggleAll = () => {
    const nextState = !allExpanded;
    const updated = {};
    guide.modules.forEach((mod) => {
      updated[mod.id] = nextState;
    });
    setExpandedModules(updated);
  };

  const jumpTo = (elementId, modId) => {
    if (modId) {
      setExpandedModules((prev) => ({ ...prev, [modId]: true }));
    }
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div data-testid={`resource-content-${subject.id}`} style={styles.contentColumn}>
      {/* Subject Header */}
      <section style={styles.banner}>
        <div style={styles.bannerLeft}>
          <div style={styles.metaLine}>
            Free Resources · {subject.name} · {guide.estimatedReadMinutes} min read
          </div>
          <h1 style={styles.title}>{guide.title}</h1>
          <p style={styles.subtitle}>{guide.subtitle}</p>
        </div>

        <Link to={subject.assessmentPath} style={{ flexShrink: 0 }}>
          <Button variant="primary" size="md">
            <span>Take {subject.name} test</span>
            <ArrowRight size={16} />
          </Button>
        </Link>
      </section>

      {/* Balanced 2-Column Overview & Quick Facts */}
      <section className="resources-overview-grid">
        <div style={styles.overviewBox}>
          <div style={styles.boxLabel}>What you will learn</div>
          <p style={styles.overviewText}>
            <InlineText text={guide.overview} />
          </p>
        </div>

        <div style={styles.factsBox}>
          <div style={styles.boxLabel}>Test info</div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Questions</span>
            <span style={styles.factVal}>{subject.questionCount}</span>
          </div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Time limit</span>
            <span style={styles.factVal}>{subject.durationMinutes} min</span>
          </div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Pass mark</span>
            <span style={styles.factVal}>
              {subject.passThresholdPercent}%
            </span>
          </div>
        </div>
      </section>

      {/* Quick Section Jump Bar + Expand/Collapse Control */}
      <div style={styles.jumpBar}>
        <div style={styles.jumpLinks}>
          {guide.modules.map((mod, idx) => (
            <button
              key={mod.id}
              type="button"
              className="resources-jump-btn"
              onClick={() => jumpTo(`section-${mod.id}`, mod.id)}
              style={styles.jumpBtn}
            >
              {idx + 1}. {mod.tier}
            </button>
          ))}
          {guide.quickReference && guide.quickReference.length > 0 && (
            <button
              type="button"
              className="resources-jump-btn"
              onClick={() => jumpTo('section-quick-ref')}
              style={styles.jumpBtn}
            >
              Quick reference
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={toggleAll}
          style={styles.toggleAllBtn}
          className="text-link-hover"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      {/* Full-Width Modules with Balanced 2-Column Desktop Content */}
      <section style={styles.modulesStack}>
        {guide.modules.map((mod, idx) => {
          const isOpen = !!expandedModules[mod.id];
          const tierStyle = TIER_STYLES[mod.tier] || TIER_STYLES.Foundation;
          const isOddConceptCount = mod.keyConcepts.length % 2 === 1;

          return (
            <article
              key={mod.id}
              id={`section-${mod.id}`}
              className="mm-card-slant"
              style={styles.moduleCard}
            >
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                aria-expanded={isOpen}
                style={styles.moduleHeaderBtn}
              >
                <div style={styles.moduleHeaderLeft}>
                  <div style={styles.moduleMetaRow}>
                    <span style={styles.moduleStep}>Part {idx + 1}</span>
                    <span style={{ ...styles.tierPill, ...tierStyle }}>
                      {mod.tier}
                    </span>
                  </div>
                  <h2 style={styles.moduleTitle}>
                    <InlineText text={mod.title} />
                  </h2>
                </div>
                <span style={styles.chevronWrap} aria-hidden="true">
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isOpen && (
                <div style={styles.moduleBody}>
                  <p style={styles.moduleSummary}>
                    <InlineText text={mod.summary} />
                  </p>

                  {/* Key concepts in a balanced 2-column grid (no blank slots) */}
                  <div style={styles.sectionGroup}>
                    <h3 style={styles.colHeading}>Key concepts</h3>
                    <div className="resources-concepts-grid">
                      {mod.keyConcepts.map((concept, cIdx) => {
                        const spanFull =
                          isOddConceptCount && cIdx === mod.keyConcepts.length - 1;
                        return (
                          <div
                            key={cIdx}
                            className={`mm-card-slant-sm ${spanFull ? 'resources-span-full' : ''}`.trim()}
                            style={styles.conceptCard}
                          >
                            <div style={styles.conceptTerm}>
                              <InlineText text={concept.term} />
                            </div>
                            <p style={styles.conceptDesc}>
                              <InlineText text={concept.description} />
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Code examples side-by-side with equal card height */}
                  {mod.codeExamples && mod.codeExamples.length > 0 && (
                    <div style={styles.sectionGroup}>
                      <h3 style={styles.colHeading}>Examples</h3>
                      <div className="resources-examples-grid">
                        {mod.codeExamples.map((example, eIdx) => (
                          <CodeExampleCard key={eIdx} example={example} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Remember tips in a compact 2-column strip */}
                  {mod.bestPractices && mod.bestPractices.length > 0 && (
                    <div style={styles.practicesBox}>
                      <h3 style={styles.practicesTitle}>Remember</h3>
                      <ul className="resources-tips-grid">
                        {mod.bestPractices.map((tip, tIdx) => (
                          <li key={tIdx} style={styles.practiceItem}>
                            <CheckCircle2
                              size={14}
                              color="var(--mm-accent)"
                              style={{ flexShrink: 0, marginTop: '3px' }}
                            />
                            <span>
                              <InlineText text={tip} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Quick Reference Table */}
      {guide.quickReference && guide.quickReference.length > 0 && (
        <section id="section-quick-ref" style={styles.refCard}>
          <h2 style={styles.refHeading}>{subject.name} quick reference</h2>
          <div style={styles.tableScroll}>
            <table style={styles.refTable}>
              <thead>
                <tr>
                  <th style={styles.th}>Topic</th>
                  <th style={styles.th}>Syntax</th>
                  <th style={styles.th}>What it does</th>
                </tr>
              </thead>
              <tbody>
                {guide.quickReference.map((row, rIdx) => (
                  <tr key={rIdx} style={rIdx % 2 === 1 ? styles.trAlt : undefined}>
                    <td style={styles.tdItem}>
                      <InlineText text={row.item} />
                    </td>
                    <td style={styles.tdSyntax}>
                      <code>{row.syntax}</code>
                    </td>
                    <td style={styles.tdDesc}>
                      <InlineText text={row.description} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section style={styles.bottomCta}>
        <div>
          <h3 style={styles.bottomTitle}>Ready for the {subject.name} test?</h3>
          <p style={styles.bottomSub}>30 questions, 30 minutes. Pass mark: {subject.passThresholdPercent}%.</p>
        </div>
        <Link to={subject.assessmentPath}>
          <Button variant="primary" size="md">
            <span>Start test</span>
            <ArrowRight size={16} />
          </Button>
        </Link>
      </section>
    </div>
  );
};

const Resources = () => {
  const { subjectId } = useParams();

  if (subjectId && (!getSubjectById(subjectId) || !getStudyGuide(subjectId))) {
    return <Navigate to="/resources/html" replace />;
  }

  const activeSubjectId = subjectId ? subjectId.trim().toLowerCase() : 'html';
  const subject = getSubjectById(activeSubjectId);
  const guide = getStudyGuide(activeSubjectId);

  if (!subject || !guide) {
    return <Navigate to="/resources/html" replace />;
  }

  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Horizontal Subject Tab Bar directly below Navbar */}
      <div className="resources-subnav">
        <div className="resources-container">
          <div
            className="resources-tabs-scroll"
            role="tablist"
            aria-label="Choose a subject"
          >
            {subjects.map((item) => {
              const isActive = item.id === activeSubjectId;
              return (
                <Link
                  key={item.id}
                  to={item.resourcePath}
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`resource-tab-${item.id}`}
                  className="nav-item-link"
                  style={{
                    ...styles.tabPill,
                    ...(isActive ? styles.tabPillActive : {}),
                  }}
                >
                  <SubjectIcon subjectId={item.id} size={17} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="resources-container" style={styles.container}>
        <nav aria-label="Breadcrumb" style={styles.breadcrumb}>
          <Link to="/" style={styles.breadLink} className="text-link-hover">
            Home
          </Link>
          <span>/</span>
          <Link to="/resources" style={styles.breadLink} className="text-link-hover">
            Free Resources
          </Link>
          <span>/</span>
          <span>{subject.name}</span>
        </nav>

        <ResourceView key={activeSubjectId} subject={subject} guide={guide} />
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
  },
  tabPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.38rem 0.72rem',
    borderRadius: '0',
    fontSize: '0.84rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
  },
  tabPillActive: {
    background: 'var(--mm-gold-soft)',
    borderColor: 'var(--border-gold)',
    color: 'var(--mm-gold-bright)',
    fontWeight: '600',
  },
  container: {
    paddingTop: '1.5rem',
    paddingBottom: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.45rem',
    fontSize: '0.84rem',
    color: 'var(--ink-muted)',
  },
  breadLink: {
    color: 'var(--ink-secondary)',
    fontWeight: '500',
  },
  contentColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.4rem',
    minWidth: 0,
  },
  banner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1.25rem',
    paddingBottom: '1.15rem',
    borderBottom: '1px solid var(--border-light)',
  },
  bannerLeft: {
    flex: '1 1 380px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    minWidth: 0,
  },
  metaLine: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--mm-accent)',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.18,
  },
  subtitle: {
    fontSize: '0.98rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  overviewBox: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: '1.2rem 1.35rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
    boxShadow: 'var(--shadow-sm)',
  },
  factsBox: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: '1.2rem 1.35rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '0.55rem',
    boxShadow: 'var(--shadow-sm)',
  },
  boxLabel: {
    fontSize: '0.74rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--ink-muted)',
  },
  overviewText: {
    fontSize: '0.96rem',
    color: 'var(--ink-primary)',
    lineHeight: 1.65,
  },
  factRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.9rem',
    paddingTop: '0.35rem',
    borderTop: '1px solid var(--border-light)',
  },
  factKey: {
    color: 'var(--ink-muted)',
  },
  factVal: {
    fontFamily: 'var(--font-mono)',
    fontWeight: '600',
    color: 'var(--ink-primary)',
  },
  jumpBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  jumpLinks: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  jumpBtn: {
    fontSize: '0.82rem',
    fontWeight: '500',
    color: 'var(--ink-secondary)',
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)',
    padding: '0.32rem 0.7rem',
    transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
  },
  toggleAllBtn: {
    fontSize: '0.84rem',
    fontWeight: '600',
    color: 'var(--mm-accent)',
  },
  modulesStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  moduleCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    scrollMarginTop: '132px',
  },
  moduleHeaderBtn: {
    width: '100%',
    padding: '1.05rem 1.4rem',
    background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border-light)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.85rem',
    textAlign: 'left',
  },
  moduleHeaderLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.28rem',
    minWidth: 0,
  },
  moduleMetaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  moduleStep: {
    fontSize: '0.76rem',
    fontWeight: '600',
    color: 'var(--ink-muted)',
    fontFamily: 'var(--font-mono)',
  },
  tierPill: {
    fontSize: '0.72rem',
    fontWeight: '600',
    padding: '0.1rem 0.5rem',
    borderRadius: '0',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
  },
  moduleTitle: {
    fontSize: '1.14rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    letterSpacing: '-0.01em',
  },
  chevronWrap: {
    color: 'var(--ink-muted)',
    flexShrink: 0,
  },
  moduleBody: {
    padding: '1.1rem 1.3rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.1rem',
    minWidth: 0,
  },
  moduleSummary: {
    fontSize: '0.93rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  sectionGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.55rem',
    minWidth: 0,
  },
  colHeading: {
    fontSize: '0.72rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    color: 'var(--mm-gold-bright)',
  },
  conceptCard: {
    background: 'var(--bg-subtle)',
    border: '1px solid var(--border-light)',
    borderRadius: 'var(--radius-sm)',
    padding: '0.82rem 0.98rem',
  },
  conceptTerm: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    marginBottom: '0.2rem',
  },
  conceptDesc: {
    fontSize: '0.88rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.52,
  },
  exampleWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    minWidth: 0,
    height: '100%',
  },
  codeCardStretch: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  codePreStretch: {
    flex: 1,
    padding: '0.78rem 0.95rem',
  },
  codeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.46rem 0.85rem',
    background: '#0d1b26',
    borderBottom: '1px solid rgba(180, 212, 205, 0.14)',
  },
  codeTitle: {
    fontSize: '0.78rem',
    fontWeight: '600',
    color: '#e6eef0',
    minWidth: 0,
  },
  copyBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3rem',
    padding: '0.2rem 0.56rem',
    borderRadius: '4px',
    fontSize: '0.72rem',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
    background: 'rgba(212, 178, 95, 0.1)',
    border: '1px solid rgba(212, 178, 95, 0.28)',
    flexShrink: 0,
  },
  exampleNote: {
    fontSize: '0.83rem',
    color: 'var(--ink-muted)',
    lineHeight: 1.48,
    paddingLeft: '0.1rem',
  },
  practicesBox: {
    background: 'rgba(69, 179, 164, 0.08)',
    border: '1px solid rgba(69, 179, 164, 0.26)',
    borderRadius: 'var(--radius-sm)',
    padding: '0.88rem 1.05rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
  },
  practicesTitle: {
    fontSize: '0.72rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    color: 'var(--mm-accent)',
  },
  practiceItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.45rem',
    fontSize: '0.87rem',
    color: 'var(--ink-primary)',
    lineHeight: 1.48,
  },
  refCard: {
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)',
    scrollMarginTop: '132px',
  },
  refHeading: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    padding: '1rem 1.4rem',
    borderBottom: '1px solid var(--border-light)',
  },
  tableScroll: {
    width: '100%',
    overflowX: 'auto',
  },
  refTable: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.9rem',
    minWidth: '560px',
  },
  th: {
    textAlign: 'left',
    padding: '0.75rem 1.2rem',
    fontSize: '0.76rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--mm-gold-bright)',
    borderBottom: '1px solid var(--border-strong)',
    background: 'var(--bg-subtle)',
  },
  trAlt: {
    background: 'rgba(255, 255, 255, 0.02)',
  },
  tdItem: {
    padding: '0.78rem 1.2rem',
    fontWeight: '600',
    color: 'var(--ink-primary)',
    borderBottom: '1px solid var(--border-light)',
    verticalAlign: 'top',
    width: '22%',
  },
  tdSyntax: {
    padding: '0.78rem 1.2rem',
    borderBottom: '1px solid var(--border-light)',
    verticalAlign: 'top',
    width: '34%',
    wordBreak: 'break-word',
  },
  tdDesc: {
    padding: '0.78rem 1.2rem',
    color: 'var(--ink-secondary)',
    borderBottom: '1px solid var(--border-light)',
    verticalAlign: 'top',
    lineHeight: 1.55,
  },
  bottomCta: {
    background: 'linear-gradient(100deg, rgba(14, 30, 43, 0.95) 0%, rgba(13, 42, 30, 0.9) 100%)',
    border: '1px solid var(--border-gold)',
    borderRadius: 'var(--radius-md)',
    padding: '1.35rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  bottomTitle: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    marginBottom: '0.18rem',
  },
  bottomSub: {
    fontSize: '0.9rem',
    color: 'var(--ink-secondary)',
  },
};

export default Resources;
