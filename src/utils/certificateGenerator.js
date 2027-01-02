import {
  buildDisplayVerificationUrl,
  buildVerificationUrl,
  encodeCertificateToken,
} from './verification.js';

const CANVAS_WIDTH = 1920;
const CANVAS_HEIGHT = 1358;

// Exact A4 landscape dimensions in PDF points (297mm x 210mm)
const PDF_PAGE_WIDTH = 841.89;
const PDF_PAGE_HEIGHT = 595.28;

const textEncoder = new TextEncoder();

const sanitizeFilenamePart = (value, fallback) => {
  if (typeof value !== 'string') return fallback;
  const cleaned = value
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback;
};

/**
 * Builds a deterministic, filesystem-safe certificate PDF filename.
 * @param {string} studentName
 * @param {string} subjectName
 * @returns {string}
 */
export const buildCertificateFilename = (studentName, subjectName) => {
  const safeSubject = sanitizeFilenamePart(subjectName, 'Subject');
  const safeStudent = sanitizeFilenamePart(studentName, 'Candidate');
  return `Pages4Dev-Certificate-${safeSubject}-${safeStudent}.pdf`;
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
  const measuredWidth = ctx.measureText(safeText).width;
  const drawnWidth = Math.min(measuredWidth, maxWidth);
  if (measuredWidth > maxWidth) {
    ctx.fillText(safeText, centerX, y, maxWidth);
  } else {
    ctx.fillText(safeText, centerX, y);
  }
  return {
    left: centerX - drawnWidth / 2,
    right: centerX + drawnWidth / 2,
    centerY: y,
    fontSize: size,
  };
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
 * Returns the footer link bounding box (in canvas coords) for PDF URI annotation.
 * @param {object} credential
 * @param {HTMLCanvasElement} canvas
 * @param {HTMLImageElement | null} [templateImage]
 * @returns {{ canvas: HTMLCanvasElement, linkRect: object | null, verifyUrl: string | null }}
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

  // Subtle footer verification link (clickable in PDF, auto-fitted cleanly)
  const verifyToken =
    typeof credential.verificationToken === 'string' && credential.verificationToken.trim()
      ? credential.verificationToken.trim()
      : encodeCertificateToken(credential);
  const footerText = verifyToken
    ? `Verify: ${buildDisplayVerificationUrl(verifyToken)}`
    : credential.credentialId
      ? `ID: ${credential.credentialId}`
      : '';
  const verifyUrl = verifyToken ? buildVerificationUrl(verifyToken) : null;

  let linkRect = null;
  if (footerText) {
    const maxFooterWidth = 1400;
    const footerCenterY = 1298;
    const fontBuilder = (size) => `600 ${size}px Consolas, "Courier New", monospace`;
    let size = 18;
    while (size > 11) {
      ctx.font = fontBuilder(size);
      if (ctx.measureText(footerText).width <= maxFooterWidth) {
        break;
      }
      size -= 1;
    }
    ctx.font = fontBuilder(size);
    const measuredWidth = ctx.measureText(footerText).width;
    const drawnWidth = Math.min(measuredWidth, maxFooterWidth);
    const padX = 18;
    const stripHeight = Math.round(size * 1.9);
    const stripLeft = cx - drawnWidth / 2 - padX;
    const stripTop = footerCenterY - stripHeight / 2;
    const stripWidth = drawnWidth + padX * 2;

    ctx.fillStyle = 'rgba(1, 18, 9, 0.82)';
    ctx.fillRect(stripLeft, stripTop, stripWidth, stripHeight);
    ctx.strokeStyle = 'rgba(207, 176, 92, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(stripLeft, stripTop, stripWidth, stripHeight);

    ctx.fillStyle = 'rgba(219, 229, 223, 0.9)';
    if (measuredWidth > maxFooterWidth) {
      ctx.fillText(footerText, cx, footerCenterY, maxFooterWidth);
    } else {
      ctx.fillText(footerText, cx, footerCenterY);
    }

    if (verifyUrl) {
      linkRect = {
        left: stripLeft,
        right: stripLeft + stripWidth,
        top: stripTop,
        bottom: stripTop + stripHeight,
      };
    }
  }

  return { canvas, linkRect, verifyUrl };
};

const escapePdfString = (value) =>
  String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

const dataUrlToUint8Array = (dataUrl) => {
  const [, base64] = dataUrl.split(',');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

/**
 * Wraps raw JPEG bytes into a valid single-page A4 landscape PDF 1.4 document,
 * with an optional clickable URI link annotation over the footer verification link.
 * Pure JS with zero external dependencies.
 * @param {Uint8Array} jpegBytes
 * @param {object} [options]
 * @param {number} [options.imageWidth=1920]
 * @param {number} [options.imageHeight=1358]
 * @param {string | null} [options.verifyUrl=null]
 * @param {{ left: number, right: number, top: number, bottom: number } | null} [options.linkRect=null]
 * @returns {Uint8Array}
 */
export const buildPdfFromJpegBytes = (
  jpegBytes,
  {
    imageWidth = CANVAS_WIDTH,
    imageHeight = CANVAS_HEIGHT,
    verifyUrl = null,
    linkRect = null,
  } = {}
) => {
  if (!(jpegBytes instanceof Uint8Array) || jpegBytes.length === 0) {
    throw new Error('Valid JPEG bytes are required to build the certificate PDF.');
  }

  const hasLink =
    Boolean(verifyUrl) &&
    Boolean(linkRect) &&
    Number.isFinite(linkRect.left) &&
    Number.isFinite(linkRect.right) &&
    Number.isFinite(linkRect.top) &&
    Number.isFinite(linkRect.bottom);

  const chunks = [];
  const offsets = [0];
  let byteLength = 0;

  const pushBytes = (bytes) => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };
  const pushStr = (str) => pushBytes(textEncoder.encode(str));

  const startObj = (objNum) => {
    offsets[objNum] = byteLength;
    pushStr(`${objNum} 0 obj\n`);
  };
  const endObj = () => pushStr('endobj\n');

  // Header + recommended 4-byte binary marker
  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>\n');
  endObj();

  // 2: Pages
  startObj(2);
  pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\n');
  endObj();

  // 3: Page (A4 landscape, full-bleed artwork, optional clickable footer link)
  const annotsEntry = hasLink ? ' /Annots [6 0 R]' : '';
  startObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PDF_PAGE_WIDTH} ${PDF_PAGE_HEIGHT}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R${annotsEntry} >>\n`
  );
  endObj();

  // 4: Image XObject (JPEG /DCTDecode)
  startObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\n');
  endObj();

  // 5: Page content stream drawing full-bleed certificate image
  const streamContent = `q\n${PDF_PAGE_WIDTH} 0 0 ${PDF_PAGE_HEIGHT} 0 0 cm\n/Im0 Do\nQ\n`;
  const streamBytes = textEncoder.encode(streamContent);
  startObj(5);
  pushStr(`<< /Length ${streamBytes.length} >>\nstream\n`);
  pushBytes(streamBytes);
  pushStr('endstream\n');
  endObj();

  // 6: Optional clickable hyperlink annotation over the verification URL
  if (hasLink) {
    const scaleX = PDF_PAGE_WIDTH / imageWidth;
    const scaleY = PDF_PAGE_HEIGHT / imageHeight;
    const x1 = (linkRect.left * scaleX).toFixed(2);
    const x2 = (linkRect.right * scaleX).toFixed(2);
    // PDF Y-axis originates at bottom-left, canvas Y-axis at top-left
    const y1 = ((imageHeight - linkRect.bottom) * scaleY).toFixed(2);
    const y2 = ((imageHeight - linkRect.top) * scaleY).toFixed(2);
    const escapedUrl = escapePdfString(verifyUrl);

    startObj(6);
    pushStr(
      `<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /S /URI /URI (${escapedUrl}) >> >>\n`
    );
    endObj();
  }

  // Cross-reference table (each entry must be exactly 20 bytes)
  const xrefOffset = byteLength;
  const totalObjects = hasLink ? 7 : 6;
  pushStr(`xref\n0 ${totalObjects}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < totalObjects; i += 1) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  // Concatenate into single Uint8Array
  const pdfBytes = new Uint8Array(byteLength);
  let cursor = 0;
  for (const chunk of chunks) {
    pdfBytes.set(chunk, cursor);
    cursor += chunk.length;
  }
  return pdfBytes;
};

const canvasToJpegBytes = async (canvas) => {
  if (typeof canvas.toBlob === 'function') {
    const blob = await new Promise((resolve) => {
      canvas.toBlob((result) => resolve(result), 'image/jpeg', 0.94);
    });
    if (blob) {
      return new Uint8Array(await blob.arrayBuffer());
    }
  }
  return dataUrlToUint8Array(canvas.toDataURL('image/jpeg', 0.94));
};

/**
 * Generates an A4 landscape PDF Blob for the given credential entirely in the browser.
 * @param {object} credential
 * @returns {Promise<Blob>}
 */
export const generateCertificatePdfBlob = async (credential) => {
  if (typeof document === 'undefined') {
    throw new Error('Certificate PDF generation requires a browser DOM environment.');
  }

  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  }

  const templateImage = await loadTemplateImage();
  const canvas = document.createElement('canvas');
  const { linkRect, verifyUrl } = renderCertificateToCanvas(credential, canvas, templateImage);
  const jpegBytes = await canvasToJpegBytes(canvas);
  const pdfBytes = buildPdfFromJpegBytes(jpegBytes, {
    imageWidth: CANVAS_WIDTH,
    imageHeight: CANVAS_HEIGHT,
    verifyUrl,
    linkRect,
  });

  return new Blob([pdfBytes], { type: 'application/pdf' });
};

/**
 * Triggers a client-side PDF file download for the awarded Certificate of Merit.
 * @param {object} credential
 * @returns {Promise<{ filename: string, size: number }>}
 */
export const downloadCertificatePdf = async (credential) => {
  const blob = await generateCertificatePdfBlob(credential);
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
