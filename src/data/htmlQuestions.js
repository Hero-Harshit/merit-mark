// Dummy question bank for HTML5 Fundamentals (MM-HTML-101)
// Organized into 3 CBT sections (10 dummy questions per section)

export const htmlSections = [
  { id: 'SEC-A', label: 'Section A: Document & Semantics', shortLabel: 'Sec A: Semantics' },
  { id: 'SEC-B', label: 'Section B: Forms & Multimedia', shortLabel: 'Sec B: Forms & Media' },
  { id: 'SEC-C', label: 'Section C: Tables, Links & Accessibility', shortLabel: 'Sec C: Tables & A11y' },
];

const dummyQuestionSpecs = [
  // Section A (1-10)
  { sectionId: 'SEC-A', topic: 'HTML5 Doctype', prompt: '[Dummy Q1] Sample question testing HTML5 <!DOCTYPE html> declaration purpose.' },
  { sectionId: 'SEC-A', topic: 'Head Metadata', prompt: '[Dummy Q2] Sample question on <meta charset="UTF-8"> and viewport configuration.' },
  { sectionId: 'SEC-A', topic: 'Title Element', prompt: '[Dummy Q3] Sample question on defining the browser tab title via <title>.' },
  { sectionId: 'SEC-A', topic: 'Semantic Header', prompt: '[Dummy Q4] Sample question on structuring page introductions using <header>.' },
  { sectionId: 'SEC-A', topic: 'Main Landmark', prompt: '[Dummy Q5] Sample question on placing primary unique content inside <main>.' },
  { sectionId: 'SEC-A', topic: 'Navigation Block', prompt: '[Dummy Q6] Sample question on grouping primary site links inside <nav>.' },
  { sectionId: 'SEC-A', topic: 'Article vs Section', prompt: '[Dummy Q7] Sample question distinguishing standalone <article> from <section>.' },
  { sectionId: 'SEC-A', topic: 'Heading Hierarchy', prompt: '[Dummy Q8] Sample question on sequential heading levels from <h1> to <h6>.' },
  { sectionId: 'SEC-A', topic: 'Semantic Text', prompt: '[Dummy Q9] Sample question on using <strong> and <em> for semantic importance.' },
  { sectionId: 'SEC-A', topic: 'Document Footer', prompt: '[Dummy Q10] Sample question on authoring copyright and metadata inside <footer>.' },

  // Section B (11-20)
  { sectionId: 'SEC-B', topic: 'Form Attributes', prompt: '[Dummy Q11] Sample question on <form> action and method (GET vs POST) attributes.' },
  { sectionId: 'SEC-B', topic: 'Input Types', prompt: '[Dummy Q12] Sample question on HTML5 input types such as email, number, and date.' },
  { sectionId: 'SEC-B', topic: 'Label Binding', prompt: '[Dummy Q13] Sample question on pairing <label for="..."> with form control IDs.' },
  { sectionId: 'SEC-B', topic: 'Native Validation', prompt: '[Dummy Q14] Sample question on required, pattern, and minlength validation rules.' },
  { sectionId: 'SEC-B', topic: 'Select & Option', prompt: '[Dummy Q15] Sample question on dropdown menus using <select> and <optgroup>.' },
  { sectionId: 'SEC-B', topic: 'Fieldset & Legend', prompt: '[Dummy Q16] Sample question on grouping related form inputs with <fieldset>.' },
  { sectionId: 'SEC-B', topic: 'Image Attributes', prompt: '[Dummy Q17] Sample question on <img> src, alt, width, and loading="lazy".' },
  { sectionId: 'SEC-B', topic: 'Picture Element', prompt: '[Dummy Q18] Sample question on responsive art direction with <picture> and srcset.' },
  { sectionId: 'SEC-B', topic: 'Video Embedding', prompt: '[Dummy Q19] Sample question on <video controls> and nested <source> fallbacks.' },
  { sectionId: 'SEC-B', topic: 'Audio Playback', prompt: '[Dummy Q20] Sample question on embedding audio tracks using <audio> elements.' },

  // Section C (21-30)
  { sectionId: 'SEC-C', topic: 'Anchor Links', prompt: '[Dummy Q21] Sample question on creating internal and external <a href> links.' },
  { sectionId: 'SEC-C', topic: 'Link Security', prompt: '[Dummy Q22] Sample question on using rel="noopener noreferrer" with target="_blank".' },
  { sectionId: 'SEC-C', topic: 'Ordered Lists', prompt: '[Dummy Q23] Sample question on semantic <ol>, <ul>, and description lists <dl>.' },
  { sectionId: 'SEC-C', topic: 'Table Structure', prompt: '[Dummy Q24] Sample question on organizing tabular data with <thead> and <tbody>.' },
  { sectionId: 'SEC-C', topic: 'Table Headers', prompt: '[Dummy Q25] Sample question on using <th scope="col"> and <caption> in tables.' },
  { sectionId: 'SEC-C', topic: 'Cell Spanning', prompt: '[Dummy Q26] Sample question on merging table cells using colspan and rowspan.' },
  { sectionId: 'SEC-C', topic: 'Alt Text Rules', prompt: '[Dummy Q27] Sample question on writing meaningful vs empty alt="" attributes.' },
  { sectionId: 'SEC-C', topic: 'ARIA Landmarks', prompt: '[Dummy Q28] Sample question on aria-label and aria-describedby attributes.' },
  { sectionId: 'SEC-C', topic: 'Keyboard Focus', prompt: '[Dummy Q29] Sample question on native focus order and tabindex behavior.' },
  { sectionId: 'SEC-C', topic: 'Button vs Link', prompt: '[Dummy Q30] Sample question on choosing <button> for actions vs <a> for navigation.' },
];

export const htmlQuestions = dummyQuestionSpecs.map((spec, index) => {
  const num = index + 1;
  const correctIndex = index % 4; // Vary correct option across A, B, C, D
  const optionLabels = [
    `Dummy Option A — ${spec.topic}`,
    `Dummy Option B — ${spec.topic}`,
    `Dummy Option C — ${spec.topic}`,
    `Dummy Option D — ${spec.topic}`,
  ];
  optionLabels[correctIndex] = `${optionLabels[correctIndex]} (Correct Sample)`;

  return {
    id: num,
    sectionId: spec.sectionId,
    topic: spec.topic,
    question: `${spec.prompt} Select the marked dummy option to score +1 mark.`,
    options: optionLabels,
    correctAnswer: optionLabels[correctIndex],
  };
});
