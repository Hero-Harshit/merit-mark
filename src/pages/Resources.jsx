import React, { useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  BookOpen,
  PlayCircle,
  Zap,
  ExternalLink,
  Play,
} from 'lucide-react';
import Button from '../components/Button';
import InlineText from '../components/InlineText';
import SubjectIcon from '../components/SubjectIcon';
import { subjects, getSubjectById } from '../data/subjects';
import { getStudyGuide } from '../data/studyGuides';
import { getBooksForSubject } from '../data/resources/books';
import { getVideosForSubject } from '../data/resources/videos';

const VALID_TABS = new Set(['quickies', 'books', 'videos']);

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

const LEVEL_STYLES = {
  Beginner: {
    background: 'rgba(82, 184, 114, 0.14)',
    color: '#7ee2a3',
    borderColor: 'rgba(82, 184, 114, 0.34)',
  },
  Intermediate: {
    background: 'rgba(69, 179, 164, 0.14)',
    color: '#7fe3d5',
    borderColor: 'rgba(69, 179, 164, 0.34)',
  },
  Advanced: {
    background: 'rgba(207, 176, 92, 0.14)',
    color: '#ecd084',
    borderColor: 'rgba(207, 176, 92, 0.34)',
  },
};

const getHostname = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

const SubjectBar = ({ activeSubjectId, tabSuffix }) => (
  <div className="resources-subject-strip">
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
            to={`${item.resourcePath}${tabSuffix}`}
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
);

const QuickiesSection = ({ subject, guide, booksCount, videosCount, onSwitchTab, subjectBar }) => {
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
    <div style={styles.sectionStack}>
      {subjectBar}
      {/* Balanced 2-Column Overview & Quick Facts */}
      <section className="resources-overview-grid">
        <div style={styles.overviewBox}>
          <div style={styles.boxLabel}>What you will learn</div>
          <p style={styles.overviewText}>
            <InlineText text={guide.overview} />
          </p>
        </div>

        <div style={styles.factsBox}>
          <div style={styles.boxLabel}>At a glance</div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Questions</span>
            <span style={styles.factVal}>{subject.questionCount}</span>
          </div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Duration</span>
            <span style={styles.factVal}>{subject.durationMinutes} min</span>
          </div>
          <div style={styles.factRow}>
            <span style={styles.factKey}>Tiers</span>
            <span style={styles.factVal}>{guide.modules.length} levels</span>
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
                  <th style={styles.th}>Key idea</th>
                </tr>
              </thead>
              <tbody>
                {guide.quickReference.map((row, rIdx) => (
                  <tr key={rIdx} style={rIdx % 2 === 1 ? styles.trAlt : undefined}>
                    <td style={styles.tdItem}>
                      <InlineText text={row.item} />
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

      {/* Keep Learning Links to Books & Videos */}
      <section className="resources-keep-learning">
        <button
          type="button"
          className="resources-next-card"
          onClick={() => onSwitchTab('books')}
        >
          <div style={styles.nextCardIcon}>
            <BookOpen size={18} />
          </div>
          <div style={styles.nextCardText}>
            <strong style={styles.nextCardTitle}>Books ({booksCount})</strong>
            <span style={styles.nextCardSub}>Hand-picked guides and open online books for {subject.name}.</span>
          </div>
          <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
        </button>

        <button
          type="button"
          className="resources-next-card"
          onClick={() => onSwitchTab('videos')}
        >
          <div style={styles.nextCardIcon}>
            <PlayCircle size={18} />
          </div>
          <div style={styles.nextCardText}>
            <strong style={styles.nextCardTitle}>Videos &amp; Tutorials ({videosCount})</strong>
            <span style={styles.nextCardSub}>Full courses and crash courses from trusted creators.</span>
          </div>
          <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
        </button>
      </section>
    </div>
  );
};

const BooksSection = ({ subject, books, onSwitchTab, subjectBar }) => (
  <div style={styles.sectionStack} data-testid={`resources-books-${subject.id}`}>
    {subjectBar}
    <div style={styles.sectionIntro}>
      <h2 style={styles.sectionHeading}>Books for {subject.name}</h2>
      <p style={styles.sectionLead}>
        Hand-picked authentic books, open online handbooks, and classic references.
      </p>
    </div>

    <div className="resources-books-grid">
      {books.map((book) => {
        const levelStyle = LEVEL_STYLES[book.level] || LEVEL_STYLES.Beginner;
        const isFree = /free|official|interactive/i.test(book.access);
        return (
          <article
            key={book.id}
            className="resources-book-card"
            data-testid={`book-card-${book.id}`}
          >
            <span
              className="resources-book-spine"
              style={{ background: book.spineColor }}
              aria-hidden="true"
            />
            <div style={styles.bookBody}>
              <div style={styles.cardBadgeRow}>
                <span
                  style={{
                    ...styles.accessBadge,
                    ...(isFree ? styles.accessBadgeFree : styles.accessBadgeClassic),
                  }}
                >
                  {book.access}
                </span>
                <span style={{ ...styles.tierPill, ...levelStyle }}>{book.level}</span>
              </div>

              <div style={styles.bookMetaBlock}>
                <h3 style={styles.bookTitle}>{book.title}</h3>
                <p style={styles.bookAuthor}>
                  {book.author} · <span style={styles.bookEdition}>{book.edition}</span>
                </p>
              </div>

              <p style={styles.bookSummary}>{book.summary}</p>

              <div style={styles.bookFooter}>
                <span style={styles.bookHost}>{getHostname(book.url)}</span>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resources-ext-link"
                >
                  <span>{book.ctaLabel}</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>

    <section className="resources-keep-learning">
      <button
        type="button"
        className="resources-next-card"
        onClick={() => onSwitchTab('quickies')}
      >
        <div style={styles.nextCardIcon}>
          <Zap size={18} />
        </div>
        <div style={styles.nextCardText}>
          <strong style={styles.nextCardTitle}>Back to Quickies</strong>
          <span style={styles.nextCardSub}>Short theory summaries and quick revision notes.</span>
        </div>
        <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
      </button>

      <button
        type="button"
        className="resources-next-card"
        onClick={() => onSwitchTab('videos')}
      >
        <div style={styles.nextCardIcon}>
          <PlayCircle size={18} />
        </div>
        <div style={styles.nextCardText}>
          <strong style={styles.nextCardTitle}>Videos &amp; Tutorials</strong>
          <span style={styles.nextCardSub}>Watch walkthroughs and crash courses on {subject.name}.</span>
        </div>
        <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
      </button>
    </section>
  </div>
);

const VideoCard = ({ video }) => {
  const [thumbFailed, setThumbFailed] = useState(false);
  const levelStyle = LEVEL_STYLES[video.level] || LEVEL_STYLES.Beginner;
  const thumbUrl = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="resources-video-card"
      data-testid={`video-card-${video.id}`}
    >
      <div className="resources-video-thumb">
        {!thumbFailed ? (
          <img
            src={thumbUrl}
            alt={`${video.title} by ${video.creator}`}
            decoding="async"
            onError={() => setThumbFailed(true)}
            style={styles.videoImg}
          />
        ) : (
          <div style={styles.videoFallback}>
            <PlayCircle size={36} color="var(--mm-gold-bright)" />
            <span style={styles.videoFallbackLabel}>{video.creator}</span>
          </div>
        )}
        <span className="resources-video-scrim" aria-hidden="true" />
        <span className="resources-video-play" aria-hidden="true">
          <Play size={14} fill="currentColor" style={{ marginLeft: '2px' }} />
        </span>
        <span style={styles.durationBadge}>{video.duration}</span>
      </div>

      <div style={styles.videoBody}>
        <div style={styles.cardBadgeRow}>
          <span style={styles.creatorLabel}>{video.creator}</span>
          <span style={styles.formatPill}>{video.format}</span>
          <span style={{ ...styles.tierPill, ...levelStyle }}>{video.level}</span>
        </div>

        <h3 style={styles.videoTitle}>{video.title}</h3>
        <p style={styles.videoSummary}>{video.summary}</p>

        <div style={styles.videoFooter}>
          <span className="resources-video-cta">
            <span>Watch on YouTube</span>
            <ExternalLink size={13} />
          </span>
        </div>
      </div>
    </a>
  );
};

const VideosSection = ({ subject, videos, onSwitchTab, subjectBar }) => (
  <div style={styles.sectionStack} data-testid={`resources-videos-${subject.id}`}>
    {subjectBar}
    <div style={styles.sectionIntro}>
      <h2 style={styles.sectionHeading}>Videos &amp; Tutorials for {subject.name}</h2>
      <p style={styles.sectionLead}>
        Full courses, crash courses, and concise explainers from different creators.
      </p>
    </div>

    <div className="resources-videos-grid">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>

    <section className="resources-keep-learning">
      <button
        type="button"
        className="resources-next-card"
        onClick={() => onSwitchTab('quickies')}
      >
        <div style={styles.nextCardIcon}>
          <Zap size={18} />
        </div>
        <div style={styles.nextCardText}>
          <strong style={styles.nextCardTitle}>Back to Quickies</strong>
          <span style={styles.nextCardSub}>Review short theory summaries before your test.</span>
        </div>
        <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
      </button>

      <button
        type="button"
        className="resources-next-card"
        onClick={() => onSwitchTab('books')}
      >
        <div style={styles.nextCardIcon}>
          <BookOpen size={18} />
        </div>
        <div style={styles.nextCardText}>
          <strong style={styles.nextCardTitle}>Books</strong>
          <span style={styles.nextCardSub}>Explore authentic books and handbooks for {subject.name}.</span>
        </div>
        <ArrowRight size={16} color="var(--mm-gold-bright)" style={{ flexShrink: 0 }} />
      </button>
    </section>
  </div>
);

const Resources = () => {
  const { subjectId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawTab = (searchParams.get('tab') || 'quickies').toLowerCase();
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'quickies';

  if (subjectId && (!getSubjectById(subjectId) || !getStudyGuide(subjectId))) {
    return <Navigate to="/resources/html" replace />;
  }

  const activeSubjectId = subjectId ? subjectId.trim().toLowerCase() : 'html';
  const subject = getSubjectById(activeSubjectId);
  const guide = getStudyGuide(activeSubjectId);
  const books = getBooksForSubject(activeSubjectId);
  const videos = getVideosForSubject(activeSubjectId);

  if (!subject || !guide) {
    return <Navigate to="/resources/html" replace />;
  }

  const tabSuffix = activeTab !== 'quickies' ? `?tab=${activeTab}` : '';

  const handleSwitchTab = (nextTab) => {
    if (nextTab === 'quickies') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab: nextTab }, { replace: true });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sectionTabs = [
    {
      id: 'quickies',
      label: 'Quickies',
      count: `${guide.modules.length} parts`,
      icon: Zap,
    },
    {
      id: 'books',
      label: 'Books',
      count: `${books.length}`,
      icon: BookOpen,
    },
    {
      id: 'videos',
      label: 'Videos & Tutorials',
      count: `${videos.length}`,
      icon: PlayCircle,
    },
  ];

  const activeSectionMeta = sectionTabs.find((t) => t.id === activeTab) || sectionTabs[0];

  const subjectBar = (
    <SubjectBar activeSubjectId={activeSubjectId} tabSuffix={tabSuffix} />
  );

  const sectionHeaderMap = {
    quickies: {
      meta: `Free Resources · Quickies · ${guide.estimatedReadMinutes} min read`,
      title: guide.title,
      subtitle: 'Short theory summaries and revision notes for developers.',
    },
    books: {
      meta: `Free Resources · Books · ${subject.name}`,
      title: `${subject.name} Books`,
      subtitle: 'Curated authentic books, open handbooks, and classic references.',
    },
    videos: {
      meta: `Free Resources · Videos & Tutorials · ${subject.name}`,
      title: `${subject.name} Videos & Tutorials`,
      subtitle: 'Selected full courses, crash courses, and explainers from different creators.',
    },
  };
  const headerCopy = sectionHeaderMap[activeTab] || sectionHeaderMap.quickies;

  return (
    <div className="animate-fade-in" style={styles.page}>
      {/* Sticky Top Section Bar: Quickies | Books | Videos & Tutorials */}
      <div className="resources-subnav">
        <div className="resources-container">
          <div
            className="resources-section-tabs resources-section-tabs-bar"
            role="tablist"
            aria-label="Resource type"
          >
            {sectionTabs.map(({ id, label, count, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`section-tab-${id}`}
                  className={`resources-section-tab ${isActive ? 'active' : ''}`}
                  onClick={() => handleSwitchTab(id)}
                >
                  <Icon size={16} style={{ flexShrink: 0 }} />
                  <span>{label}</span>
                  <span className="resources-section-count">{count}</span>
                </button>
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
          <span>{activeSectionMeta.label}</span>
          <span>/</span>
          <span>{subject.name}</span>
        </nav>

        <div data-testid={`resource-content-${subject.id}`} style={styles.contentColumn}>
          {/* Section Header */}
          <section style={styles.banner}>
            <div style={styles.bannerLeft}>
              <div style={styles.metaLine}>{headerCopy.meta}</div>
              <h1 style={styles.title}>{headerCopy.title}</h1>
              <p style={styles.subtitle}>{headerCopy.subtitle}</p>
            </div>

            <Link to={subject.assessmentPath} style={{ flexShrink: 0 }}>
              <Button variant="primary" size="md">
                <span>Take {subject.name} test</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
          </section>

          {activeTab === 'quickies' && (
            <QuickiesSection
              key={`quickies-${activeSubjectId}`}
              subject={subject}
              guide={guide}
              booksCount={books.length}
              videosCount={videos.length}
              onSwitchTab={handleSwitchTab}
              subjectBar={subjectBar}
            />
          )}

          {activeTab === 'books' && (
            <BooksSection
              key={`books-${activeSubjectId}`}
              subject={subject}
              books={books}
              onSwitchTab={handleSwitchTab}
              subjectBar={subjectBar}
            />
          )}

          {activeTab === 'videos' && (
            <VideosSection
              key={`videos-${activeSubjectId}`}
              subject={subject}
              videos={videos}
              onSwitchTab={handleSwitchTab}
              subjectBar={subjectBar}
            />
          )}

          {/* Bottom Test CTA */}
          <section style={styles.bottomCta}>
            <div>
              <h3 style={styles.bottomTitle}>Test your {subject.name} skills</h3>
              <p style={styles.bottomSub}>
                30 structured questions across three difficulty tiers.
              </p>
            </div>
            <Link to={subject.assessmentPath}>
              <Button variant="primary" size="md">
                <span>Start test</span>
                <ArrowRight size={16} />
              </Button>
            </Link>
          </section>
        </div>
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
  sectionStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.35rem',
    minWidth: 0,
  },
  banner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1.25rem',
  },
  bannerLeft: {
    flex: '1 1 380px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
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
    fontSize: '0.96rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.55,
  },
  sectionIntro: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  sectionHeading: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  sectionLead: {
    fontSize: '0.92rem',
    color: 'var(--ink-secondary)',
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
    padding: '0.12rem 0.52rem',
    borderRadius: '0',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: 'transparent',
    whiteSpace: 'nowrap',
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
    minWidth: '360px',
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
    width: '28%',
  },
  tdDesc: {
    padding: '0.78rem 1.2rem',
    color: 'var(--ink-secondary)',
    borderBottom: '1px solid var(--border-light)',
    verticalAlign: 'top',
    lineHeight: 1.55,
  },
  cardBadgeRow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  accessBadge: {
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.12rem 0.52rem',
    borderWidth: '1px',
    borderStyle: 'solid',
    whiteSpace: 'nowrap',
  },
  accessBadgeFree: {
    background: 'rgba(207, 176, 92, 0.14)',
    color: 'var(--mm-gold-bright)',
    borderColor: 'rgba(207, 176, 92, 0.38)',
  },
  accessBadgeClassic: {
    background: 'rgba(188, 212, 198, 0.09)',
    color: 'var(--ink-primary)',
    borderColor: 'rgba(188, 212, 198, 0.25)',
  },
  bookBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    padding: '1.35rem 1.4rem 1.25rem 1.55rem',
    flex: 1,
    minWidth: 0,
  },
  bookMetaBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.22rem',
  },
  bookTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.22rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.25,
  },
  bookAuthor: {
    fontSize: '0.86rem',
    color: 'var(--mm-gold-bright)',
    fontWeight: '500',
  },
  bookEdition: {
    color: 'var(--ink-muted)',
    fontWeight: '400',
  },
  bookSummary: {
    fontSize: '0.9rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.58,
    flex: 1,
  },
  bookFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    paddingTop: '0.8rem',
    borderTop: '1px solid var(--border-light)',
    flexWrap: 'wrap',
  },
  bookHost: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.76rem',
    color: 'var(--ink-muted)',
    wordBreak: 'break-word',
  },
  videoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  videoFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    background: 'linear-gradient(135deg, #06170f 0%, #0e2e21 100%)',
  },
  videoFallbackLabel: {
    fontSize: '0.82rem',
    fontWeight: '600',
    color: 'var(--ink-secondary)',
  },
  durationBadge: {
    position: 'absolute',
    right: '0.6rem',
    bottom: '0.6rem',
    zIndex: 3,
    fontFamily: 'var(--font-mono)',
    fontSize: '0.74rem',
    fontWeight: '700',
    color: '#f2efe6',
    background: 'rgba(3, 12, 8, 0.92)',
    border: '1px solid rgba(207, 176, 92, 0.38)',
    padding: '0.16rem 0.45rem',
  },
  videoBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.55rem',
    padding: '0.95rem 1.05rem 1.05rem',
    flex: 1,
    minWidth: 0,
  },
  creatorLabel: {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: 'var(--mm-gold-bright)',
  },
  formatPill: {
    fontSize: '0.7rem',
    fontWeight: '600',
    color: 'var(--ink-secondary)',
    background: 'rgba(188, 212, 198, 0.08)',
    border: '1px solid var(--border-light)',
    padding: '0.12rem 0.45rem',
    whiteSpace: 'nowrap',
  },
  videoTitle: {
    fontSize: '0.98rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.32,
  },
  videoSummary: {
    fontSize: '0.84rem',
    color: 'var(--ink-secondary)',
    lineHeight: 1.5,
    flex: 1,
  },
  videoFooter: {
    paddingTop: '0.72rem',
    borderTop: '1px solid var(--border-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nextCardIcon: {
    width: '38px',
    height: '38px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--mm-gold-soft)',
    border: '1px solid var(--border-gold)',
    color: 'var(--mm-gold-bright)',
    flexShrink: 0,
  },
  nextCardText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.16rem',
    flex: 1,
    minWidth: 0,
    textAlign: 'left',
  },
  nextCardTitle: {
    fontSize: '0.94rem',
    fontWeight: '700',
    color: 'var(--ink-primary)',
  },
  nextCardSub: {
    fontSize: '0.82rem',
    color: 'var(--ink-muted)',
    lineHeight: 1.4,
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
