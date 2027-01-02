import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, Search, Download } from 'lucide-react';
import {
  decodeCertificateToken,
  extractTokenFromInput,
} from '../utils/verification';
import { downloadCertificatePdf } from '../utils/certificateGenerator';
import CertificateSheet from '../components/CertificateSheet';
import Button from '../components/Button';

const VerifyContent = ({ rawToken }) => {
  const navigate = useNavigate();

  const [inputValue, setInputValue] = useState(rawToken);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const decoded = useMemo(() => {
    if (!rawToken.trim()) return null;
    return decodeCertificateToken(rawToken);
  }, [rawToken]);

  useEffect(() => {
    if (decoded && decoded.valid) {
      document.title = `Verified ${decoded.subjectName} Certificate | Pages4Dev`;
    } else {
      document.title = 'Verify Certificate | Pages4Dev';
    }
  }, [decoded]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const extracted = extractTokenFromInput(inputValue);
    if (!extracted) return;
    navigate(`/verify/${encodeURIComponent(extracted)}`);
  };

  const handleDownload = async () => {
    if (!decoded || !decoded.valid || isDownloading) return;
    setIsDownloading(true);
    setDownloadError('');
    try {
      await downloadCertificatePdf({
        studentName: decoded.studentName,
        subjectId: decoded.subjectId,
        subjectName: decoded.subjectName,
        paperTitle: decoded.subjectName,
        marksObtained: decoded.marksObtained,
        totalMarks: decoded.totalMarks,
        score: decoded.score,
        completionDate: decoded.completionDate,
        completionTime: decoded.completionTime,
        verificationToken: decoded.token,
      });
    } catch (err) {
      setDownloadError(err?.message || 'Could not create the PDF. Try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Empty /verify state: centered minimal search card matching site theme
  if (!decoded) {
    return (
      <div className="animate-fade-in portal-container" style={styles.emptyWrap}>
        <div className="mm-card-slant" style={styles.searchCard}>
          <h1 style={styles.heading}>Verify a Certificate</h1>
          <p style={styles.sub}>
            Paste a Pages4Dev certificate ID or verification link below to check it.
          </p>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="mm-search-slant" style={styles.inputWrap}>
              <Search size={17} style={styles.searchIcon} aria-hidden="true" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste certificate ID or link..."
                aria-label="Certificate ID or link"
                className="mm-search-slant-input"
                style={styles.input}
                data-testid="verify-input"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              disabled={!inputValue.trim()}
              data-testid="verify-submit"
            >
              Verify
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // Invalid / tampered token state
  if (!decoded.valid) {
    return (
      <div className="animate-fade-in portal-container" style={styles.emptyWrap}>
        <div className="mm-card-slant" style={styles.searchCard} data-testid="verify-invalid">
          <div style={styles.invalidBadge}>
            <XCircle size={16} />
            <span>Invalid Certificate</span>
          </div>
          <h1 style={styles.heading}>Could not verify this link</h1>
          <p style={styles.sub}>{decoded.reason}</p>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="mm-search-slant" style={styles.inputWrap}>
              <Search size={17} style={styles.searchIcon} aria-hidden="true" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Try another certificate ID or link..."
                aria-label="Certificate ID or link"
                className="mm-search-slant-input"
                style={styles.input}
                data-testid="verify-input"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              disabled={!inputValue.trim()}
              data-testid="verify-submit"
            >
              Verify
            </Button>
          </form>
          <div style={styles.backRow}>
            <Link to="/" className="text-link-hover" style={styles.homeLink}>
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Valid verified certificate view
  const scoreDisplay = `${decoded.marksObtained} / ${decoded.totalMarks}`;

  return (
    <div className="animate-fade-in portal-container" style={styles.resultWrap}>
      <div style={styles.statusBar}>
        <div style={styles.validBadge} data-testid="verify-valid-badge">
          <CheckCircle2 size={16} />
          <span>Verified Certificate</span>
        </div>
        <Button
          variant="primary"
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          data-testid="btn-download-verified"
        >
          <Download size={16} />
          {isDownloading ? 'Saving...' : 'Download'}
        </Button>
      </div>

      {downloadError && (
        <div style={styles.errorBanner} role="alert" data-testid="verify-download-error">
          {downloadError}
        </div>
      )}

      <div className="certificate-stage" data-testid="certificate-preview">
        <CertificateSheet
          version={decoded.version}
          studentName={decoded.studentName}
          subjectDisplay={decoded.subjectName}
          scoreDisplay={scoreDisplay}
          completionTime={decoded.completionTime}
          completionDate={decoded.completionDate}
          verificationToken={decoded.token}
        />
      </div>
    </div>
  );
};

const Verify = () => {
  const { token: paramToken } = useParams();
  const [searchParams] = useSearchParams();
  const rawToken = paramToken || searchParams.get('id') || '';
  return <VerifyContent key={rawToken} rawToken={rawToken} />;
};

const styles = {
  emptyWrap: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'clamp(2.5rem, 6vw, 4.5rem) 1rem',
  },
  searchCard: {
    width: '100%',
    maxWidth: '620px',
    padding: 'clamp(1.75rem, 4vw, 2.5rem)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  },
  heading: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(1.55rem, 3vw, 2rem)',
    fontWeight: '700',
    color: 'var(--ink-primary)',
    lineHeight: 1.2,
  },
  sub: {
    fontSize: '0.94rem',
    color: 'var(--ink-secondary)',
    maxWidth: '460px',
    lineHeight: 1.55,
  },
  form: {
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.65rem',
    justifyContent: 'center',
    marginTop: '0.35rem',
  },
  inputWrap: {
    position: 'relative',
    flex: '1 1 280px',
    minWidth: '220px',
  },
  searchIcon: {
    position: 'absolute',
    left: '0.95rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-muted)',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    height: '44px',
    color: 'var(--ink-primary)',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-mono)',
  },
  invalidBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.4rem 0.85rem',
    fontSize: '0.84rem',
    fontWeight: '700',
    background: 'var(--status-not-answered-bg)',
    color: 'var(--status-not-answered-text)',
    border: '1px solid var(--status-not-answered-border)',
  },
  validBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    padding: '0.45rem 0.9rem',
    fontSize: '0.86rem',
    fontWeight: '700',
    background: 'var(--status-answered-bg)',
    color: 'var(--status-answered-text)',
    border: '1px solid var(--status-answered-border)',
  },
  backRow: {
    marginTop: '0.35rem',
  },
  homeLink: {
    fontSize: '0.88rem',
    fontWeight: '600',
    color: 'var(--mm-gold-bright)',
  },
  resultWrap: {
    padding: 'clamp(1.75rem, 3.5vw, 2.75rem) 1rem 3.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  statusBar: {
    width: '100%',
    maxWidth: '1080px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  errorBanner: {
    width: '100%',
    maxWidth: '1080px',
    margin: '0 auto',
    padding: '0.7rem 1rem',
    background: 'var(--status-not-answered-bg)',
    border: '1px solid var(--status-not-answered-border)',
    color: 'var(--status-not-answered-text)',
    fontSize: '0.88rem',
  },
};

export default Verify;
