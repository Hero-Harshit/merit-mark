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
  return `MeritMark-Certificate-${safeSubject}-${safeStudent}.png`;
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

const drawCornerOrnament = (ctx, x, y, dx, dy) => {
  ctx.save();
  ctx.strokeStyle = '#ecd084';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 54);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 54, y);
  ctx.stroke();

  ctx.fillStyle = '#d4b25f';
  ctx.beginPath();
  ctx.arc(x + dx * 16, y + dy * 16, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const loadLogoImage = () => {
  if (typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/merit-mark-logo.png';
  });
};

const drawBrandMark = (ctx, cx, cy, size, logoImage) => {
  ctx.save();
  const half = size / 2;
  ctx.beginPath();
  ctx.rect(cx - half, cy - half, size, size);
  ctx.clip();

  if (logoImage) {
    // Slightly scale up to crop the faint edge baked into the logo image
    const drawSize = size * 1.08;
    ctx.drawImage(logoImage, cx - drawSize / 2, cy - drawSize / 2, drawSize, drawSize);
  } else {
    ctx.fillStyle = '#0e2e21';
    ctx.fillRect(cx - half, cy - half, size, size);
    ctx.fillStyle = '#ecd084';
    ctx.font = `700 ${Math.round(size * 0.52)}px "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', cx, cy + 2);
  }
  ctx.restore();
};

/**
 * Renders a high-resolution 1920x1358 Certificate of Merit onto an HTML5 Canvas
 * matching the Merit Mark midnight-navy, pine, teal, and satin-gold theme.
 * @param {object} credential
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLImageElement | null} [logoImage]
 * @returns {HTMLCanvasElement}
 */
export const renderCertificateToCanvas = (credential, canvas, logoImage = null) => {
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

  // Deep midnight-navy -> pine background matching the website and logo
  const bgGradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  bgGradient.addColorStop(0, '#071220');
  bgGradient.addColorStop(0.5, '#0b2029');
  bgGradient.addColorStop(1, '#0e2e21');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle ambient teal center lift (matte, no harsh neon glow)
  const liftGrad = ctx.createRadialGradient(cx, 540, 80, cx, 540, 820);
  liftGrad.addColorStop(0, 'rgba(69, 179, 164, 0.14)');
  liftGrad.addColorStop(1, 'rgba(7, 18, 32, 0)');
  ctx.fillStyle = liftGrad;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Outer satin-gold frame
  ctx.strokeStyle = '#d4b25f';
  ctx.lineWidth = 5;
  ctx.strokeRect(48, 48, CANVAS_WIDTH - 96, CANVAS_HEIGHT - 96);

  // Inner fine gold hairline
  ctx.strokeStyle = 'rgba(212, 178, 95, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 72, CANVAS_WIDTH - 144, CANVAS_HEIGHT - 144);

  // Geometric corner ornaments
  drawCornerOrnament(ctx, 96, 96, 1, 1);
  drawCornerOrnament(ctx, CANVAS_WIDTH - 96, 96, -1, 1);
  drawCornerOrnament(ctx, 96, CANVAS_HEIGHT - 96, 1, -1);
  drawCornerOrnament(ctx, CANVAS_WIDTH - 96, CANVAS_HEIGHT - 96, -1, -1);

  // Logo & Brand Title
  drawBrandMark(ctx, cx, 178, 120, logoImage);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#ecd084';
  ctx.font = '700 28px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('M E R I T   M A R K', cx, 268);

  // Ornamental Divider with center diamond
  const lineGrad = ctx.createLinearGradient(cx - 320, 0, cx - 22, 0);
  lineGrad.addColorStop(0, 'rgba(212, 178, 95, 0)');
  lineGrad.addColorStop(1, '#d4b25f');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 320, 314);
  ctx.lineTo(cx - 22, 314);
  ctx.stroke();

  const lineGradR = ctx.createLinearGradient(cx + 22, 0, cx + 320, 0);
  lineGradR.addColorStop(0, '#d4b25f');
  lineGradR.addColorStop(1, 'rgba(212, 178, 95, 0)');
  ctx.strokeStyle = lineGradR;
  ctx.beginPath();
  ctx.moveTo(cx + 22, 314);
  ctx.lineTo(cx + 320, 314);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, 314);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#d4b25f';
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();

  // Main Title
  ctx.fillStyle = '#f2efe6';
  ctx.font = '700 72px Georgia, "Times New Roman", serif';
  ctx.fillText('Certificate of Merit', cx, 404);

  ctx.fillStyle = '#869c97';
  ctx.font = '600 20px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('A W A R D E D   T O', cx, 474);

  // Student Name in brushed satin gold italic serif
  const studentName = credential.studentName || 'Student';
  ctx.fillStyle = '#ecd084';
  drawFittedCenteredText(
    ctx,
    studentName,
    cx,
    562,
    1440,
    88,
    38,
    (size) => `italic 700 ${size}px Georgia, "Times New Roman", serif`
  );

  // Teal -> gold underline
  const underGrad = ctx.createLinearGradient(cx - 440, 0, cx + 440, 0);
  underGrad.addColorStop(0, 'rgba(69, 179, 164, 0)');
  underGrad.addColorStop(0.25, '#45b3a4');
  underGrad.addColorStop(0.5, '#d4b25f');
  underGrad.addColorStop(0.75, '#45b3a4');
  underGrad.addColorStop(1, 'rgba(69, 179, 164, 0)');
  ctx.strokeStyle = underGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 440, 622);
  ctx.lineTo(cx + 440, 622);
  ctx.stroke();

  ctx.fillStyle = '#b6c5c2';
  ctx.font = '500 24px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('for passing the online test in', cx, 676);

  const subjectName = credential.subjectName || '';
  const paperTitle = credential.paperTitle || credential.certification || 'Online Assessment';
  const subjectHeadline =
    subjectName && !paperTitle.toLowerCase().includes(subjectName.toLowerCase())
      ? `${subjectName}: ${paperTitle}`
      : paperTitle;

  ctx.fillStyle = '#6fe0cf';
  drawFittedCenteredText(
    ctx,
    subjectHeadline,
    cx,
    740,
    1460,
    44,
    24,
    (size) => `700 ${size}px "Segoe UI", system-ui, -apple-system, sans-serif`
  );

  // Score & Grade Box
  const boxWidth = 780;
  const boxHeight = 136;
  const boxX = cx - boxWidth / 2;
  const boxY = 816;

  drawRoundedRect(ctx, boxX, boxY, boxWidth, boxHeight, 14);
  ctx.fillStyle = 'rgba(5, 12, 20, 0.72)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(212, 178, 95, 0.38)';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(212, 178, 95, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx + 80, boxY + 26);
  ctx.lineTo(cx + 80, boxY + boxHeight - 26);
  ctx.stroke();

  const hasCounts =
    typeof credential.correctCount === 'number' &&
    typeof credential.totalQuestions === 'number' &&
    credential.totalQuestions > 0;
  const scorePct = hasCounts
    ? Math.round((credential.correctCount / credential.totalQuestions) * 100)
    : typeof credential.score === 'number'
      ? Math.round(credential.score)
      : credential.score;
  const scoreDisplay = hasCounts
    ? `${credential.correctCount} / ${credential.totalQuestions} (${scorePct}%)`
    : `${scorePct}%`;

  ctx.fillStyle = '#869c97';
  ctx.font = '600 17px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('SCORE', boxX + 235, boxY + 42);

  ctx.fillStyle = '#f2efe6';
  ctx.font = '700 38px Consolas, "Courier New", monospace';
  ctx.fillText(scoreDisplay, boxX + 235, boxY + 88);

  ctx.fillStyle = '#869c97';
  ctx.font = '600 17px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('GRADE', boxX + 625, boxY + 42);

  ctx.fillStyle = '#ecd084';
  ctx.font = '700 40px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText(`${credential.grade || 'D'}`, boxX + 625, boxY + 88);

  // Footer Rule
  const footerY = 1048;
  ctx.strokeStyle = 'rgba(212, 178, 95, 0.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, footerY);
  ctx.lineTo(CANVAS_WIDTH - 150, footerY);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#869c97';
  ctx.font = '600 16px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('DATE & TIME', 160, footerY + 48);

  ctx.fillStyle = '#f2efe6';
  ctx.font = '600 24px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText(credential.completionDate || credential.issueDate || '', 160, footerY + 86);

  ctx.fillStyle = '#b6c5c2';
  ctx.font = '600 21px Consolas, "Courier New", monospace';
  ctx.fillText(credential.completionTime || '', 160, footerY + 120);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#869c97';
  ctx.font = '600 16px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('CERTIFICATE ID', cx, footerY + 48);

  ctx.fillStyle = '#6fe0cf';
  ctx.font = '700 25px Consolas, "Courier New", monospace';
  ctx.fillText(credential.credentialId || '', cx, footerY + 86);

  ctx.textAlign = 'right';
  const sigRightX = CANVAS_WIDTH - 160;
  ctx.strokeStyle = 'rgba(212, 178, 95, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sigRightX - 280, footerY + 74);
  ctx.lineTo(sigRightX, footerY + 74);
  ctx.stroke();

  ctx.fillStyle = '#ecd084';
  ctx.font = '700 25px Georgia, "Times New Roman", serif';
  ctx.fillText('Merit Mark', sigRightX, footerY + 104);

  ctx.fillStyle = '#869c97';
  ctx.font = '600 15px "Segoe UI", system-ui, -apple-system, sans-serif';
  ctx.fillText('INDEPENDENT TESTING', sigRightX, footerY + 134);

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
      document.fonts.ready.catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, 250)),
    ]);
  }

  const logoImage = await loadLogoImage();
  const canvas = document.createElement('canvas');
  renderCertificateToCanvas(credential, canvas, logoImage);

  return new Promise((resolve, reject) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob && blob.size > 0) {
          resolve(blob);
          return;
        }
        try {
          const fallbackBlob = dataUrlToBlob(canvas.toDataURL('image/png'));
          resolve(fallbackBlob);
        } catch (err) {
          reject(err);
        }
      }, 'image/png');
    } else {
      try {
        resolve(dataUrlToBlob(canvas.toDataURL('image/png')));
      } catch (err) {
        reject(err);
      }
    }
  });
};

/**
 * Triggers a client-side PNG file download for the awarded Certificate of Merit.
 * @param {object} credential
 * @returns {Promise<{ filename: string, size: number }>}
 */
export const downloadCertificatePng = async (credential) => {
  const blob = await generateCertificatePngBlob(credential);
  const filename = buildCertificateFilename(
    credential.studentName,
    credential.subjectName || credential.paperTitle || credential.certification
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

  return { filename, size: blob.size };
};
