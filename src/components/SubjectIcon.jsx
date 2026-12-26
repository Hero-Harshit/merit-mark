import React from 'react';

/**
 * Recognizable, lightweight inline SVG symbols for each Merit Mark subject.
 * Keeps bundle size tiny with zero extra icon dependencies.
 */
const SubjectIcon = ({ subjectId, size = 16, style = {} }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
    style: { flexShrink: 0, display: 'block', ...style },
  };

  switch (subjectId) {
    case 'html':
      return (
        <svg {...common}>
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" fill="#e34f26" />
          <path d="M12 4.5v14.8l5.2-1.6L18.4 4.5H12z" fill="#ef652a" />
          <path
            d="M7.5 8h9l-.3 2.5H9.9l.2 2h5.9l-.5 4.4L12 18l-3.5-1.1-.2-2.4h2.1l.1 1 1.5.5 1.5-.5.2-1.5H8.1L7.5 8z"
            fill="#fff"
          />
        </svg>
      );

    case 'python':
      return (
        <svg {...common}>
          <path
            d="M11.9 3c-2.5 0-4.4.9-4.4 2.8V8h4.5v1H6.3C4.4 9 3 10.6 3 13s1.4 4 3.3 4H8v-2.1c0-1.9 1.6-3.4 3.6-3.4h4.2c1.4 0 2.5-1.1 2.5-2.5V5.8C18.3 3.9 15.5 3 11.9 3zm-2 1.8a.9.9 0 110 1.8.9.9 0 010-1.8z"
            fill="#3776ab"
          />
          <path
            d="M12.1 21c2.5 0 4.4-.9 4.4-2.8V16H12v-1h5.7c1.9 0 3.3-1.6 3.3-4s-1.4-4-3.3-4H16v2.1c0 1.9-1.6 3.4-3.6 3.4H8.2c-1.4 0-2.5 1.1-2.5 2.5v3.2C5.7 20.1 8.5 21 12.1 21zm2-1.8a.9.9 0 110-1.8.9.9 0 010 1.8z"
            fill="#ffd43b"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#0f766e" />
          <path
            d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
            stroke="#0f766e"
            strokeWidth="1.8"
            fill="#ccfbf1"
            fillOpacity="0.65"
          />
          <path
            d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
            stroke="#0f766e"
            strokeWidth="1.8"
            fill="#99f6e4"
            fillOpacity="0.55"
          />
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#0f766e" />
        </svg>
      );

    case 'git':
      return (
        <svg {...common}>
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="2.5"
            transform="rotate(45 12 12)"
            fill="#f05032"
          />
          <path
            d="M9.6 7.4l4.8 4.8M12 9.8v5.1"
            stroke="#fff"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="9.4" cy="7.2" r="1.4" fill="#fff" />
          <circle cx="14.6" cy="12.2" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.4" r="1.4" fill="#fff" />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#f7df1e" />
          <text
            x="19"
            y="18.2"
            textAnchor="end"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontWeight="800"
            fontSize="10.8"
            fill="#171a1f"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.1" fill="#087ea4" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.7" stroke="#087ea4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            stroke="#087ea4"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            stroke="#087ea4"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'css':
      return (
        <svg {...common}>
          <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" fill="#264de4" />
          <path d="M12 4.5v14.8l5.2-1.6L18.4 4.5H12z" fill="#2965f1" />
          <path
            d="M7.6 8h8.8l-.25 2.4H11.6l.15 1.8h4.2l-.5 4.4L12 17.8l-3.4-1.2-.2-2.2h2l.1 1 1.5.5 1.5-.5.2-1.4H8.2L7.6 8z"
            fill="#fff"
          />
        </svg>
      );

    case 'java':
      return (
        <svg {...common}>
          <path
            d="M9.5 3.5c1.1 1.4-.9 2.3.1 3.7M13.2 2.8c1.1 1.4-.9 2.3.1 3.7"
            stroke="#e11d48"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5.5 10h10.5v4.5A4.5 4.5 0 0111.5 19H10a4.5 4.5 0 01-4.5-4.5V10z"
            fill="#1d4ed8"
          />
          <path
            d="M16 11h1.5a2.2 2.2 0 010 4.4H16"
            stroke="#1d4ed8"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M5 20.5h12.5"
            stroke="#e11d48"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'os':
      return (
        <svg {...common}>
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="#334155" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="#94a3b8" />
          <path
            d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"
            stroke="#475569"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'networks':
      return (
        <svg {...common}>
          <path
            d="M12 6.2L6.2 16.5M12 6.2l5.8 10.3M6.2 16.5h11.6"
            stroke="#0d9488"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="5.5" r="2.7" fill="#0f766e" />
          <circle cx="5.8" cy="17" r="2.7" fill="#14b8a6" />
          <circle cx="18.2" cy="17" r="2.7" fill="#14b8a6" />
        </svg>
      );

    case 'cloud':
      return (
        <svg {...common}>
          <path
            d="M7 18h10.2a4.2 4.2 0 00.6-8.36A5.6 5.6 0 007.1 8.5 3.8 3.8 0 007 18z"
            fill="#0284c7"
          />
          <path
            d="M8.5 15.2h7.2"
            stroke="#e0f2fe"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'node':
      return (
        <svg {...common}>
          <path
            d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z"
            fill="#339933"
          />
          <text
            x="12"
            y="15.3"
            textAnchor="middle"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontWeight="800"
            fontSize="8.8"
            fill="#ffffff"
          >
            JS
          </text>
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="5" fill="var(--mm-accent)" />
        </svg>
      );
  }
};

export default SubjectIcon;
