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

              <div className="cert-sheet-header">
                <span className="cert-sheet-logo-wrap">
                  <img
                    src="/merit-mark-logo.png"
                    alt="Merit Mark logo"
                    width={66}
                    height={66}
                    className="cert-sheet-logo-img"
                  />
                </span>
                <div className="cert-sheet-board-title">MERIT MARK</div>
              </div>

              <div className="cert-sheet-ornament-row">
                <span className="cert-sheet-ornament-line" />
                <span className="cert-sheet-ornament-diamond" />
                <span className="cert-sheet-ornament-line" />
              </div>

              <div className="cert-sheet-body">
                <div className="cert-sheet-heading">Certificate of Merit</div>
                <p className="cert-sheet-presented">Awarded to</p>

                <h2 className="cert-sheet-student-name" data-testid="cert-student-name">
                  {credential.studentName}
                </h2>

                <p className="cert-sheet-course-label">for passing the online test in</p>

                <h3 className="cert-sheet-course-title" data-testid="cert-subject">
                  {subjectDisplay}
                </h3>

                <div className="cert-sheet-score-box">
                  <div className="cert-sheet-score-metric">
                    <span className="cert-sheet-metric-label">Score</span>
                    <span className="cert-sheet-metric-value" data-testid="cert-score">
                      {scoreDisplay}
                    </span>
                  </div>
                  <div className="cert-sheet-score-sep" />
                  <div className="cert-sheet-score-metric">
                    <span className="cert-sheet-metric-label">Grade</span>
                    <span className="cert-sheet-metric-grade">{credential.grade || 'D'}</span>
                  </div>
                </div>
              </div>

              <div className="certificate-footer-grid">
                <div className="cert-sheet-footer-col">
                  <span className="cert-sheet-footer-label">Date &amp; time</span>
                  <span className="cert-sheet-footer-value" data-testid="cert-date">
                    {completionDate}
                  </span>
                  {completionTime && (
                    <span className="cert-sheet-footer-time" data-testid="cert-time">
                      {completionTime}
                    </span>
                  )}
                </div>

                <div className="cert-sheet-footer-col-center">
                  <span className="cert-sheet-footer-label">Certificate ID</span>
                  <span className="cert-sheet-footer-mono" data-testid="cert-id">
                    {credential.credentialId}
                  </span>
                </div>

                <div className="cert-sheet-footer-col-right">
                  <div className="cert-sheet-sig-line">Merit Mark</div>
                  <span className="cert-sheet-footer-label">Independent Testing</span>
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
};

export default Certificate;
