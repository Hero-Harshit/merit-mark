import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  PlayCircle,
  Zap,
  Compass,
  Layers,
  Code2,
  Server,
  Check,
  RotateCcw,
  GitBranch,
} from 'lucide-react';
import SubjectIcon from '../components/SubjectIcon';
import { ROADMAPS, getRoadmapById, getRoadmapBookCount } from '../data/roadmaps';

const PROGRESS_STORAGE_KEY = 'pages4dev_roadmap_progress';

const TRACK_ICONS = {
  frontend: Code2,
  backend: Server,
  cs: Layers,
};

const readProgress = () => {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

const writeProgress = (ids) => {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / privacy errors
  }
};

const StepActions = ({ item }) => (
  <div className="rm-actions">
    {item.book && (
      <a
        href={item.book.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rm-action-link"
        title={`Read ${item.book.title} (${item.book.pages} pages PDF)`}
      >
        <BookOpen size={14} />
        <span>Book PDF</span>
      </a>
    )}
    {item.videosPath && (
      <Link to={item.videosPath} className="rm-action-link">
        <PlayCircle size={14} />
        <span>Videos</span>
      </Link>
    )}
    {item.resourcesPath && item.testPath && (
      <Link to={item.resourcesPath} className="rm-action-link">
        <Zap size={14} />
        <span>Quickies</span>
      </Link>
    )}
    {item.testPath ? (
      <Link to={item.testPath} className="rm-action-primary">
        <span>Take Exam</span>
        <ArrowRight size={13} />
      </Link>
    ) : (
      <Link to="/resources?tab=books" className="rm-action-primary">
        <span>Book Library</span>
        <ArrowRight size={13} />
      </Link>
    )}
  </div>
);

const Roadmaps = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [completedIds, setCompletedIds] = useState(readProgress);

  const rawTrack = (searchParams.get('track') || 'frontend').toLowerCase();
  const activeRoadmap = getRoadmapById(rawTrack) || ROADMAPS[0];
  const completedSet = new Set(completedIds);

  const handleSelectTrack = (trackId) => {
    if (trackId === 'frontend') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ track: trackId }, { replace: true });
    }
  };

  const toggleStep = (stepId) => {
    setCompletedIds((prev) => {
      const next = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];
      writeProgress(next);
      return next;
    });
  };

  const resetActiveTrack = () => {
    const activeIds = new Set(activeRoadmap.steps.map((s) => s.id));
    setCompletedIds((prev) => {
      const next = prev.filter((id) => !activeIds.has(id));
      writeProgress(next);
      return next;
    });
  };

  const scrollToStep = (stepId) => {
    const el = document.getElementById(`rm-step-${stepId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const trackDoneCount = activeRoadmap.steps.filter((s) => completedSet.has(s.id)).length;
  const trackTotal = activeRoadmap.steps.length;
  const trackPct = trackTotal > 0 ? Math.round((trackDoneCount / trackTotal) * 100) : 0;

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="portal-container" style={styles.container}>
        {/* Breadcrumb + Hero */}
        <header style={styles.heroBlock}>
          <nav aria-label="Breadcrumb" style={styles.breadcrumb}>
            <Link to="/" style={styles.breadLink} className="text-link-hover">
              Home
            </Link>
            <span>/</span>
            <span>Roadmaps</span>
          </nav>

          <div style={styles.heroCopy}>
            <div style={styles.heroKicker}>
              <Compass size={14} />
              <span>Structured Developer Paths</span>
            </div>
            <h1 style={styles.heroTitle}>Learning Roadmaps</h1>
            <p style={styles.heroSubtitle}>
              Step-by-step paths connecting Pages4Dev books, curated video courses, Quickies, and assessments. Track your progress as you go.
            </p>
          </div>
        </header>

        {/* 3 Modern Track Selector Cards */}
        <section
          className="rm-track-grid"
          role="tablist"
          aria-label="Choose a learning roadmap"
        >
          {ROADMAPS.map((track) => {
            const isActive = track.id === activeRoadmap.id;
            const Icon = TRACK_ICONS[track.id] || Compass;
            const done = track.steps.filter((s) => completedSet.has(s.id)).length;
            const pct = Math.round((done / track.steps.length) * 100);
            const bookCount = getRoadmapBookCount(track);

            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`roadmap-tab-${track.id}`}
                className={`rm-track-card ${isActive ? 'active' : ''}`}
                style={{ '--rm-accent': track.accent }}
                onClick={() => handleSelectTrack(track.id)}
              >
                <div className="rm-track-top">
                  <span className="rm-track-icon">
                    <Icon size={18} />
                  </span>
                  <span className="rm-track-meta">
                    {track.steps.length} steps · {bookCount} PDFs
                  </span>
                </div>

                <div className="rm-track-body">
                  <h2 className="rm-track-title">{track.title}</h2>
                  <p className="rm-track-path">{track.flowLabels.join(' → ')}</p>
                </div>

                <div className="rm-track-progress">
                  <div className="rm-mini-bar">
                    <span
                      className="rm-mini-bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="rm-mini-pct">
                    {done}/{track.steps.length}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        {/* Blueprint Canvas containing Active Roadmap */}
        <section
          className="rm-canvas"
          style={{ '--rm-accent': activeRoadmap.accent }}
          data-testid={`roadmap-content-${activeRoadmap.id}`}
        >
          {/* Canvas Header: Active Track Info + Progress Meter */}
          <div className="rm-canvas-head">
            <div style={styles.canvasTitleGroup}>
              <span className="rm-canvas-eyebrow">Active Track</span>
              <h2 style={styles.canvasTitle}>{activeRoadmap.title}</h2>
              <p style={styles.canvasSub}>{activeRoadmap.summary}</p>
            </div>

            <div className="rm-progress-box">
              <div className="rm-progress-row">
                <span className="rm-progress-label">Your progress</span>
                <span className="rm-progress-value">
                  {trackDoneCount} / {trackTotal} · {trackPct}%
                </span>
              </div>
              <div className="rm-progress-track">
                <div
                  className="rm-progress-fill"
                  style={{ width: `${trackPct}%` }}
                />
              </div>
              {trackDoneCount > 0 && (
                <button
                  type="button"
                  onClick={resetActiveTrack}
                  className="rm-reset-btn"
                >
                  <RotateCcw size={12} />
                  <span>Reset track</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive Connected Milestone Map */}
          <div className="rm-node-map" aria-label="Interactive roadmap overview">
            {activeRoadmap.steps.map((step, idx) => {
              const isDone = completedSet.has(step.id);
              const shortLabel = step.isChoice ? 'Language' : step.title;
              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    onClick={() => scrollToStep(step.id)}
                    className={`rm-map-node ${isDone ? 'done' : ''}`}
                  >
                    <span className="rm-map-badge">
                      {isDone ? <Check size={12} strokeWidth={3} /> : step.num}
                    </span>
                    <span className="rm-map-label">{shortLabel}</span>
                  </button>
                  {idx < activeRoadmap.steps.length - 1 && (
                    <span
                      className={`rm-map-connector ${isDone ? 'done' : ''}`}
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Step-by-Step Architectural Timeline */}
          <div className="rm-timeline">
            {activeRoadmap.steps.map((step, idx) => {
              const isDone = completedSet.has(step.id);
              const isLast = idx === activeRoadmap.steps.length - 1;

              return (
                <div
                  key={step.id}
                  id={`rm-step-${step.id}`}
                  className={`rm-step-row ${isDone ? 'done' : ''}`}
                >
                  {/* Spine Node */}
                  <div className="rm-rail">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      aria-label={isDone ? `Mark ${step.title} incomplete` : `Mark ${step.title} complete`}
                      className={`rm-node-btn ${isDone ? 'done' : ''}`}
                      title={isDone ? 'Completed (click to undo)' : 'Click to mark complete'}
                    >
                      {isDone ? <Check size={17} strokeWidth={2.8} /> : step.num}
                    </button>
                    {!isLast && (
                      <span className={`rm-rail-line ${isDone ? 'done' : ''}`} aria-hidden="true" />
                    )}
                  </div>

                  {/* Card Body */}
                  {step.isChoice ? (
                    <div className={`rm-card ${isDone ? 'done' : ''}`}>
                      <div className="rm-card-header">
                        <div style={styles.cardHeaderLeft}>
                          <div className="rm-phase-row">
                            <span className="rm-phase-pill">{step.phase}</span>
                            <span className="rm-branch-tag">
                              <GitBranch size={12} /> Choose 1 of 3
                            </span>
                          </div>
                          <h3 style={styles.stepTitle}>{step.title}</h3>
                          <p style={styles.stepDesc}>{step.summary}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleStep(step.id)}
                          data-testid={`roadmap-toggle-${step.id}`}
                          className={`rm-done-btn ${isDone ? 'done' : ''}`}
                        >
                          <Check size={14} strokeWidth={2.5} />
                          <span>{isDone ? 'Completed' : 'Mark done'}</span>
                        </button>
                      </div>

                      <div className="rm-branch-grid">
                        {step.choices.map((choice) => (
                          <article
                            key={choice.subjectId}
                            className="rm-branch-card"
                            data-testid={`roadmap-choice-${choice.subjectId}`}
                          >
                            <div className="rm-branch-top">
                              <div style={styles.branchIdentity}>
                                <div style={styles.titleRow}>
                                  <SubjectIcon subjectId={choice.subjectId} size={22} />
                                  <h4 style={styles.choiceTitle}>{choice.title}</h4>
                                </div>
                                <p style={styles.choiceDesc}>{choice.summary}</p>
                              </div>

                              {choice.book && (
                                <a
                                  href={choice.book.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rm-mini-cover"
                                  title={`Read ${choice.book.title}`}
                                >
                                  <img
                                    src={choice.book.coverUrl}
                                    alt={`${choice.book.title} cover`}
                                    loading="lazy"
                                  />
                                </a>
                              )}
                            </div>

                            {choice.topics && (
                              <div className="rm-topic-row">
                                {choice.topics.map((topic) => (
                                  <span key={topic} className="rm-topic-chip">
                                    {topic}
                                  </span>
                                ))}
                              </div>
                            )}

                            <StepActions item={choice} />
                          </article>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <article
                      className={`rm-card ${isDone ? 'done' : ''}`}
                      data-testid={`roadmap-step-${activeRoadmap.id}-${step.num}`}
                    >
                      <div className={step.book ? 'rm-step-split' : 'rm-step-single'}>
                        <div className="rm-step-main">
                          <div className="rm-card-header">
                            <div style={styles.cardHeaderLeft}>
                              <div className="rm-phase-row">
                                <span className="rm-phase-pill">{step.phase}</span>
                                <span style={styles.stepNumText}>Step {step.num}</span>
                              </div>
                              <div style={styles.titleRow}>
                                {step.subjectId ? (
                                  <SubjectIcon subjectId={step.subjectId} size={24} />
                                ) : (
                                  <Layers size={22} color="var(--mm-gold-bright)" />
                                )}
                                <h3 style={styles.stepTitle}>{step.title}</h3>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleStep(step.id)}
                              data-testid={`roadmap-toggle-${step.id}`}
                              className={`rm-done-btn ${isDone ? 'done' : ''}`}
                            >
                              <Check size={14} strokeWidth={2.5} />
                              <span>{isDone ? 'Completed' : 'Mark done'}</span>
                            </button>
                          </div>

                          <p style={styles.stepDesc}>{step.summary}</p>

                          {step.topics && (
                            <div className="rm-topic-row">
                              {step.topics.map((topic) => (
                                <span key={topic} className="rm-topic-chip">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          )}

                          <StepActions item={step} />
                        </div>

                        {step.book && (
                          <a
                            href={step.book.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rm-book-preview"
                            title={`Open ${step.book.title} PDF`}
                          >
                            <div className="rm-book-cover-wrap">
                              <img
                                src={step.book.coverUrl}
                                alt={`${step.book.title} cover`}
                                loading="lazy"
                              />
                            </div>
                            <div className="rm-book-preview-meta">
                              <span className="rm-book-eyebrow">Companion PDF</span>
                              <strong className="rm-book-preview-title">
                                {step.book.title}
                              </strong>
                              <span className="rm-book-pages">
                                {step.book.pages} pages · {step.book.fileSize}
                              </span>
                            </div>
                          </a>
                        )}
                      </div>
                    </article>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
  },
  container: {
    paddingTop: '1.75rem',
    paddingBottom: '4.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.75rem',
  },
  heroBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.9rem',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.45rem',
    fontSize: '0.84rem',
    color: 'var(--ink-muted)',
  },
  breadLink: {
    color: 'var(--ink-secondary)',
    fontWeight: '500',
  },
  heroCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
  },
  heroKicker: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.42rem',
    fontSize: '0.78rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--mm-accent)',
  },
  heroTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.95rem, 3.6vw, 2.75rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.1,
  },
  heroSubtitle: {
    fontSize: '0.98rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.6,
    maxWidth: '680px',
  },
  canvasTitleGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.28rem',
    flex: '1 1 360px',
    minWidth: 0,
  },
  canvasTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.15,
  },
  canvasSub: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.52,
    maxWidth: '600px',
  },
  cardHeaderLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    minWidth: 0,
    flex: 1,
  },
  stepNumText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.72rem',
    color: 'var(--ink-muted)',
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
  },
  stepTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.35rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.2,
  },
  stepDesc: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.56,
  },
  branchIdentity: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    flex: 1,
    minWidth: 0,
  },
  choiceTitle: {
    fontSize: '1.08rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  choiceDesc: {
    fontSize: '0.84rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.48,
  },
};

export default Roadmaps;
