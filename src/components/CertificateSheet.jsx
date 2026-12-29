import React from 'react';
import { buildDisplayVerificationUrl } from '../utils/verification';

/**
 * Shared Certificate of Merit visual component.
 * Dispatches by `version` so future layout redesigns (v2, v3, ...)
 * never break older verification links.
 */
const CertificateSheet = ({
  version = 1,
  studentName,
  subjectDisplay,
  scoreDisplay,
  completionTime,
  completionDate,
  verificationToken,
  fallbackId,
}) => {
  const footerText = verificationToken
    ? `Verify: ${buildDisplayVerificationUrl(verificationToken)}`
    : fallbackId
      ? `ID: ${fallbackId}`
      : '';

  // Version 1 (emerald & brushed gold-foil template; future versions can branch here)
  return (
    <div
      className="certificate-sheet cert-premium-surface print-certificate-sheet"
      data-cert-version={version}
    >
        <div className="cert-premium-overlay">
          <div className="cert-premium-title">Certificate of Merit</div>
          <p className="cert-premium-awarded">AWARDED TO</p>

          <h2 className="cert-premium-name" data-testid="cert-student-name">
            {studentName}
          </h2>

          <div className="cert-premium-line" />

          <h3 className="cert-premium-subject" data-testid="cert-subject">
            For Demonstrating Proficiency in &ldquo;{subjectDisplay}&rdquo;
          </h3>

          <div className="cert-premium-pill">
            <div className="cert-premium-pill-col">
              <span className="cert-premium-pill-label">SCORE</span>
              <span className="cert-premium-pill-value" data-testid="cert-score">
                {scoreDisplay}
              </span>
            </div>
            <div className="cert-premium-pill-sep" />
            <div className="cert-premium-pill-col">
              <span className="cert-premium-pill-label">DATE &amp; TIME</span>
              <div className="cert-premium-datetime">
                {completionTime && (
                  <span className="cert-premium-pill-gold" data-testid="cert-time">
                    {completionTime}
                  </span>
                )}
                <span className="cert-premium-pill-date" data-testid="cert-date">
                  {completionDate}
                </span>
              </div>
            </div>
          </div>
        </div>
        {footerText && (
          <span className="cert-premium-id" data-testid="cert-id">
            {verificationToken ? (
              footerText
            ) : (
              <>
                ID: <span>{fallbackId}</span>
              </>
            )}
          </span>
        )}
      </div>
  );
};

export default CertificateSheet;
