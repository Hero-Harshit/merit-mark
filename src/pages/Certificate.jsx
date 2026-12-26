import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Printer, ChevronLeft, Download, CheckCircle2 } from 'lucide-react';
import { getCredential, getAssessmentResult } from '../utils/storage';
import { isPassing } from '../utils/grading';
import { getSubjectById } from '../data/subjects';
import { downloadCertificatePng } from '../utils/certificateGenerator';
import Button from '../components/Button';

const Certificate = () => {
  const navigate = useNavigate();
  const credential = getCredential();

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadInfo, setDownloadInfo] = useState(null);
  const [downloadError, setDownloadError] = useState('');

  const hasValidCounts =
    Boolean(credential) &&
    typeof credential.correctCount === 'number' &&
    Number.isInteger(credential.correctCount) &&
    typeof credential.totalQuestions === 'number' &&
    Number.isInteger(credential.totalQuestions) &&
    credential.totalQuestions > 0 &&
    credential.correctCount >= 0 &&
    credential.correctCount <= credential.totalQuestions;

  const hasValidSubject =
    Boolean(credential) &&
    (Boolean(credential.subjectId && getSubjectById(credential.subjectId)) ||
      (typeof credential.subjectName === 'string' &&
        credential.subjectName.trim().length > 0));

  const isValidCredential =
    Boolean(credential) &&
    typeof credential.studentName === 'string' &&
    credential.studentName.trim().length > 0 &&
    hasValidCounts &&
    hasValidSubject &&
    isPassing(credential.score, credential.correctCount, credential.totalQuestions);

  if (!isValidCredential) {
    return <Navigate to={getAssessmentResult() ? '/result' : '/'} replace />;
  }

  const scorePct = Math.round(
    (credential.correctCount / credential.totalQuestions) * 100
  );
  const scoreDisplay = `${credential.correctCount} / ${credential.totalQuestions} (${scorePct}%)`;

  const subjectName =
    typeof credential.subjectName === 'string' ? credential.subjectName : '';
  const paperTitle =
    typeof credential.paperTitle === 'string' && credential.paperTitle.trim()
      ? credential.paperTitle
      : typeof credential.certification === 'string' && credential.certification.trim()
        ? credential.certification
        : 'Online Assessment';
  const subjectDisplay =
    subjectName && !paperTitle.toLowerCase().includes(subjectName.toLowerCase())
      ? `${subjectName}: ${paperTitle}`
      : paperTitle;

  const completionDate =
    typeof credential.completionDate === 'string' && credential.completionDate
      ? credential.completionDate
      : typeof credential.issueDate === 'string'
        ? credential.issueDate
        : '';
  const completionTime =
    typeof credential.completionTime === 'string' ? credential.completionTime : '';

  const handleDownloadPng = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError('');
    try {
      const result = await downloadCertificatePng(credential);
      setDownloadInfo(result);
    } catch (err) {
      setDownloadError(
        err?.message || 'Could not create the PNG. Try Print / Save as PDF instead.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      <div style={styles.actionsBar} className="no-print">
        <Button variant="secondary" type="button" onClick={() => navigate('/result')}>
          <ChevronLeft size={16} /> Back to score
        </Button>

        <div style={styles.actionButtonsGroup}>
          <Button
            variant="primary"
            type="button"
            onClick={handleDownloadPng}
            disabled={isDownloading}
            data-testid="btn-download-certificate"
          >
            <Download size={16} />
            {isDownloading ? 'Saving...' : 'Download PNG'}
          </Button>
          <Button
            variant="secondary"
            type="button"
            onClick={() => window.print()}
            data-testid="btn-print-certificate"
          >
            <Printer size={16} /> Print / PDF
          </Button>
        </div>
      </div>

      {downloadInfo && (
        <div
          className="no-print"
          style={styles.downloadBanner}
          data-testid="download-confirmation"
          role="status"
        >
          <CheckCircle2 size={17} color="var(--status-answered-text)" style={{ flexShrink: 0 }} />
          <span>
            Saved <strong>{downloadInfo.filename}</strong>
          </span>
        </div>
      )}

      {downloadError && (
        <div className="no-print" style={styles.errorBanner} role="alert">
          {downloadError}
        </div>
      )}

      <div className="certificate-stage" data-testid="certificate-preview">
        <div className="certificate-sheet print-certificate-sheet">
          <div className="certificate-outer-border">
            <div className="certificate-inner-border">
              <span className="cert-corner cert-corner-tl" aria-hidden="true" />
              <span className="cert-corner cert-corner-tr" aria-hidden="true" />
              <span className="cert-corner cert-corner-bl" aria-hidden="true" />
              <span className="cert-corner cert-corner-br" aria-hidden="true" />

              <div style={styles.header}>
                <span style={styles.logoWrap}>
                  <img
                    src="/merit-mark-logo.png"
                    alt="Merit Mark logo"
                    width={66}
                    height={66}
                    style={styles.logoImg}
                  />
                </span>
                <div style={styles.boardTitle}>MERIT MARK</div>
              </div>

              <div style={styles.ornamentRow}>
                <span style={styles.ornamentLine} />
                <span style={styles.ornamentDiamond} />
                <span style={styles.ornamentLine} />
              </div>

              <div style={styles.body}>
                <div style={styles.certHeading}>Certificate of Merit</div>
                <p style={styles.presentedText}>Awarded to</p>

                <h2 style={styles.studentName} data-testid="cert-student-name">
                  {credential.studentName}
                </h2>

                <p style={styles.courseLabel}>for passing the online test in</p>

                <h3 style={styles.courseTitle} data-testid="cert-subject">
                  {subjectDisplay}
                </h3>

                <div style={styles.scoreBox}>
                  <div style={styles.scoreMetric}>
                    <span style={styles.metricLabel}>Score</span>
                    <span style={styles.metricValue} data-testid="cert-score">
                      {scoreDisplay}
                    </span>
                  </div>
                  <div style={styles.scoreSep} />
                  <div style={styles.scoreMetric}>
                    <span style={styles.metricLabel}>Grade</span>
                    <span style={styles.metricGrade}>{credential.grade || 'D'}</span>
                  </div>
                </div>
              </div>

              <div className="certificate-footer-grid">
                <div style={styles.footerCol}>
                  <span style={styles.footerLabel}>Date &amp; time</span>
                  <span style={styles.footerValue} data-testid="cert-date">
                    {completionDate}
                  </span>
                  {completionTime && (
                    <span style={styles.footerTime} data-testid="cert-time">
                      {completionTime}
                    </span>
                  )}
                </div>

                <div style={styles.footerColCenter}>
                  <span style={styles.footerLabel}>Certificate ID</span>
                  <span style={styles.footerMono} data-testid="cert-id">
                    {credential.credentialId}
                  </span>
                </div>

                <div style={styles.footerColRight}>
                  <div style={styles.sigLine}>Merit Mark</div>
                  <span style={styles.footerLabel}>Independent Testing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1.75rem 1rem 3rem',
  },
  actionsBar: {
    width: '100%',
    maxWidth: '1080px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: '1.15rem',
    gap: '0.75rem',
  },
  actionButtonsGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.6rem',
  },
  downloadBanner: {
    width: '100%',
    maxWidth: '1080px',
    marginBottom: '1rem',
    padding: '0.7rem 1rem',
    background: 'var(--status-answered-bg)',
    border: '1px solid var(--status-answered-border)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--status-answered-text)',
    fontSize: '0.88rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  errorBanner: {
    width: '100%',
    maxWidth: '1080px',
    marginBottom: '1rem',
    padding: '0.7rem 1rem',
    background: 'var(--status-not-answered-bg)',
    border: '1px solid var(--status-not-answered-border)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--status-not-answered-text)',
    fontSize: '0.88rem',
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.45rem',
  },
  logoWrap: {
    width: '66px',
    height: '66px',
    overflow: 'hidden',
    display: 'block',
  },
  logoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: 'scale(1.08)',
    display: 'block',
  },
  boardTitle: {
    fontSize: '0.95rem',
    fontWeight: '700',
    letterSpacing: '0.26em',
    color: '#ecd084',
  },
  ornamentRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.85rem',
    width: 'min(360px, 75%)',
    margin: '0 auto',
  },
  ornamentLine: {
    flex: 1,
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #d4b25f, transparent)',
  },
  ornamentDiamond: {
    width: '8px',
    height: '8px',
    transform: 'rotate(45deg)',
    background: '#d4b25f',
    flexShrink: 0,
  },
  body: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.52rem',
    margin: 'auto 0',
    minWidth: 0,
  },
  certHeading: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
    fontWeight: '700',
    color: '#f2efe6',
    letterSpacing: '0.02em',
  },
  presentedText: {
    fontSize: '0.88rem',
    textTransform: 'uppercase',
    letterSpacing: '0.18em',
    color: '#869c97',
  },
  studentName: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.9rem, 4.8vw, 3.2rem)',
    fontWeight: '700',
    color: '#ecd084',
    borderBottom: '1px solid rgba(69, 179, 164, 0.55)',
    padding: '0.12rem clamp(1rem, 3.5vw, 2.75rem) 0.28rem',
    margin: '0.25rem 0',
    maxWidth: '100%',
    overflowWrap: 'anywhere',
  },
  courseLabel: {
    fontSize: '0.94rem',
    color: '#b6c5c2',
    marginTop: '0.2rem',
  },
  courseTitle: {
    fontSize: 'clamp(1.1rem, 2.5vw, 1.52rem)',
    fontWeight: '700',
    color: '#6fe0cf',
    maxWidth: '100%',
    overflowWrap: 'anywhere',
  },
  scoreBox: {
    marginTop: '0.85rem',
    display: 'inline-flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 'clamp(1.1rem, 3vw, 2.25rem)',
    background: 'rgba(5, 12, 20, 0.68)',
    border: '1px solid rgba(212, 178, 95, 0.34)',
    borderRadius: '10px',
    padding: '0.72rem clamp(1.25rem, 3.2vw, 2.25rem)',
    maxWidth: '100%',
  },
  scoreMetric: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: '0.68rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    color: '#869c97',
    letterSpacing: '0.08em',
  },
  metricValue: {
    fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
    fontWeight: '700',
    color: '#f2efe6',
    fontFamily: 'var(--font-mono)',
  },
  metricGrade: {
    fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
    fontWeight: '700',
    color: '#ecd084',
  },
  scoreSep: {
    width: '1px',
    height: '32px',
    background: 'rgba(212, 178, 95, 0.28)',
  },
  footerCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.14rem',
  },
  footerColCenter: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '0.14rem',
  },
  footerColRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '0.18rem',
  },
  footerLabel: {
    fontSize: '0.68rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    color: '#869c97',
    letterSpacing: '0.06em',
  },
  footerValue: {
    fontSize: '0.92rem',
    fontWeight: '600',
    color: '#f2efe6',
  },
  footerTime: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.82rem',
    color: '#b6c5c2',
  },
  footerMono: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#6fe0cf',
  },
  sigLine: {
    fontFamily: 'var(--font-serif)',
    fontSize: '0.98rem',
    fontWeight: '700',
    color: '#ecd084',
    borderTop: '1px solid rgba(212, 178, 95, 0.55)',
    paddingTop: '0.28rem',
    minWidth: '165px',
    textAlign: 'right',
  },
};

export default Certificate;
