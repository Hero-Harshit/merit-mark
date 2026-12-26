export const htmlQuestions = [
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Document Structure',
    question: 'What is the primary purpose of placing <!DOCTYPE html> as the very first line of an HTML document?',
    options: [
      'It links an external CSS reset stylesheet automatically',
      'It instructs the browser to render the page in standards mode rather than quirks mode',
      'It declares that the server uses HTTP/2 for transport',
      'It imports the HTML5 Web Components polyfill'
    ],
    correctAnswer: 'It instructs the browser to render the page in standards mode rather than quirks mode',
    explanation: 'The HTML5 doctype declaration ensures browsers use standards-compliant layout and parsing rules instead of legacy quirks mode.'
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Accessibility & Metadata',
    question: 'Why should the root <html> element include a valid lang attribute such as lang="en"?',
    options: [
      'It forces the browser to translate page text into the user language automatically',
      'It enables CSS flexbox and grid layouts to work properly',
      'It helps screen readers select the correct pronunciation rules and assists search engines',
      'It restricts form inputs to ASCII characters only'
    ],
    correctAnswer: 'It helps screen readers select the correct pronunciation rules and assists search engines',
    explanation: 'Assistive technologies rely on the lang attribute to choose the right voice profile and pronunciation engine, while browsers and search engines use it for language detection.'
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Document Head',
    question: 'Where should <meta charset="UTF-8"> be placed inside an HTML document?',
    options: [
      'At the bottom of <body> right before </body>',
      'Inside a <header> landmark element',
      'Directly above <!DOCTYPE html>',
      'Inside <head>, as early as possible within the first 1024 bytes'
    ],
    correctAnswer: 'Inside <head>, as early as possible within the first 1024 bytes',
    explanation: 'Placing <meta charset="UTF-8"> early in <head> ensures the HTML parser identifies the character encoding before encountering non-ASCII text or <title> content.'
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Semantic Landmarks',
    question: 'Which HTML element represents the dominant, unique content of the <body> and excludes repeated site-wide navigation or footers?',
    options: [
      '<main>',
      '<article>',
      '<aside>',
      '<section>'
    ],
    correctAnswer: '<main>',
    explanation: 'The <main> landmark encloses the primary content specific to the current document, allowing screen reader users to skip repeated headers and navigation.'
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Images & Accessibility',
    question: 'How should the alt attribute be written on a purely decorative <img> that conveys no information?',
    options: [
      'Omit the alt attribute completely',
      'Set alt="decorative image"',
      'Set alt="" (an empty string)',
      'Replace alt with title="decoration"'
    ],
    correctAnswer: 'Set alt="" (an empty string)',
    explanation: 'Setting alt="" signals to screen readers that the image is decorative and should be skipped, whereas omitting alt often causes the file name to be read aloud.'
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Forms & Labels',
    question: 'Which attribute on <label> explicitly binds it to an <input> element with a matching id?',
    options: [
      'for',
      'name',
      'target',
      'aria-controls'
    ],
    correctAnswer: 'for',
    explanation: 'Matching <label for="email"> with <input id="email"> associates the accessible name with the input and expands the clickable hit area to the label.'
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Lists',
    question: 'Which HTML element is semantically appropriate for a numbered sequence of recipe steps where order matters?',
    options: [
      '<ul>',
      '<dl>',
      '<menu>',
      '<ol>'
    ],
    correctAnswer: '<ol>',
    explanation: 'The <ol> (ordered list) element conveys that item sequence is meaningful, whereas <ul> represents an unordered collection.'
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Hyperlinks',
    question: 'When creating an anchor link that opens an external URL in a new tab with target="_blank", which rel token prevents the new page from accessing window.opener?',
    options: [
      'rel="nofollow"',
      'rel="noopener"',
      'rel="canonical"',
      'rel="prefetch"'
    ],
    correctAnswer: 'rel="noopener"',
    explanation: 'rel="noopener" ensures window.opener is null in the newly opened browsing context, protecting the originating page from reverse tabnabbing.'
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Tables',
    question: 'In an HTML data table, which element defines a header cell for a row or column?',
    options: [
      '<td>',
      '<thead>',
      '<th>',
      '<caption>'
    ],
    correctAnswer: '<th>',
    explanation: '<th> marks a table header cell (commonly paired with scope="col" or scope="row"), while <td> marks standard data cells.'
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Headings & Semantics',
    question: 'What is the recommended practice when structuring headings (<h1> through <h6>) in an HTML page?',
    options: [
      'Follow a logical hierarchical order without skipping levels unnecessarily',
      'Choose heading levels solely by the font size you want to display',
      'Place all headings inside <head> for SEO indexing',
      'Use multiple <h1> tags inside every <li> element'
    ],
    correctAnswer: 'Follow a logical hierarchical order without skipping levels unnecessarily',
    explanation: 'Screen reader users navigate documents via heading outlines; sequential heading levels communicate clear document structure, while visual size is handled with CSS.'
  },
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Forms & Buttons',
    question: 'What happens when a <button> element without an explicit type attribute is clicked inside a <form>?',
    codeSnippet: '<form action="/save">\n  <input name="title" required>\n  <button>Cancel</button>\n</form>',
    options: [
      'Nothing happens because buttons default to type="button"',
      'It clears all form inputs via an implicit reset action',
      'The browser throws a console warning and ignores the click',
      'It acts as type="submit" and triggers form validation and submission'
    ],
    correctAnswer: 'It acts as type="submit" and triggers form validation and submission',
    explanation: 'Per the HTML specification, the missing-value default for <button type> is "submit". Non-submitting buttons inside forms must explicitly declare type="button".'
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Script Loading',
    question: 'How do two external scripts loaded with <script defer> behave relative to HTML parsing and each other?',
    options: [
      'They pause HTML parsing immediately during download and run in whichever order they finish downloading',
      'They download in parallel with HTML parsing and execute in document order right before DOMContentLoaded',
      'They execute only after the window load event has completed',
      'They execute synchronously inside a separate Web Worker thread'
    ],
    correctAnswer: 'They download in parallel with HTML parsing and execute in document order right before DOMContentLoaded',
    explanation: 'Unlike async scripts, deferred scripts preserve document order and execute after HTML parsing finishes, just before DOMContentLoaded fires.'
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Responsive Images',
    question: 'Inside a <picture> element, what role does the child <img> element serve?',
    codeSnippet: '<picture>\n  <source srcset="hero.avif" type="image/avif">\n  <source srcset="hero.webp" type="image/webp">\n  <img src="hero.jpg" alt="Mountain ridge at sunrise">\n</picture>',
    options: [
      'It acts as the fallback source and the actual rendered element carrying alt and styling',
      'It is ignored if any <source> element exists',
      'It only downloads if JavaScript is disabled',
      'It preloads all <source> candidates simultaneously'
    ],
    correctAnswer: 'It acts as the fallback source and the actual rendered element carrying alt and styling',
    explanation: '<picture> itself renders nothing visually; the browser selects a matching <source> (or falls back to img.src) and displays it inside the <img> element.'
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Form Controls',
    question: 'How do multiple <input type="radio"> controls form a mutually exclusive group in HTML?',
    options: [
      'By sharing the same id attribute',
      'By sharing the same class attribute',
      'By sharing the same name attribute within the same form owner',
      'By wrapping each radio input in its own <label>'
    ],
    correctAnswer: 'By sharing the same name attribute within the same form owner',
    explanation: 'Radio buttons belong to the same radio button group when they share an identical name attribute and form owner (or document tree when unassociated).'
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Native Dialogs',
    question: 'What distinguishes dialog.showModal() from dialog.show() on a native <dialog> element?',
    options: [
      'show() requires aria-modal="true" to become visible',
      'show() automatically submits any nested <form> after 5 seconds',
      'showModal() removes the element from the DOM when closed',
      'showModal() renders the dialog in the top layer, activates ::backdrop, and makes background content inert'
    ],
    correctAnswer: 'showModal() renders the dialog in the top layer, activates ::backdrop, and makes background content inert',
    explanation: 'Calling showModal() places the dialog in the browser top layer above all z-index contexts, enables ::backdrop styling, traps interaction, and closes on Escape.'
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Keyboard Focus',
    question: 'What is the effect of setting tabindex="-1" on a non-interactive element such as a <div> or heading?',
    options: [
      'It inserts the element first in the keyboard Tab order',
      'It excludes the element from sequential Tab navigation while allowing programmatic .focus()',
      'It hides the element from screen readers completely',
      'It disables all click event listeners inside the element'
    ],
    correctAnswer: 'It excludes the element from sequential Tab navigation while allowing programmatic .focus()',
    explanation: 'Negative tabindex values keep elements out of the natural Tab sequence while permitting scripts (e.g., skip links or modal focus management) to call element.focus().'
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Constraint Validation',
    question: 'Which attribute on a submit <button> bypasses HTML constraint validation (such as required or pattern) only when that specific button submits the form?',
    options: [
      'formnovalidate',
      'novalidate',
      'data-skip-validate',
      'autocomplete="off"'
    ],
    correctAnswer: 'formnovalidate',
    explanation: 'novalidate belongs on <form> to disable validation for the whole form, whereas formnovalidate goes on an individual submit button (such as "Save Draft").'
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'ARIA Live Regions',
    question: 'When should aria-live="polite" be preferred over aria-live="assertive" for dynamic status updates?',
    options: [
      'When the update must immediately interrupt whatever the screen reader is currently speaking',
      'When replacing the document <title>',
      'When the element is hidden with display: none',
      'When the status message is helpful but non-urgent, so it waits until the user pauses or speech finishes'
    ],
    correctAnswer: 'When the status message is helpful but non-urgent, so it waits until the user pauses or speech finishes',
    explanation: 'aria-live="polite" queues announcements until the screen reader finishes its current utterance, preventing disruptive interruptions during normal reading.'
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'HTML Templates',
    question: 'How does the browser treat markup placed inside a <template> element during initial page load?',
    options: [
      'It renders it invisibly using visibility: hidden and executes embedded scripts immediately',
      'It ignores the HTML syntax inside <template> until JavaScript calls eval()',
      'It parses it into an inert DocumentFragment without rendering, fetching images, or running scripts until cloned',
      'It sends the contents to a Service Worker cache automatically'
    ],
    correctAnswer: 'It parses it into an inert DocumentFragment without rendering, fetching images, or running scripts until cloned',
    explanation: 'Content inside <template> lives in an inert document fragment (template.content) so resources do not load and scripts do not run until inserted into an active document.'
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Responsive Image Descriptors',
    question: 'When using srcset with width descriptors (e.g., 400w, 800w) on an <img>, why is the sizes attribute important?',
    codeSnippet: '<img\n  src="card-400.jpg"\n  srcset="card-400.jpg 400w, card-800.jpg 800w"\n  sizes="(max-width: 600px) 100vw, 400px"\n  alt="Product preview">',
    options: [
      'It crops the downloaded image file on the client GPU',
      'It tells the preload scanner the intended CSS layout width before external stylesheets finish loading',
      'It sets the intrinsic aspect-ratio CSS property automatically',
      'It forces the browser to download the largest candidate on high-latency networks'
    ],
    correctAnswer: 'It tells the preload scanner the intended CSS layout width before external stylesheets finish loading',
    explanation: 'The browser preload scanner parses <img> tags before CSS layout runs; sizes informs it of the slot width so it can multiply by devicePixelRatio and pick the optimal w-descriptor source.'
  },
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'HTML5 Parser Internals',
    question: 'According to the WHATWG HTML tree construction rules, what happens in the resulting DOM when a misnested formatting element appears directly inside a <table> outside any cell?',
    codeSnippet: '<table>\n  <b><tr><td>Cell</td></tr></b>\n</table>',
    options: [
      'The <b> element is foster-parented immediately before the <table> element in the DOM',
      'The parser silently discards the <b> element and its closing tag',
      'The parser inserts an implicit <tbody> around <b> and keeps <b> inside <table>',
      'The browser aborts parsing at <b> and throws a SyntaxError'
    ],
    correctAnswer: 'The <b> element is foster-parented immediately before the <table> element in the DOM',
    explanation: 'In the "in table" insertion mode, unexpected non-table content triggers foster parenting: nodes are inserted into the element before the <table> in its parent, rather than inside <table>.'
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Foreign Content Parsing',
    question: 'In an HTML5 document (text/html), what happens when the parser encounters a <div> start tag directly inside an <svg> element (without <foreignObject>)?',
    codeSnippet: '<svg width="100" height="100">\n  <circle cx="50" cy="50" r="20" />\n  <div>Label</div>\n</svg>',
    options: [
      'The <div> is created in the SVG namespace as a child of <svg>',
      'Everything after <circle> is ignored until </svg>',
      'The browser renders the <div> as HTML text centered at (0, 0) inside the SVG viewport',
      'The parser treats <div> as a parse error, pops elements out of the SVG namespace, and inserts <div> in the HTML namespace as a sibling after <svg>'
    ],
    correctAnswer: 'The parser treats <div> as a parse error, pops elements out of the SVG namespace, and inserts <div> in the HTML namespace as a sibling after <svg>',
    explanation: 'In the "in foreign content" mode, HTML breakout tags such as <div>, <p>, and <span> pop the stack of open elements back to an HTML integration point (or out of <svg>) before inserting in the HTML namespace.'
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Shadow DOM & Slots',
    question: 'When does a Shadow DOM <slot> render its own fallback children in the composed tree?',
    codeSnippet: '<my-card>\n  \n</my-card>\n<!-- Shadow DOM: <slot><span>Default</span></slot> -->',
    options: [
      'Whenever the host element has zero child Elements, even if whitespace text nodes are present',
      'Only when the slot has zero assigned nodes (so even a whitespace text node targeting the default slot suppresses fallback)',
      'Always, because fallback content renders behind slotted nodes',
      'Only when slot.assignedElements() returns an array of length 1'
    ],
    correctAnswer: 'Only when the slot has zero assigned nodes (so even a whitespace text node targeting the default slot suppresses fallback)',
    explanation: 'Slot fallback content is used only when the slot assigned nodes list is empty. Light DOM whitespace or comment-adjacent text nodes assigned to an unnamed default slot count as assigned nodes and suppress fallback.'
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Inertness vs ARIA Hiding',
    question: 'How does the HTML inert attribute fundamentally differ from aria-hidden="true" on a container holding buttons and text?',
    options: [
      'inert hides elements visually with opacity: 0, while aria-hidden="true" sets display: none',
      'aria-hidden="true" disables form submission, whereas inert only blocks mouse clicks',
      'inert blocks pointer events, focus, text selection, find-in-page, and accessibility tree exposure, whereas aria-hidden="true" only hides from the accessibility tree while leaving elements focusable',
      'They are identical aliases in modern browsers'
    ],
    correctAnswer: 'inert blocks pointer events, focus, text selection, find-in-page, and accessibility tree exposure, whereas aria-hidden="true" only hides from the accessibility tree while leaving elements focusable',
    explanation: 'Using aria-hidden="true" on containers with focusable controls creates an accessibility trap where keyboard users can tab onto invisible/unannounced controls; inert disables user interaction and focus entirely.'
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'HTML vs XML Parsing',
    question: 'When JavaScript is enabled in a browser parsing a text/html document, how does the HTML parser tokenize the contents inside <noscript>?',
    options: [
      'It switches to RAWTEXT state, treating everything inside <noscript> as literal text characters rather than child DOM elements',
      'It parses child elements into DOM nodes and hides them via the user-agent stylesheet',
      'It executes inline <script> elements found inside <noscript>',
      'It omits the <noscript> element from the DOM completely'
    ],
    correctAnswer: 'It switches to RAWTEXT state, treating everything inside <noscript> as literal text characters rather than child DOM elements',
    explanation: 'In HTML syntax with scripting enabled, <noscript> content is tokenized as RAWTEXT (a single text node), so tags like <img> or <link> inside it are not parsed into elements and never trigger network fetches.'
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Resource Preloading & CORS',
    question: 'Why does <link rel="preload" as="font" href="/font.woff2" type="font/woff2"> without a crossorigin attribute frequently cause the browser to download the font twice?',
    options: [
      'Browsers ignore rel="preload" unless media="all" is also present',
      '@font-face always fetches fonts in CORS mode, so a preload without crossorigin uses a mismatched credentials mode and misses the cache',
      'WOFF2 files cannot be preloaded because they require a stylesheet MIME type',
      'Preload requests are automatically cancelled once DOMContentLoaded fires'
    ],
    correctAnswer: '@font-face always fetches fonts in CORS mode, so a preload without crossorigin uses a mismatched credentials mode and misses the cache',
    explanation: 'Even for same-origin fonts, CSS @font-face fetches in anonymous CORS mode. Omitting crossorigin on the preload link triggers a non-CORS fetch whose cache entry cannot satisfy the CORS @font-face request.'
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Custom Elements Lifecycle',
    question: 'Per the HTML Custom Elements specification, which operation is disallowed inside a custom element constructor() and may throw a DOMException when the HTML parser upgrades or creates the element?',
    options: [
      'Calling super() and initializing private class fields',
      'Attaching a ShadowRoot via this.attachShadow({ mode: "open" })',
      'Binding event listeners to this',
      'Inspecting attributes or inserting child nodes or attributes on the element'
    ],
    correctAnswer: 'Inspecting attributes or inserting child nodes or attributes on the element',
    explanation: 'The spec forbids reading/mutating attributes or children in constructor() (for example, document.createElement() throws NotSupportedError if the constructor adds attributes or children); DOM work belongs in connectedCallback().'
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Form-Associated Custom Elements',
    question: 'When implementing a form-associated custom element using ElementInternals, what happens if you call internals.setValidity({ valueMissing: true }) without passing a non-empty validation message as the second argument?',
    options: [
      'The browser uses the default localized "Please fill out this field" message',
      'The element remains valid until form.submit() is invoked',
      'It throws a TypeError because a non-empty message is required whenever any validity flag is true',
      'It silently sets customError to true instead'
    ],
    correctAnswer: 'It throws a TypeError because a non-empty message is required whenever any validity flag is true',
    explanation: 'Unlike native controls, ElementInternals.setValidity(flags, message) requires a non-empty message string whenever at least one flag in flags is true; omitting it throws a TypeError.'
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'CSP Meta Delivery',
    question: 'Which Content Security Policy directive is explicitly ignored when delivered via <meta http-equiv="Content-Security-Policy"> instead of an HTTP response header?',
    options: [
      'frame-ancestors',
      'img-src',
      'script-src',
      'default-src'
    ],
    correctAnswer: 'frame-ancestors',
    explanation: 'Under CSP Level 3, frame-ancestors, report-uri, and sandbox directives cannot be enforced via <meta http-equiv="Content-Security-Policy"> and require HTTP headers.'
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'RCDATA vs RAWTEXT Tokenization',
    question: 'If the text &lt;div&gt; appears inside <textarea> versus inside <style>, how does the HTML5 tokenizer interpret &lt; in each element?',
    options: [
      'Both decode &lt; to < because they share the RAWTEXT state',
      '<textarea> (RCDATA) decodes &lt; to <, whereas <style> (RAWTEXT) preserves &lt; literally without decoding character references',
      '<style> decodes &lt; to <, whereas <textarea> preserves &lt; literally',
      'Both parse &lt;div&gt; as a nested child <div> element'
    ],
    correctAnswer: '<textarea> (RCDATA) decodes &lt; to <, whereas <style> (RAWTEXT) preserves &lt; literally without decoding character references',
    explanation: '<title> and <textarea> are parsed in the RCDATA state, which decodes HTML character references without recognizing tags. <style> uses RAWTEXT, where character references are not decoded at all.'
  }
];
