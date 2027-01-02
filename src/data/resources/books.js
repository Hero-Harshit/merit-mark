/**
 * Original Pages4Dev PDF Book Library.
 * All PDFs live locally in public/books/ and WebP covers in public/books/covers/.
 * Zero external dependencies.
 */
export const BOOK_LIBRARY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend', subjectIds: ['html', 'css'] },
  { id: 'javascript', label: 'JavaScript', subjectIds: ['javascript'] },
  { id: 'react', label: 'React', subjectIds: ['react'] },
  { id: 'node', label: 'Node', subjectIds: ['node'] },
  { id: 'python', label: 'Python', subjectIds: ['python'] },
  { id: 'java', label: 'Java', subjectIds: ['java'] },
  { id: 'databases', label: 'Databases', subjectIds: ['sql'] },
  { id: 'git', label: 'Git & GitHub', subjectIds: ['git'] },
  { id: 'networks', label: 'Networks', subjectIds: ['networks'] },
  { id: 'cloud', label: 'Cloud', subjectIds: ['cloud'] },
  { id: 'guides', label: 'Guides', subjectIds: [] },
];

export const BOOKS_LIBRARY = [
  {
    id: '5-projects-to-master-basic-frontend',
    title: '5 Projects to Master Basic Frontend',
    subtitle: 'HTML, CSS, and JavaScript project book for beginners.',
    category: 'frontend',
    categoryLabel: 'Frontend',
    tags: ['frontend', 'javascript'],
    subjectIds: ['html', 'css', 'javascript'],
    level: 'Beginner',
    pages: 37,
    fileSize: '493 KB',
    filename: 'Pages4Dev_5_Projects_to_Master_Basic_Frontend.pdf',
    pdfUrl: '/books/Pages4Dev_5_Projects_to_Master_Basic_Frontend.pdf',
    coverUrl: '/books/covers/5-projects-to-master-basic-frontend.webp',
    tagline: 'HTML / CSS / JavaScript',
  },
  {
    id: 'javascript-made-easy',
    title: 'JavaScript Made Easy',
    subtitle: 'The language of the web, one idea at a time.',
    category: 'javascript',
    categoryLabel: 'JavaScript',
    tags: ['javascript'],
    subjectIds: ['javascript'],
    level: 'Beginner',
    pages: 52,
    fileSize: '448 KB',
    filename: 'Pages4Dev_JavaScript_Made_Easy.pdf',
    pdfUrl: '/books/Pages4Dev_JavaScript_Made_Easy.pdf',
    coverUrl: '/books/covers/javascript-made-easy.webp',
    tagline: 'Write / Run / Interact',
  },
  {
    id: 'react-fundamentals',
    title: 'React Fundamentals',
    subtitle: 'From your first component to a deployed app.',
    category: 'react',
    categoryLabel: 'React',
    tags: ['react'],
    subjectIds: ['react'],
    level: 'Intermediate',
    pages: 47,
    fileSize: '563 KB',
    filename: 'Pages4Dev_React_Fundamentals.pdf',
    pdfUrl: '/books/Pages4Dev_React_Fundamentals.pdf',
    coverUrl: '/books/covers/react-fundamentals.webp',
    tagline: 'Components / State / Ship',
  },
  {
    id: 'node-fundamentals',
    title: 'Node Fundamentals',
    subtitle: 'From your first script to a deployed API.',
    category: 'node',
    categoryLabel: 'Node',
    tags: ['node'],
    subjectIds: ['node'],
    level: 'Intermediate',
    pages: 48,
    fileSize: '375 KB',
    filename: 'Pages4Dev_Node_Fundamentals.pdf',
    pdfUrl: '/books/Pages4Dev_Node_Fundamentals.pdf',
    coverUrl: '/books/covers/node-fundamentals.webp',
    tagline: 'Run / Serve / Ship',
  },
  {
    id: 'python-essentials',
    title: 'Python Essentials',
    subtitle: 'From first line to professional practice.',
    category: 'python',
    categoryLabel: 'Python',
    tags: ['python'],
    subjectIds: ['python'],
    level: 'Beginner',
    pages: 44,
    fileSize: '391 KB',
    filename: 'Pages4Dev_Python_Essentials.pdf',
    pdfUrl: '/books/Pages4Dev_Python_Essentials.pdf',
    coverUrl: '/books/covers/python-essentials.webp',
    tagline: 'Seven chapters / Concepts, samples, checkpoints',
  },
  {
    id: 'oop-in-python',
    title: 'OOP In Python',
    subtitle: 'From your first class to design patterns.',
    category: 'python',
    categoryLabel: 'Python',
    tags: ['python'],
    subjectIds: ['python'],
    level: 'Intermediate',
    pages: 62,
    fileSize: '463 KB',
    filename: 'Pages4Dev_OOP_In_Python.pdf',
    pdfUrl: '/books/Pages4Dev_OOP_In_Python.pdf',
    coverUrl: '/books/covers/oop-in-python.webp',
    tagline: 'Model / Build / Refine',
  },
  {
    id: '10-perfect-python-projects',
    title: '10 Perfect Python Projects',
    subtitle: 'From a times table to a contact manager.',
    category: 'python',
    categoryLabel: 'Python',
    tags: ['python'],
    subjectIds: ['python'],
    level: 'Beginner',
    pages: 53,
    fileSize: '372 KB',
    filename: 'Pages4Dev_10_Perfect_Python_Projects.pdf',
    pdfUrl: '/books/Pages4Dev_10_Perfect_Python_Projects.pdf',
    coverUrl: '/books/covers/10-perfect-python-projects.webp',
    tagline: 'Build / Recall / Improve',
  },
  {
    id: 'java-made-easy',
    title: 'Java Made Easy',
    subtitle: 'From Hello World to real projects.',
    category: 'java',
    categoryLabel: 'Java',
    tags: ['java'],
    subjectIds: ['java'],
    level: 'Beginner',
    pages: 50,
    fileSize: '390 KB',
    filename: 'Pages4Dev_Java_Made_Easy.pdf',
    pdfUrl: '/books/Pages4Dev_Java_Made_Easy.pdf',
    coverUrl: '/books/covers/java-made-easy.webp',
    tagline: 'Write / Compile / Run',
  },
  {
    id: 'simply-sql',
    title: 'Simply SQL',
    subtitle: 'Every core idea, explained and then shown.',
    category: 'databases',
    categoryLabel: 'Databases',
    tags: ['databases'],
    subjectIds: ['sql'],
    level: 'Beginner',
    pages: 54,
    fileSize: '406 KB',
    filename: 'Pages4Dev_Simply_SQL.pdf',
    pdfUrl: '/books/Pages4Dev_Simply_SQL.pdf',
    coverUrl: '/books/covers/simply-sql.webp',
    tagline: 'Concept / Sample / Checkpoint',
  },
  {
    id: 'mongodb-fundamentals',
    title: 'MongoDB Fundamentals',
    subtitle: 'From your first document to a working app.',
    category: 'databases',
    categoryLabel: 'Databases',
    tags: ['databases'],
    subjectIds: ['sql'],
    level: 'Intermediate',
    pages: 47,
    fileSize: '369 KB',
    filename: 'Pages4Dev_MongoDB_Fundamentals.pdf',
    pdfUrl: '/books/Pages4Dev_MongoDB_Fundamentals.pdf',
    coverUrl: '/books/covers/mongodb-fundamentals.webp',
    tagline: 'Store / Query / Model',
  },
  {
    id: 'developers-guide-with-github',
    title: "Developer's Guide with GitHub",
    subtitle: 'Everything you need to save, share and ship code.',
    category: 'git',
    categoryLabel: 'Git & GitHub',
    tags: ['git'],
    subjectIds: ['git'],
    level: 'Beginner',
    pages: 40,
    fileSize: '308 KB',
    filename: 'Pages4Dev_Developers_Guide_with_GitHub.pdf',
    pdfUrl: '/books/Pages4Dev_Developers_Guide_with_GitHub.pdf',
    coverUrl: '/books/covers/developers-guide-with-github.webp',
    tagline: 'Commit / Collaborate / Ship',
  },
  {
    id: 'understanding-computer-networks',
    title: 'Understanding Computer Networks',
    subtitle: 'How data finds its way from cable to webpage.',
    category: 'networks',
    categoryLabel: 'Networks',
    tags: ['networks'],
    subjectIds: ['networks'],
    level: 'Beginner',
    pages: 50,
    fileSize: '385 KB',
    filename: 'Pages4Dev_Understanding_Computer_Networks.pdf',
    pdfUrl: '/books/Pages4Dev_Understanding_Computer_Networks.pdf',
    coverUrl: '/books/covers/understanding-computer-networks.webp',
    tagline: 'Layers / Protocols / Practice',
  },
  {
    id: 'understanding-cloud-computing',
    title: 'Understanding Cloud Computing',
    subtitle: 'What it is, how it works and how to use it well.',
    category: 'cloud',
    categoryLabel: 'Cloud',
    tags: ['cloud'],
    subjectIds: ['cloud'],
    level: 'Beginner',
    pages: 46,
    fileSize: '334 KB',
    filename: 'Pages4Dev_Understanding_Cloud_Computing.pdf',
    pdfUrl: '/books/Pages4Dev_Understanding_Cloud_Computing.pdf',
    coverUrl: '/books/covers/understanding-cloud-computing.webp',
    tagline: 'Concept / Real life / Sample',
  },
  {
    id: 'system-design-fundamentals',
    title: 'System Design Fundamentals',
    subtitle: 'How software grows from one server to millions.',
    category: 'guides',
    categoryLabel: 'System Design',
    tags: ['guides'],
    subjectIds: [],
    level: 'Intermediate',
    pages: 55,
    fileSize: '435 KB',
    filename: 'Pages4Dev_System_Design_Fundamentals.pdf',
    pdfUrl: '/books/Pages4Dev_System_Design_Fundamentals.pdf',
    coverUrl: '/books/covers/system-design-fundamentals.webp',
    tagline: 'Requirements / Design / Trade-offs',
  },
  {
    id: 'best-programming-language',
    title: 'Best Programming Language',
    subtitle: 'Find the one that is best for you across 34 languages.',
    category: 'guides',
    categoryLabel: 'Developer Guide',
    tags: ['guides'],
    subjectIds: [],
    level: 'Beginner',
    pages: 38,
    fileSize: '323 KB',
    filename: 'Pages4Dev_Best_Programming_Language.pdf',
    pdfUrl: '/books/Pages4Dev_Best_Programming_Language.pdf',
    coverUrl: '/books/covers/best-programming-language.webp',
    tagline: '34 languages / One clear choice',
  },
];

export const TOTAL_LIBRARY_PAGES = BOOKS_LIBRARY.reduce((sum, b) => sum + b.pages, 0);

/**
 * Returns books matching a library tab id ('all' or one of BOOK_LIBRARY_TABS ids).
 * @param {string} tabId
 * @returns {Array<object>}
 */
export const getBooksForLibraryTab = (tabId) => {
  if (!tabId || tabId === 'all') return BOOKS_LIBRARY;
  const clean = tabId.trim().toLowerCase();
  return BOOKS_LIBRARY.filter((book) => book.tags.includes(clean));
};

/**
 * Maps a main subject ID to its closest library tab ID.
 * @param {string} subjectId
 * @returns {string}
 */
export const getLibraryTabForSubject = (subjectId) => {
  if (typeof subjectId !== 'string') return 'all';
  const clean = subjectId.trim().toLowerCase();
  const match = BOOK_LIBRARY_TABS.find(
    (tab) => Array.isArray(tab.subjectIds) && tab.subjectIds.includes(clean)
  );
  return match ? match.id : 'all';
};

/**
 * Returns books tagged for a given subject ID.
 * @param {string} subjectId
 * @returns {Array<object>}
 */
export const getBooksForSubject = (subjectId) => {
  if (typeof subjectId !== 'string') return [];
  const clean = subjectId.trim().toLowerCase();
  return BOOKS_LIBRARY.filter((book) => book.subjectIds.includes(clean));
};
