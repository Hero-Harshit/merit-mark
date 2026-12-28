import React from 'react';

const TOKEN_RE = /(``(?:[^`]|`(?!`))+?``|`[^`]+`|\*\*[^*\n]+\*\*)/g;

/**
 * Renders plain prose while converting inline backtick spans (including CommonMark
 * double-backtick spans such as `` `Score: ${score}` ``) into <code> and **bold**
 * spans into <strong>. Literal text without markers is untouched.
 */
const InlineText = ({ text }) => {
  if (typeof text !== 'string' || !text) return null;
  if (!text.includes('`') && !text.includes('**')) return text;

  const parts = text.split(TOKEN_RE);
  return parts.map((part, idx) => {
    if (part.length >= 5 && part.startsWith('``') && part.endsWith('``')) {
      let inner = part.slice(2, -2);
      if (
        inner.length >= 2 &&
        inner.startsWith(' ') &&
        inner.endsWith(' ') &&
        inner.trim().length > 0
      ) {
        inner = inner.slice(1, -1);
      }
      return <code key={idx}>{inner}</code>;
    }
    if (part.length >= 2 && part.startsWith('`') && part.endsWith('`')) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.length >= 4 && part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

export default InlineText;
