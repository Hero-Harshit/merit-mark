import { buildDisplayVerificationUrl, encodeCertificateToken } from './verification.js';

const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1358;

const sanitizeFilenamePart = (value, fallback) => {
  if (typeof value !== 'string') return fallback;
  const cleaned = value
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback;
};

/**
 * Builds a deterministic, filesystem-safe certificate PNG filename.
 * @param {string} studentName
 * @param {string} subjectName
 * @returns {string}
 */
export const buildCertificateFilename = (studentName, subjectName) => {
  const safeSubject = sanitizeFilenamePart(subjectName, 'Subject');
  const safeStudent = sanitizeFilenamePart(studentName, 'Candidate');
  return `Pages4Dev-Certificate-${safeSubject}-${safeStudent}.png`;
};

const drawFittedCenteredText = (
  ctx,
  text,
  centerX,
  y,
  maxWidth,
  startFontSize,
  minFontSize,
  fontBuilder
) => {
  const safeText = String(text || '').trim();
  let size = startFontSize;
  while (size > minFontSize) {
    ctx.font = fontBuilder(size);
    if (ctx.measureText(safeText).width <= maxWidth) {
      break;
    }
    size -= 2;
  }
  ctx.font = fontBuilder(size);
  if (ctx.measureText(safeText).width > maxWidth) {
    ctx.fillText(safeText, centerX, y, maxWidth);
  } else {
    ctx.fillText(safeText, centerX, y);
  }
};

const drawRoundedRect = (ctx, x, y, width, height, radius) => {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const loadTemplateImage = () => {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/certificate-bg.webp';
  });
};

const drawFallbackBackground = (ctx) => {
  const cx = CANVAS_WIDTH / 2;
  const bgGradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  bgGradient.addColorStop(0, '#011a0c');
  bgGradient.addColorStop(0.5, '#022713');
  bgGradient.addColorStop(1, '#01180b');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.strokeStyle = '#d4b25f';
  ctx.lineWidth = 6;
  ctx.strokeRect(48, 48, CANVAS_WIDTH - 96, CANVAS_HEIGHT - 96);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ecd084';
  ctx.font = '700 32px "Segoe UI", system-ui, sans-serif';
  ctx.fillText('P A G E S 4 D E V', cx, 265);
};

/**
 * Renders a high-resolution 1920x1358 Certificate of Merit onto an HTML5 Canvas
 * using the Pages4Dev emerald & gold-foil certificate template.
 * @param {object} credential
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLImageElement | null} [templateImage]
 * @returns {HTMLCanvasElement}
 */
export const renderCertificateToCanvas = (credential, canvas, templateImage = null) => {
  if (!canvas || typeof canvas.getContext !== 'function') {
    throw new Error('A valid canvas element is required to render the certificate.');
  }
  if (!credential || typeof credential !== 'object') {
    throw new Error('Credential data is required to render the certificate.');
  }

  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext('2d');
  const cx = CANVAS_WIDTH / 2;

  if (templateImage) {
    ctx.drawImage(templateImage, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  } else {
    drawFallbackBackground(ctx);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Main Title
  ctx.fillStyle = '#f4f6f3';
  ctx.font = '700 108px Georgia, "Palatino Linotype", "Times New Roman", serif';
  ctx.fillText('Certificate of Merit', cx, 492);

  // Subtitle
  ctx.fillStyle = '#c8d6ce';
  ctx.font = '600 28px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('A W A R D E D   T O', cx, 594);

  // Student Name in rich gold serif
  const studentName = credential.studentName || 'Student';
  ctx.fillStyle = '#edd17c';
  drawFittedCenteredText(
    ctx,
    studentName,
    cx,
    700,
    1260,
    108,
    46,
    (size) => `700 ${size}px Georgia, "Palatino Linotype", "Times New Roman", serif`
  );

  // Subtle tapering gold underline
  const nameLineGrad = ctx.createLinearGradient(cx - 460, 0, cx + 460, 0);
  nameLineGrad.addColorStop(0, 'rgba(212, 178, 95, 0)');
  nameLineGrad.addColorStop(0.25, '#d4b25f');
  nameLineGrad.addColorStop(0.5, '#f0d88b');
  nameLineGrad.addColorStop(0.75, '#d4b25f');
  nameLineGrad.addColorStop(1, 'rgba(212, 178, 95, 0)');
  ctx.strokeStyle = nameLineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 460, 774);
  ctx.lineTo(cx + 460, 774);
  ctx.stroke();

  // Subject line
  const subjectName =
    typeof credential.subjectName === 'string' && credential.subjectName.trim()
      ? credential.subjectName.trim()
      : '';
  const paperTitle =
    typeof credential.paperTitle === 'string' && credential.paperTitle.trim()
      ? credential.paperTitle.trim()
      : 'Online Assessment';
  const subjectLabel = subjectName || paperTitle;
  const lineText = `For Demonstrating Proficiency in "${subjectLabel}"`;

  ctx.fillStyle = '#e7efe9';
  drawFittedCenteredText(
    ctx,
    lineText,
    cx,
    858,
    1320,
    44,
    24,
    (size) => `500 ${size}px Georgia, "Palatino Linotype", "Times New Roman", serif`
  );

  // Bottom Gold-Bordered Score / Date & Time Pill
  const pillW = 1170;
  const pillH = 196;
  const pillX = cx - pillW / 2;
  const pillY = 984;

  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 36);
  ctx.fillStyle = 'rgba(2, 22, 11, 0.88)';
  ctx.fill();
  ctx.strokeStyle = '#d9b963';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Center vertical divider inside pill
  ctx.strokeStyle = '#d9b963';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, pillY + 34);
  ctx.lineTo(cx, pillY + pillH - 34);
  ctx.stroke();

  // Left: Score (XX / 100)
  const leftCx = pillX + pillW * 0.25;
  const hasWeighted =
    typeof credential.marksObtained === 'number' &&
    typeof credential.totalMarks === 'number' &&
    credential.totalMarks > 0;
  const scoreDisplay = hasWeighted
    ? `${credential.marksObtained} / ${credential.totalMarks}`
    : `${credential.score ?? 0} / 100`;

  ctx.fillStyle = '#c8d6ce';
  ctx.font = '600 26px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('SCORE', leftCx, pillY + 62);

  ctx.fillStyle = '#f4f6f3';
  ctx.font = '700 46px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText(scoreDisplay, leftCx, pillY + 124);

  // Right: Date & Time (hh:mm + dd/mm/yyyy)
  const rightCx = pillX + pillW * 0.75;
  const completionTime =
    typeof credential.completionTime === 'string' && credential.completionTime.trim()
      ? credential.completionTime.trim()
      : '';
  const completionDate =
    typeof credential.completionDate === 'string' && credential.completionDate.trim()
      ? credential.completionDate.trim()
      : typeof credential.issueDate === 'string'
        ? credential.issueDate.trim()
        : '';

  ctx.fillStyle = '#c8d6ce';
  ctx.font = '600 26px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('DATE & TIME', rightCx, pillY + 52);

  if (completionTime) {
    ctx.fillStyle = '#edd17c';
    ctx.font = '700 40px "Segoe UI", system-ui, -apple-system, sans-serif';
    ctx.fillText(completionTime, rightCx, pillY + 106);

    ctx.fillStyle = '#e7efe9';
    ctx.font = '600 32px "Segoe UI", system-ui, -apple-system, sans-serif';
    ctx.fillText(completionDate, rightCx, pillY + 154);
  } else {
    ctx.fillStyle = '#edd17c';
    ctx.font = '700 42px "Segoe UI", system-ui, -apple-system, sans-serif';
    ctx.fillText(completionDate || 'Auto-stamped', rightCx, pillY + 124);
  }

  // Subtle footer verification link (no QR code, auto-fitted cleanly)
  const verifyToken =
    typeof credential.verificationToken === 'string' && credential.verificationToken.trim()
      ? credential.verificationToken.trim()
      : encodeCertificateToken(credential);
  const footerText = verifyToken
    ? `Verify: ${buildDisplayVerificationUrl(verifyToken)}`
    : credential.credentialId
      ? `ID: ${credential.credentialId}`
      : '';

  if (footerText) {
    ctx.fillStyle = 'rgba(200, 214, 206, 0.72)';
    drawFittedCenteredText(
      ctx,
      footerText,
      cx,
      1298,
      1520,
      20,
      12,
      (size) => `600 ${size}px Consolas, "Courier New", monospace`
    );
  }

  return canvas;
};

const dataUrlToBlob = (dataUrl) => {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
};

/**
 * Generates a PNG Blob for the given credential entirely in the browser.
 * @param {object} credential
 * @returns {Promise<Blob>}
 */
export const generateCertificatePngBlob = async (credential) => {
  if (typeof document === 'undefined') {
    throw new Error('Certificate PNG generation requires a browser DOM environment.');
  }

  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  }

  const templateImage = await loadTemplateImage();
  const canvas = document.createElement('canvas');
  renderCertificateToCanvas(credential, canvas, templateImage);

  if (typeof canvas.toBlob === 'function') {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        try {
          resolve(dataUrlToBlob(canvas.toDataURL('image/png')));
        } catch (err) {
          reject(err);
        }
      }, 'image/png');
    });
  }

  return dataUrlToBlob(canvas.toDataURL('image/png'));
};

/**
 * Triggers a client-side PNG file download for the awarded Certificate of Merit.
 * @param {object} credential
 * @returns {Promise<{ filename: string, size: number }>}
 */
export const downloadCertificatePng = async (credential) => {
  const blob = await generateCertificatePngBlob(credential);
  const filename = buildCertificateFilename(
    credential?.studentName,
    credential?.subjectName || credential?.paperTitle || 'Assessment'
  );

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 5000);

  return { filename, size: blob.size };
};
