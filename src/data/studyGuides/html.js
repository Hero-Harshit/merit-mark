export const htmlStudyGuide = {
  subjectId: 'html',
  subjectName: 'HTML',
  title: 'HTML5 & Semantic Markup',
  subtitle:
    'Semantic tags, forms, media, accessibility basics, and how browsers parse HTML.',
  estimatedReadMinutes: 18,
  overview:
    'HTML gives a web page its structure and meaning. Using the right tags (landmarks, labels, buttons, headings, and native form checks) helps browsers, screen readers, and search engines understand your page without extra hacks.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Document Structure, Semantic Landmarks & Core Elements',
      summary:
        'Understand standards-mode parsing, metadata inside <head>, logical heading hierarchies, void elements, and meaningful semantic landmarks.',
      keyConcepts: [
        {
          term: '<!DOCTYPE html> & Standards Mode',
          description:
            'Placed as the very first line of an HTML document, <!DOCTYPE html> instructs browsers to render in full HTML5 standards mode instead of legacy quirks mode.',
        },
        {
          term: 'Document Language & Character Encoding',
          description:
            'Setting lang="en" on <html> enables screen readers to select the right pronunciation profile, while <meta charset="UTF-8"> declared within the first 1024 bytes ensures consistent Unicode decoding.',
        },
        {
          term: 'Semantic Landmarks',
          description:
            'Elements such as <header>, <nav>, <main>, <article>, <section>, <aside>, and <footer> expose structural regions directly to the browser accessibility tree, unlike generic <div> or <span> wrappers.',
        },
        {
          term: 'Heading Hierarchy (<h1> to <h6>)',
          description:
            'Headings form an outline for assistive navigation. Levels should reflect nesting depth without skipping tiers purely for visual font sizing.',
        },
        {
          term: 'Void Elements vs. Normal Elements',
          description:
            'Void elements such as <meta>, <link>, <img>, <br>, <hr>, and <input> cannot contain child nodes and never have closing tags.',
        },
      ],
      codeExamples: [
        {
          title: 'Semantic Document Skeleton',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0"
    />
    <title>My First Study Page</title>
  </head>
  <body>
    <header>
      <nav aria-label="Primary">
        <a href="#overview">Overview</a>
        <a href="#notes">Notes</a>
      </nav>
    </header>
    <main id="overview">
      <article>
        <h1>Semantic HTML Basics</h1>
        <p>Clear tags help both users and browsers.</p>
      </article>
    </main>
    <footer>
      <p>Built with clean HTML.</p>
    </footer>
  </body>
</html>`,
          note: 'Only one visible <main> landmark should be active at a time, and <nav> elements benefit from an aria-label when multiple navigation regions exist.',
        },
        {
          title: 'Accessible Figures & Safe External Links',
          code: `<figure>
  <img
    src="/diagrams/dom-tree.png"
    alt="Tree diagram of html, head, and body nodes"
    width="720"
    height="400"
  />
  <figcaption>Figure 1: HTML5 DOM hierarchy.</figcaption>
</figure>

<p>
  Read the
  <a
    href="https://html.spec.whatwg.org/"
    target="_blank"
    rel="noopener noreferrer"
  >
    WHATWG HTML Standard
  </a>
  for element rules.
</p>`,
          note: 'Provide descriptive alt text for informative images, alt="" for purely decorative graphics, and explicit width/height attributes to prevent cumulative layout shift.',
        },
      ],
      bestPractices: [
        'Use <button type="button"> for in-page actions and <a href="..."> exclusively for navigation.',
        'Include a <meta name="viewport" content="width=device-width, initial-scale=1.0"> tag so mobile viewports render at CSS pixel scale.',
        'Prefer <article> for self-contained syndicatable content and <section> only when the block has a natural heading.',
        'Reserve <em> and <strong> for semantic stress or importance rather than styling italics or bold text.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Accessible Forms, Data Tables & Responsive Media',
      summary:
        'Build robust user-input workflows with native constraint validation, structured tabular markup, and bandwidth-aware media elements.',
      keyConcepts: [
        {
          term: 'Explicit Label Association',
          description:
            'Connecting <label for="field-id"> to an input with a matching id enlarges the clickable hit area and guarantees screen readers announce the field purpose.',
        },
        {
          term: 'Fieldset & Legend Grouping',
          description:
            'Radio groups, checkboxes, and multi-part address blocks should be wrapped in <fieldset> with a <legend> so assistive software announces the shared group context.',
        },
        {
          term: 'HTML5 Constraint Validation',
          description:
            'Attributes such as required, minlength, maxlength, min, max, step, and pattern trigger built-in browser validation and expose the Constraint Validation API without custom scripts.',
        },
        {
          term: 'Semantic Table Scopes',
          description:
            'Using <caption>, <thead>, <tbody>, and <th scope="col"> or <th scope="row"> lets screen readers pair every data cell <td> with its column and row headers.',
        },
        {
          term: 'Responsive Images (<picture>, srcset, sizes)',
          description:
            'srcset lets browsers choose the best resolution candidate while <picture> with <source media="..."> enables art direction and modern format fallbacks (AVIF/WebP).',
        },
      ],
      codeExamples: [
        {
          title: 'Validated Form with Fieldset & Autocomplete',
          code: `<form action="/submit-registration" method="post">
  <fieldset>
    <legend>Candidate Details</legend>

    <label for="candidate-name">Full Name</label>
    <input
      id="candidate-name"
      name="fullName"
      type="text"
      required
      minlength="2"
      autocomplete="name"
    />

    <label for="candidate-email">Email Address</label>
    <input
      id="candidate-email"
      name="email"
      type="email"
      required
      autocomplete="email"
    />
  </fieldset>

  <button type="submit">Continue</button>
</form>`,
          note: 'Adding novalidate on <form> suppresses native browser popups when a custom accessible validation summary is rendered via JavaScript.',
        },
        {
          title: 'Accessible Data Table & Art-Directed Picture',
          code: `<table>
  <caption>Module Weighting Breakdown</caption>
  <thead>
    <tr>
      <th scope="col">Tier</th>
      <th scope="col">Questions</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Foundation</th>
      <td>10</td>
    </tr>
    <tr>
      <th scope="row">Advanced</th>
      <td>10</td>
    </tr>
  </tbody>
</table>

<picture>
  <source
    srcset="hero-wide.avif"
    type="image/avif"
    media="(min-width: 768px)"
  />
  <img
    src="hero-compact.jpg"
    alt="Student studying at desk"
    loading="lazy"
    decoding="async"
  />
</picture>`,
          note: 'The <img> inside <picture> is mandatory; it provides the fallback source and carries the alt text and layout attributes.',
        },
      ],
      bestPractices: [
        'Use method="post" with enctype="multipart/form-data" whenever a form includes <input type="file">.',
        'Never rely on placeholder text as a substitute for a visible <label>.',
        'Include <track kind="captions" srclang="en" label="English" default> inside <video> elements for accessible spoken audio.',
        'Specify autocomplete tokens (e.g., name, email, organization) to assist password managers and autofill tools.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'WAI-ARIA, Native Dialogs, Shadow DOM & Script Execution',
      summary:
        'Apply advanced accessibility patterns, native top-layer elements, declarative templates, security sandboxing, and critical rendering-path script controls.',
      keyConcepts: [
        {
          term: 'First Rule of ARIA',
          description:
            'Always prefer a native HTML element with built-in keyboard behavior and semantics (such as <button> or <dialog>) before adding role="..." and ARIA state attributes.',
        },
        {
          term: 'Live Regions (aria-live)',
          description:
            'aria-live="polite" announces dynamic status updates when the user is idle, whereas aria-live="assertive" interrupts speech immediately for critical alerts.',
        },
        {
          term: 'Native <dialog> & inert Attribute',
          description:
            'Calling dialog.showModal() promotes the element to the browser top layer, handles Escape dismissal, and traps focus. Adding inert to background containers prevents keyboard and pointer interaction.',
        },
        {
          term: 'Script Loading: defer vs. async vs. module',
          description:
            'Classic <script> pauses HTML parsing. async downloads in parallel and executes immediately upon arrival (out of order). defer downloads in parallel and executes in document order right before DOMContentLoaded; type="module" behaves as deferred by default.',
        },
        {
          term: '<template> & Declarative Shadow DOM',
          description:
            'Content inside <template> is parsed into an inert DocumentFragment until cloned. Placing <template shadowrootmode="open"> inside a host attaches an encapsulated shadow tree during initial HTML parsing.',
        },
      ],
      codeExamples: [
        {
          title: 'Native Modal Dialog & Live Status Region',
          code: `<div id="status-banner" role="status" aria-live="polite"></div>

<dialog id="confirm-dialog" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm Final Submission</h2>
  <p>Once submitted, responses cannot be modified.</p>
  <form method="dialog">
    <button value="cancel">Return</button>
    <button value="confirm">Submit</button>
  </form>
</dialog>`,
          note: 'A <form method="dialog"> inside <dialog> closes the dialog automatically on submit and assigns the clicked button value to dialog.returnValue.',
        },
        {
          title: 'Critical Rendering Path Script & Sandbox Attributes',
          code: `<head>
  <link rel="canonical" href="https://example.org/html" />
  <script src="/scripts/analytics.js" async></script>
  <script src="/scripts/app-init.js" defer></script>
  <script type="module" src="/scripts/main.mjs"></script>
</head>

<iframe
  title="Isolated Code Preview"
  src="https://sandbox.example.org/embed"
  sandbox="allow-scripts"
  loading="lazy"
></iframe>`,
          note: 'Never combine allow-scripts and allow-same-origin in an untrusted iframe sandbox attribute, as the embedded page could then remove its own sandbox restriction.',
        },
      ],
      bestPractices: [
        'Use aria-labelledby when visible heading text already names a region or dialog, avoiding duplicate aria-label strings.',
        'Keep <script defer> for DOM-dependent classic scripts so HTML parsing finishes without blocking first paint.',
        'Combine <button popovertarget="menu-id"> with the popover attribute for lightweight non-modal overlays that support light dismiss.',
        'Sanitize any untrusted HTML outside iframe sandboxes; never inject raw user strings into innerHTML.',
      ],
    },
  ],
  quickReference: [
    {
      item: '<!DOCTYPE html>',
      syntax: '<!DOCTYPE html>',
      description: 'Triggers HTML5 standards rendering mode at the top of the document.',
    },
    {
      item: '<main>',
      syntax: '<main>...</main>',
      description: 'Marks the primary unique content landmark of the document body.',
    },
    {
      item: '<label for>',
      syntax: '<label for="id">Text</label>',
      description: 'Binds an accessible caption to a form control with a matching id.',
    },
    {
      item: '<th scope>',
      syntax: '<th scope="col|row">',
      description: 'Associates a table header cell with its column or row data cells.',
    },
    {
      item: '<picture>',
      syntax: '<picture><source ... /><img ... /></picture>',
      description: 'Provides responsive art direction and next-gen image format fallbacks.',
    },
    {
      item: '<dialog>',
      syntax: 'dialog.showModal()',
      description: 'Renders a native top-layer modal with Escape dismissal and focus trapping.',
    },
    {
      item: 'inert',
      syntax: '<div inert>...</div>',
      description: 'Excludes a subtree from focus, clicks, and the accessibility tree.',
    },
    {
      item: 'aria-live',
      syntax: 'aria-live="polite|assertive"',
      description: 'Controls how screen readers announce dynamic DOM text updates.',
    },
    {
      item: '<script defer>',
      syntax: '<script src="..." defer></script>',
      description: 'Downloads non-blocking and executes in order before DOMContentLoaded.',
    },
    {
      item: '<template>',
      syntax: '<template id="tpl">...</template>',
      description: 'Holds inert reusable DOM fragments until cloned via JavaScript.',
    },
  ],
};
