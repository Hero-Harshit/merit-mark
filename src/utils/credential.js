const CREDENTIAL_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const toValidDate = (input) => {
  if (input instanceof Date && !Number.isNaN(input.getTime())) {
    return input;
  }
  if (input !== undefined && input !== null) {
    const parsed = new Date(input);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  return new Date();
};

/**
 * Generates a unique credential ID such as MM-PY-8F42K7.
 * @param {string} [paperCode='MM-HTML-101']
 * @returns {string}
 */
export const generateCredentialId = (paperCode = 'MM-HTML-101') => {
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += CREDENTIAL_ALPHABET.charAt(Math.floor(Math.random() * CREDENTIAL_ALPHABET.length));
  }

  const parts =
    typeof paperCode === 'string' && paperCode.trim().length > 0
      ? paperCode.trim().toUpperCase().split('-').filter(Boolean)
      : ['MM', 'CERT'];

  const prefix = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : `MM-${parts[0]}`;
  return `${prefix}-${suffix}`;
};

/**
 * Generates a candidate Roll Number such as MM27-104829.
 * @returns {string}
 */
export const generateRollNumber = () => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `MM27-${num}`;
};

/**
 * Formats completion date cleanly (e.g. "December 26, 2027").
 * @param {Date | string | number} [date]
 * @returns {string}
 */
export const formatCompletionDate = (date = new Date()) => {
  const validDate = toValidDate(date);
  return validDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Formats completion time with seconds (e.g. "07:45:12 PM").
 * @param {Date | string | number} [date]
 * @returns {string}
 */
export const formatCompletionTime = (date = new Date()) => {
  const validDate = toValidDate(date);
  return validDate.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};
