export const certifications = [
  {
    id: 'html-fundamentals',
    code: 'MM-HTML-101',
    title: 'HTML5 Fundamentals & Web Markup',
    category: 'Web & Markup',
    level: 'Foundation / Paper I',
    status: 'LIVE',
    description:
      'Standardized Computer-Based Test covering HTML5 document architecture, semantic landmarks, accessible forms, multimedia embedding, and structured data tables.',
    questionCount: 30,
    durationMinutes: 45,
    passMark: 50,
    markingScheme: '+1 Mark per Correct Answer • No Negative Marking',
    path: '/assessment/html',
    coursePath: '/course/html',
    sections: [
      {
        id: 'SEC-A',
        name: 'Section A: Document & Semantics',
        questionCount: 10,
        weightage: '33.3%',
        topics: [
          'HTML5 <!DOCTYPE html> & root metadata (<head>, <meta>, <title>)',
          'Semantic landmarks (<header>, <nav>, <main>, <article>, <section>, <footer>)',
          'Heading hierarchy (<h1>–<h6>), text formatting, and document outline',
        ],
        quickNotes: [
          'Always declare <!DOCTYPE html> at line 1 to enforce standards mode.',
          'Use <main> once per page for primary content and <nav> for major navigation blocks.',
          'Prefer <strong> and <em> for semantic emphasis over presentational <b> and <i>.',
        ],
      },
      {
        id: 'SEC-B',
        name: 'Section B: Forms & Multimedia',
        questionCount: 10,
        weightage: '33.3%',
        topics: [
          'Form controls (<form>, <input> types, <select>, <textarea>, <button>)',
          'Native HTML5 validation (required, pattern, min, max, type="email")',
          'Responsive images (<img>, srcset, <picture>) and <audio>/<video> elements',
        ],
        quickNotes: [
          'Bind <label for="id"> to every form input to improve usability and screen-reader support.',
          'Always provide descriptive alt text on <img> tags (or alt="" for purely decorative images).',
          'Use <source> inside <video> and <audio> for cross-browser media fallback.',
        ],
      },
      {
        id: 'SEC-C',
        name: 'Section C: Tables, Links & Accessibility',
        questionCount: 10,
        weightage: '33.3%',
        topics: [
          'Hyperlinks (<a href>, target="_blank", rel="noopener noreferrer", anchor links)',
          'Data tables (<table>, <thead>, <tbody>, <th scope="col|row">, <caption>)',
          'ARIA roles, tabindex, keyboard navigation, and WCAG basics',
        ],
        quickNotes: [
          'Use rel="noopener noreferrer" whenever opening external links with target="_blank".',
          'Add scope="col" or scope="row" to <th> cells so assistive tools map table headers accurately.',
          'Prefer native HTML elements (<button>, <a>) before adding custom ARIA role attributes.',
        ],
      },
    ],
  },
];

export const categories = [
  'All Examinations',
  'Web & Markup',
  'Programming',
  'Data Science',
  'UI & Accessibility',
];
