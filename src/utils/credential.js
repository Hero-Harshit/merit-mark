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
 * Generates a unique credential ID such as P4D-PY-8F42K7.
 * @param {string} [paperCode='P4D-HTML-101']
 * @returns {string}
 */
export const generateCredentialId = (paperCode = 'P4D-HTML-101') => {
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += CREDENTIAL_ALPHABET.charAt(Math.floor(Math.random() * CREDENTIAL_ALPHABET.length));
  }

  const parts =
    typeof paperCode === 'string' && paperCode.trim().length > 0
      ? paperCode.trim().toUpperCase().split('-').filter(Boolean)
      : ['P4D', 'CERT'];

  const prefix = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : `P4D-${parts[0]}`;
  return `${prefix}-${suffix}`;
};

/**
 * Generates a candidate Roll Number such as P4D27-104829.
 * @returns {string}
 */
export const generateRollNumber = () => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `P4D27-${num}`;
};

/**
 * Formats completion date as dd/mm/yyyy (e.g. "29/12/2027").
 * @param {Date | string | number} [date]
 * @returns {string}
 */
export const formatCompletionDate = (date = new Date()) => {
  const validDate = toValidDate(date);
  const dd = String(validDate.getDate()).padStart(2, '0');
  const mm = String(validDate.getMonth() + 1).padStart(2, '0');
  const yyyy = validDate.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

/**
 * Formats completion time as 24-hour hh:mm (e.g. "14:05").
 * @param {Date | string | number} [date]
 * @returns {string}
 */
export const formatCompletionTime = (date = new Date()) => {
  const validDate = toValidDate(date);
  const hh = String(validDate.getHours()).padStart(2, '0');
  const mm = String(validDate.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
};
