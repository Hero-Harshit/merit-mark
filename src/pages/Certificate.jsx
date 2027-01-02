import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, CheckCircle2, Link2, Check } from 'lucide-react';
import { getCredential, getAssessmentResult } from '../utils/storage';
import { isPassing } from '../utils/grading';
import { getSubjectById } from '../data/subjects';
import { downloadCertificatePdf } from '../utils/certificateGenerator';
import {
  buildVerificationUrl,
  encodeCertificateToken,
} from '../utils/verification';
import CertificateSheet from '../components/CertificateSheet';
import Button from '../components/Button';

const Certificate = () => {
  const navigate = useNavigate();
  const credential = getCredential();

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadInfo, setDownloadInfo] = useState(null);
  const [downloadError, setDownloadError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const verificationToken = useMemo(() => {
    if (!credential) return '';
    if (typeof credential.verificationToken === 'string' && credential.verificationToken.trim()) {
      return credential.verificationToken.trim();
    }
    return encodeCertificateToken(credential);
  }, [credential]);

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

  const hasWeightedMarks =
    Boolean(credential) &&
    typeof credential.marksObtained === 'number' &&
    Number.isFinite(credential.marksObtained) &&
    typeof credential.totalMarks === 'number' &&
    Number.isFinite(credential.totalMarks) &&
    credential.totalMarks > 0 &&
    credential.marksObtained >= 0 &&
    credential.marksObtained <= credential.totalMarks;

  const isValidCredential =
    Boolean(credential) &&
    typeof credential.studentName === 'string' &&
    credential.studentName.trim().length > 0 &&
    hasValidCounts &&
    hasValidSubject &&
    isPassing(
      credential.score,
      hasWeightedMarks ? credential.marksObtained : credential.correctCount,
      hasWeightedMarks ? credential.totalMarks : credential.totalQuestions
    );

  if (!isValidCredential) {
    return <Navigate to={getAssessmentResult() ? '/result' : '/'} replace />;
  }

  const scoreObtained = hasWeightedMarks ? credential.marksObtained : credential.score;
  const scoreTotal = hasWeightedMarks ? credential.totalMarks : 100;
  const scoreDisplay = `${scoreObtained} / ${scoreTotal}`;

  const subjectName =
    typeof credential.subjectName === 'string' && credential.subjectName.trim()
      ? credential.subjectName.trim()
      : '';
  const paperTitle =
    typeof credential.paperTitle === 'string' && credential.paperTitle.trim()
      ? credential.paperTitle.trim()
      : typeof credential.certification === 'string' && credential.certification.trim()
        ? credential.certification.trim()
        : 'Online Assessment';
  const subjectDisplay = subjectName || paperTitle;

  const completionDate =
    typeof credential.completionDate === 'string' && credential.completionDate
      ? credential.completionDate
      : typeof credential.issueDate === 'string'
        ? credential.issueDate
        : '';
  const completionTime =
    typeof credential.completionTime === 'string' ? credential.completionTime : '';

  const handleCopyLink = async () => {
    const url = buildVerificationUrl(verificationToken);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadError('');
    try {
      const result = await downloadCertificatePdf({
        ...credential,
        verificationToken,
      });
      setDownloadInfo(result);
    } catch (err) {
      setDownloadError(
        err?.message || 'Could not create the PDF. Try again.'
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
            variant="secondary"
            type="button"
            onClick={handleCopyLink}
            data-testid="btn-copy-verify-link"
          >
            {copiedLink ? <Check size={16} /> : <Link2 size={16} />}
            {copiedLink ? 'Copied' : 'Copy link'}
          </Button>
          <Button
            variant="primary"
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            data-testid="btn-download-certificate"
          >
            <Download size={16} />
            {isDownloading ? 'Saving...' : 'Download'}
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
        <CertificateSheet
          version={1}
          studentName={credential.studentName}
          subjectDisplay={subjectDisplay}
          scoreDisplay={scoreDisplay}
          completionTime={completionTime}
          completionDate={completionDate}
          verificationToken={verificationToken}
          fallbackId={credential.credentialId}
        />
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
