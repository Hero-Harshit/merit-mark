import { BOOKS_LIBRARY } from './resources/books.js';

const getBookById = (id) => BOOKS_LIBRARY.find((book) => book.id === id) || null;

/**
 * Ordered learning roadmaps connecting existing Resources (Books, Videos, Quickies) and Tests.
 */
export const ROADMAPS = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    shortTitle: 'Frontend',
    accent: '#45b3a4',
    summary: 'Go from semantic markup and layout to interactive interfaces and team workflows.',
    flowLabels: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
    steps: [
      {
        num: '01',
        id: 'fe-html',
        phase: 'Foundation',
        subjectId: 'html',
        title: 'HTML',
        summary: 'Document structure, semantic landmarks, forms, tables, and accessibility basics.',
        topics: ['Semantic tags', 'Forms & validation', 'Tables & media', 'Accessibility'],
        resourcesPath: '/resources/html',
        videosPath: '/resources/html?tab=videos',
        testPath: '/assessment/html',
        book: getBookById('5-projects-to-master-basic-frontend'),
      },
      {
        num: '02',
        id: 'fe-css',
        phase: 'Foundation',
        subjectId: 'css',
        title: 'CSS',
        summary: 'Box model, cascade rules, Flexbox, CSS Grid, and responsive layouts.',
        topics: ['Box model', 'Flexbox', 'CSS Grid', 'Responsive design'],
        resourcesPath: '/resources/css',
        videosPath: '/resources/css?tab=videos',
        testPath: '/assessment/css',
        book: getBookById('5-projects-to-master-basic-frontend'),
      },
      {
        num: '03',
        id: 'fe-js',
        phase: 'Core Language',
        subjectId: 'javascript',
        title: 'JavaScript',
        summary: 'Core language mechanics, closures, DOM manipulation, promises, and async/await.',
        topics: ['Closures & scope', 'DOM events', 'Promises & async', 'ES6+ syntax'],
        resourcesPath: '/resources/javascript',
        videosPath: '/resources/javascript?tab=videos',
        testPath: '/assessment/javascript',
        book: getBookById('javascript-made-easy'),
      },
      {
        num: '04',
        id: 'fe-react',
        phase: 'Framework',
        subjectId: 'react',
        title: 'React',
        summary: 'Components, JSX, state, effects, hooks, and building maintainable UI.',
        topics: ['Components & JSX', 'State & hooks', 'Context & routing', 'Rendering'],
        resourcesPath: '/resources/react',
        videosPath: '/resources/react?tab=videos',
        testPath: '/assessment/react',
        book: getBookById('react-fundamentals'),
      },
      {
        num: '05',
        id: 'fe-git',
        phase: 'Workflow',
        subjectId: 'git',
        title: 'Git',
        summary: 'Version control, branching, pull requests, resolving conflicts, and collaboration.',
        topics: ['Commits & history', 'Branching & merge', 'Pull requests', 'Conflict fixes'],
        resourcesPath: '/resources/git',
        videosPath: '/resources/git?tab=videos',
        testPath: '/assessment/git',
        book: getBookById('developers-guide-with-github'),
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    shortTitle: 'Backend',
    accent: '#cfb05c',
    summary: 'Pick a core server language, master databases and version control, then ship to the cloud.',
    flowLabels: ['Python / Java / Node', 'SQL', 'Git', 'Cloud'],
    steps: [
      {
        num: '01',
        id: 'be-lang',
        phase: 'Core Language',
        title: 'Choose a Backend Language',
        summary: 'Pick one primary language below and build confidence before moving to databases.',
        isChoice: true,
        choices: [
          {
            subjectId: 'python',
            title: 'Python',
            summary: 'Clean syntax, scripting, automation, OOP, and backend APIs.',
            topics: ['Data types', 'OOP', 'Generators'],
            resourcesPath: '/resources/python',
            videosPath: '/resources/python?tab=videos',
            testPath: '/assessment/python',
            book: getBookById('python-essentials'),
          },
          {
            subjectId: 'java',
            title: 'Java',
            summary: 'Strong typing, OOP, collections, streams, and JVM fundamentals.',
            topics: ['OOP & JVM', 'Collections', 'Streams'],
            resourcesPath: '/resources/java',
            videosPath: '/resources/java?tab=videos',
            testPath: '/assessment/java',
            book: getBookById('java-made-easy'),
          },
          {
            subjectId: 'node',
            title: 'Node',
            summary: 'Server-side JavaScript, modules, streams, events, and REST APIs.',
            topics: ['Event loop', 'Streams', 'HTTP & APIs'],
            resourcesPath: '/resources/node',
            videosPath: '/resources/node?tab=videos',
            testPath: '/assessment/node',
            book: getBookById('node-fundamentals'),
          },
        ],
      },
      {
        num: '02',
        id: 'be-sql',
        phase: 'Data Layer',
        subjectId: 'sql',
        title: 'SQL',
        summary: 'Relational modeling, joins, CTEs, window functions, transactions, and indexes.',
        topics: ['Joins & CTEs', 'Window functions', 'Transactions', 'Indexing'],
        resourcesPath: '/resources/sql',
        videosPath: '/resources/sql?tab=videos',
        testPath: '/assessment/sql',
        book: getBookById('simply-sql'),
      },
      {
        num: '03',
        id: 'be-git',
        phase: 'Workflow',
        subjectId: 'git',
        title: 'Git',
        summary: 'Commit history, branching strategies, code reviews, and team workflows.',
        topics: ['Branch workflows', 'Rebase & stash', 'Pull requests', 'Recovery'],
        resourcesPath: '/resources/git',
        videosPath: '/resources/git?tab=videos',
        testPath: '/assessment/git',
        book: getBookById('developers-guide-with-github'),
      },
      {
        num: '04',
        id: 'be-cloud',
        phase: 'Infrastructure',
        subjectId: 'cloud',
        title: 'Cloud',
        summary: 'Compute, storage, networking, containers, IAM, and reliable deployment.',
        topics: ['Compute & storage', 'Containers', 'IAM & security', 'Reliability'],
        resourcesPath: '/resources/cloud',
        videosPath: '/resources/cloud?tab=videos',
        testPath: '/assessment/cloud',
        book: getBookById('understanding-cloud-computing'),
      },
    ],
  },
  {
    id: 'cs',
    title: 'CS Fundamentals',
    shortTitle: 'CS Fundamentals',
    accent: '#52b872',
    summary: 'Build the deep engineering foundation behind every language, framework, and distributed system.',
    flowLabels: ['OS', 'Computer Networks', 'System Design'],
    steps: [
      {
        num: '01',
        id: 'cs-os',
        phase: 'Systems',
        subjectId: 'os',
        title: 'OS',
        summary: 'Processes, threads, scheduling, synchronization, deadlocks, and virtual memory.',
        topics: ['Processes & threads', 'CPU scheduling', 'Deadlocks', 'Virtual memory'],
        resourcesPath: '/resources/os',
        videosPath: '/resources/os?tab=videos',
        testPath: '/assessment/os',
        book: null,
      },
      {
        num: '02',
        id: 'cs-net',
        phase: 'Networking',
        subjectId: 'networks',
        title: 'Computer Networks',
        summary: 'OSI & TCP/IP layers, IP addressing, DNS, HTTP, sockets, and routing.',
        topics: ['OSI & TCP/IP', 'DNS & HTTP', 'Routing', 'Sockets'],
        resourcesPath: '/resources/networks',
        videosPath: '/resources/networks?tab=videos',
        testPath: '/assessment/networks',
        book: getBookById('understanding-computer-networks'),
      },
      {
        num: '03',
        id: 'cs-sd',
        phase: 'Architecture',
        subjectId: null,
        title: 'System Design',
        summary: 'Requirements, scalability, load balancing, caching, databases, and trade-offs.',
        topics: ['Scalability', 'Load balancing', 'Caching', 'Trade-offs'],
        resourcesPath: '/resources?tab=books',
        videosPath: null,
        testPath: null,
        book: getBookById('system-design-fundamentals'),
      },
    ],
  },
];

export const getRoadmapById = (id) => {
  if (typeof id !== 'string') return null;
  return ROADMAPS.find((r) => r.id === id.trim().toLowerCase()) || null;
};

export const getRoadmapBookCount = (track) => {
  const seen = new Set();
  for (const step of track.steps) {
    if (step.isChoice) {
      for (const c of step.choices) {
        if (c.book) seen.add(c.book.id);
      }
    } else if (step.book) {
      seen.add(step.book.id);
    }
  }
  return seen.size;
};
