import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Printer, ChevronLeft, ShieldCheck } from 'lucide-react';
import { getCredential } from '../utils/storage';
import Button from '../components/Button';

const Certificate = () => {
  const navigate = useNavigate();
  const credential = getCredential();

  if (!credential) {
    return <Navigate to="/" />;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      {/* Action Bar - Hidden when printing */}
      <div style={styles.actionsBar} className="no-print">
        <Button variant="secondary" onClick={() => navigate('/result')}>
          <ChevronLeft size={18} /> Back to Scorecard
        </Button>
        <Button variant="primary" onClick={handlePrint}>
          <Printer size={17} /> Print / Save as PDF
        </Button>
      </div>

      {/* Printable Official Certificate */}
      <div style={styles.printWrapper}>
        <div style={styles.certificate} className="print-certificate-sheet">
          <div style={styles.outerBorder}>
            <div style={styles.innerBorder}>
              {/* Header */}
              <div style={styles.header}>
                <div style={styles.sealCircle}>
                  <ShieldCheck size={34} color="#0f2d59" />
                </div>
                <div style={styles.boardTitle}>MERIT MARK EXAMINATION BOARD</div>
                <div style={styles.boardSub}>
                  NATIONAL COMPUTER-BASED TESTING &amp; TECHNICAL ASSESSMENT DIVISION
                </div>
              </div>

              <div style={styles.divider} />

              {/* Body */}
              <div style={styles.body}>
                <div style={styles.certHeading}>CERTIFICATE OF MERIT</div>
                <p style={styles.presentedText}>
                  This is to certify that the candidate named below has qualified in the standardized Computer-Based Examination
                </p>

                <h2 style={styles.studentName}>{credential.studentName}</h2>

                {credential.rollNumber && (
                  <div style={styles.rollLine}>
                    Roll No: <strong>{credential.rollNumber}</strong> • Paper Code:{' '}
                    <strong>{credential.paperCode || 'MM-HTML-101'}</strong>
                  </div>
                )}

                <p style={styles.courseLabel}>for successfully qualifying in</p>
                <h3 style={styles.courseTitle}>{credential.certification}</h3>

                <div style={styles.scoreBox}>
                  <div style={styles.scoreMetric}>
                    <span style={styles.metricLabel}>Score Secured</span>
                    <span style={styles.metricValue}>{credential.score}%</span>
                  </div>
                  <div style={styles.scoreSep} />
                  <div style={styles.scoreMetric}>
                    <span style={styles.metricLabel}>Performance Grade</span>
                    <span style={styles.metricGrade}>Grade {credential.grade}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div style={styles.footer}>
                <div style={styles.footerCol}>
                  <span style={styles.footerLabel}>Date of Issue</span>
                  <span style={styles.footerValue}>{credential.issueDate}</span>
                </div>
                <div style={styles.footerCol}>
                  <span style={styles.footerLabel}>Certificate Serial No.</span>
                  <span style={styles.footerMono}>{credential.credentialId}</span>
                </div>
                <div style={styles.footerColRight}>
                  <div style={styles.sigLine}>Controller of Examinations</div>
                  <span style={styles.footerLabel}>Merit Mark Examination Board</span>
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
    background: 'var(--bg-page)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1.75rem 1.25rem 3rem',
  },
  actionsBar: {
    width: '100%',
    maxWidth: '980px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    gap: '1rem',
  },
  printWrapper: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    overflowX: 'auto',
  },
  certificate: {
    width: '980px',
    minWidth: '980px',
    height: '680px',
    background: '#ffffff',
    padding: '24px',
    boxShadow: 'var(--shadow-lg)',
    color: '#0f172a',
  },
  outerBorder: {
    width: '100%',
    height: '100%',
    border: '5px solid #0f2d59',
    padding: '8px',
  },
  innerBorder: {
    width: '100%',
    height: '100%',
    border: '2px solid #d97706',
    padding: '34px 48px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'radial-gradient(circle at center, #ffffff 60%, #f8fafc 100%)',
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.3rem',
  },
  sealCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#eff6ff',
    border: '2px solid #0f2d59',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.25rem',
  },
  boardTitle: {
    fontSize: '1.35rem',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#0f2d59',
  },
  boardSub: {
    fontSize: '0.72rem',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#64748b',
  },
  divider: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #0f2d59, #d97706, #0f2d59, transparent)',
    margin: '0.6rem 0',
  },
  body: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.65rem',
    margin: 'auto 0',
  },
  certHeading: {
    fontFamily: "'Noto Serif', Georgia, serif",
    fontSize: '1.75rem',
    fontWeight: '700',
    letterSpacing: '0.16em',
    color: '#0f2d59',
  },
  presentedText: {
    fontSize: '0.96rem',
    color: '#475569',
    maxWidth: '620px',
  },
  studentName: {
    fontFamily: "'Noto Serif', Georgia, serif",
    fontSize: '2.7rem',
    fontWeight: '700',
    color: '#0f172a',
    borderBottom: '2px solid #cbd5e1',
    padding: '0.15rem 2rem 0.3rem',
    margin: '0.35rem 0',
  },
  rollLine: {
    fontSize: '0.86rem',
    color: '#475569',
  },
  courseLabel: {
    fontSize: '0.92rem',
    color: '#64748b',
    marginTop: '0.2rem',
  },
  courseTitle: {
    fontSize: '1.45rem',
    fontWeight: '800',
    color: '#1d4ed8',
  },
  scoreBox: {
    marginTop: '0.75rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '1.5rem',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    padding: '0.65rem 1.75rem',
  },
  scoreMetric: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#64748b',
    letterSpacing: '0.05em',
  },
  metricValue: {
    fontSize: '1.45rem',
    fontWeight: '800',
    color: '#0f2d59',
  },
  metricGrade: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: '#15803d',
  },
  scoreSep: {
    width: '1px',
    height: '36px',
    background: '#cbd5e1',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTop: '1px solid #cbd5e1',
    paddingTop: '1rem',
  },
  footerCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  footerColRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '0.2rem',
  },
  footerLabel: {
    fontSize: '0.7rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: '#64748b',
    letterSpacing: '0.05em',
  },
  footerValue: {
    fontSize: '0.94rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  footerMono: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '0.92rem',
    fontWeight: '700',
    color: '#0f2d59',
  },
  sigLine: {
    fontFamily: "'Noto Serif', Georgia, serif",
    fontSize: '0.95rem',
    fontWeight: '700',
    color: '#0f2d59',
    borderTop: '1.5px solid #0f2d59',
    paddingTop: '0.3rem',
    minWidth: '210px',
    textAlign: 'right',
  },
};

export default Certificate;
