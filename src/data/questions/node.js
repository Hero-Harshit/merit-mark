export const nodeQuestions = [
  // ── TIER 1: Easy / Very Easy (1–10) ───────────────────────────────────────
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Built-in `path` Module',
    question:
      'Why is `path.join(baseDir, "data", "config.json")` preferred over manual string concatenation with `"/"` in Node.js?',
    options: [
      'It encrypts the file path before reading from disk',
      'It automatically creates any missing directories on disk',
      'It handles OS-specific path separators (POSIX / vs Windows \\) and normalizes redundant slashes',
      'It reads the JSON file contents and returns a parsed object',
    ],
    correctAnswer:
      'It handles OS-specific path separators (POSIX / vs Windows \\) and normalizes redundant slashes',
    explanation:
      '`path.join()` uses the host platform\'s `path.sep` and resolves `.` / `..` segments cleanly across Windows, macOS, and Linux.',
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Environment Variables',
    question: 'What does `process.env` expose in a running Node.js program?',
    options: [
      'An object containing the user environment variables passed to the Node.js process',
      'The parsed contents of package.json',
      'A list of all active TCP sockets on the machine',
      'The command-line flags passed to the V8 engine',
    ],
    correctAnswer:
      'An object containing the user environment variables passed to the Node.js process',
    explanation:
      '`process.env` stores key-value pairs representing the process environment (such as `PORT` or `NODE_ENV`).',
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: '`package.json` Dependencies',
    question:
      'In `package.json`, where should packages required only for local development, linting, or testing be listed?',
    options: ['peerDependencies', 'optionalDependencies', 'dependencies', 'devDependencies'],
    correctAnswer: 'devDependencies',
    explanation:
      '`devDependencies` holds tooling needed during development and testing, which can be excluded in production installs (`npm ci --omit=dev`).',
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Asynchronous File Reading (`fs/promises`)',
    question:
      'Which `node:fs/promises` call reads a UTF-8 text file asynchronously and resolves to a string?',
    options: [
      'readFileSync(filePath, "utf8")',
      'readFile(filePath, "utf8")',
      'createReadStream(filePath)',
      'openFile(filePath, "utf8")',
    ],
    correctAnswer: 'readFile(filePath, "utf8")',
    explanation:
      '`fs/promises` `readFile(path, "utf8")` returns a Promise that resolves with the decoded string content without blocking the event loop.',
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Command-Line Arguments (`process.argv`)',
    question: 'When executing `node cli.js --port 8080`, what is the value of `process.argv[2]`?',
    options: [`'node'`, `'cli.js'`, `'--port'`, `'8080'`],
    correctAnswer: `'--port'`,
    explanation:
      '`process.argv[0]` is the Node executable path, `process.argv[1]` is the script path (`cli.js`), and `process.argv[2]` is the first user argument (`\'--port\'`).',
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'CommonJS Exports',
    question:
      'In a CommonJS module, how do you export a single helper function so `const fn = require("./helper")` receives that function directly?',
    options: [
      'module.exports = fn;',
      'export default fn;',
      'exports = fn;',
      'global.exports = fn;',
    ],
    correctAnswer: 'module.exports = fn;',
    explanation:
      '`require()` returns `module.exports`. Reassigning the bare `exports` variable breaks its alias to `module.exports` and exports an empty object instead.',
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Built-in `http` Server',
    question:
      'After creating a server with `const server = http.createServer(handler)`, which method binds it to port `3000` to accept incoming requests?',
    options: [
      'server.connect(3000)',
      'server.listen(3000)',
      'server.open(3000)',
      'server.bindPort(3000)',
    ],
    correctAnswer: 'server.listen(3000)',
    explanation:
      '`server.listen(port, callback)` starts listening for incoming connections on the specified port.',
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Node.js `Buffer` Class',
    question: 'What is the primary purpose of the `Buffer` class in Node.js?',
    options: [
      'To compile TypeScript files into JavaScript at runtime',
      'To pause execution inside async functions',
      'To persist structured objects automatically to SQLite',
      'To represent and manipulate fixed-length sequences of raw binary bytes',
    ],
    correctAnswer: 'To represent and manipulate fixed-length sequences of raw binary bytes',
    explanation:
      '`Buffer` is a subclass of `Uint8Array` designed for working efficiently with raw binary data from files, TCP streams, and cryptography.',
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Process Exit Codes',
    question: 'By POSIX and Node.js convention, what numeric exit code signals that a process succeeded cleanly?',
    options: ['1', '-1', '0', '200'],
    correctAnswer: '0',
    explanation:
      'Exit code `0` indicates success, whereas any non-zero exit code signals an error or abnormal termination.',
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Non-blocking I/O Basics',
    question:
      'Why is calling `fs.readFileSync()` inside an HTTP request handler discouraged in high-concurrency Node.js servers?',
    options: [
      'It blocks the single JavaScript main thread from handling any other requests until disk I/O completes',
      'It deletes the file after reading it once',
      'It can only read files smaller than 64 bytes',
      'It bypasses operating system file permissions',
    ],
    correctAnswer:
      'It blocks the single JavaScript main thread from handling any other requests until disk I/O completes',
    explanation:
      'Synchronous `*Sync` calls halt the event loop until the OS completes the operation, stalling all concurrent requests on that process.',
  },

  // ── TIER 2: Medium (11–20) ────────────────────────────────────────────────
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`EventEmitter` Error Handling',
    question:
      'What happens in Node.js if an `EventEmitter` instance emits an `"error"` event while no `"error"` listener is attached to it?',
    options: [
      'The event is silently ignored',
      'Node.js throws the error as an uncaught exception, which crashes the process if unhandled',
      'EventEmitter automatically retries emitting the event on the next tick',
      'The error converts into a console.warn message',
    ],
    correctAnswer:
      'Node.js throws the error as an uncaught exception, which crashes the process if unhandled',
    explanation:
      '`"error"` is a special event name in `node:events`: emitting it with zero registered listeners causes Node.js to throw the argument directly.',
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Streams vs Buffering (`createReadStream`)',
    question:
      'Why should an HTTP server stream a 2 GB archive using `fs.createReadStream()` rather than `fs.promises.readFile()`?',
    options: [
      'readFile() cannot open files larger than 100 MB in Node.js',
      'createReadStream() automatically compresses files with gzip',
      'readFile() executes on the client browser instead of the server',
      'createReadStream() processes small chunks sequentially, keeping memory usage bounded instead of loading all 2 GB into RAM at once',
    ],
    correctAnswer:
      'createReadStream() processes small chunks sequentially, keeping memory usage bounded instead of loading all 2 GB into RAM at once',
    explanation:
      '`readFile()` allocates a buffer for the entire file in memory before resolving, risking OOM under concurrent load, while streams keep memory near `highWaterMark`.',
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'ESM vs CommonJS Globals (`__dirname`)',
    question:
      'Why does accessing `__dirname` in a standard ES module (`.mjs` or `"type": "module"`) throw a `ReferenceError`?',
    options: [
      '__dirname and __filename are CommonJS module-wrapper parameters, not ES module globals (ESM uses import.meta.url / import.meta.dirname)',
      'ES modules run without any filesystem access permissions',
      'Node.js renamed __dirname to process.dirname in ES modules',
      '__dirname only exists on Linux and throws on Windows',
    ],
    correctAnswer:
      '__dirname and __filename are CommonJS module-wrapper parameters, not ES module globals (ESM uses import.meta.url / import.meta.dirname)',
    explanation:
      'CommonJS wraps files in `(function(exports, require, module, __filename, __dirname) { ... })`. ES modules have no wrapper and expose `import.meta.url` (plus `import.meta.dirname` in Node 20.11+).',
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`child_process.spawn` vs `exec`',
    question:
      'Why is `spawn("grep", [pattern, file])` generally safer and more scalable than `exec("grep " + pattern + " " + file)` when handling user input or large output?',
    options: [
      'exec() can only run built-in JavaScript functions, not OS binaries',
      'spawn() runs synchronously and returns a string directly',
      'spawn() invokes the executable directly without a shell by default (avoiding shell injection) and streams output without a maxBuffer cap',
      'exec() runs inside a browser Worker instead of the OS',
    ],
    correctAnswer:
      'spawn() invokes the executable directly without a shell by default (avoiding shell injection) and streams output without a maxBuffer cap',
    explanation:
      '`exec()` spawns a shell (`sh`/`cmd.exe`) and buffers all stdout/stderr up to `maxBuffer`, whereas `spawn()` passes an argument array directly to the binary and streams I/O.',
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'CommonJS Module Caching',
    question:
      'If `routeA.js` and `routeB.js` both call `require("./config")` within the same Node.js process, how many times do the top-level statements in `config.js` execute?',
    options: [
      'Twice, once for each file that calls require()',
      'Once, because subsequent require() calls return the cached module.exports from require.cache',
      'On every HTTP request handled by routeA.js',
      'Zero times until a property on the returned object is read',
    ],
    correctAnswer:
      'Once, because subsequent require() calls return the cached module.exports from require.cache',
    explanation:
      'Node.js caches evaluated CommonJS modules by resolved filename in `require.cache`, returning the same exported reference on subsequent imports.',
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Cancellation with `AbortController`',
    question:
      'When passing `{ signal: controller.signal }` to `fetch()` or `fs.promises.readFile()`, what happens if `controller.abort()` is called before completion?',
    options: [
      'The pending operation is aborted and its returned Promise rejects with an AbortError',
      'The operation pauses indefinitely until controller.resume() is called',
      'The Promise resolves cleanly with null',
      'The entire Node.js process exits immediately',
    ],
    correctAnswer:
      'The pending operation is aborted and its returned Promise rejects with an AbortError',
    explanation:
      'Standard `AbortSignal` integration across `fetch`, `fs/promises`, `timers/promises`, and `events` cancels in-flight work and rejects with an `AbortError` (or custom abort reason).',
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`stream.pipeline()` vs `.pipe()`',
    question:
      'Why does Node.js recommend `stream.promises.pipeline(src, transform, dest)` instead of `src.pipe(transform).pipe(dest)` in production?',
    options: [
      '.pipe() only works on Windows platforms',
      '.pipe() converts binary Buffers into UTF-16 strings automatically',
      'pipeline() disables backpressure so data writes faster',
      '.pipe() does not propagate errors or destroy upstream streams on premature failure/close, risking descriptor leaks, whereas pipeline() handles cleanup and error forwarding',
    ],
    correctAnswer:
      '.pipe() does not propagate errors or destroy upstream streams on premature failure/close, risking descriptor leaks, whereas pipeline() handles cleanup and error forwarding',
    explanation:
      'Chained `.pipe()` calls do not automatically tear down upstream streams if a downstream stream errors or closes early; `pipeline()` guarantees full cleanup.',
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`process.nextTick()` vs `Promise` Microtasks',
    question:
      'If `Promise.resolve().then(() => console.log("A"))` and `process.nextTick(() => console.log("B"))` are both scheduled in the same synchronous block, what logs first?',
    options: [
      '"A" always logs first',
      'The order is non-deterministic across runs',
      '"B" logs first because Node drains nextTickQueue before the Promise microtask queue',
      'Neither runs until setTimeout(..., 0) completes',
    ],
    correctAnswer:
      '"B" logs first because Node drains nextTickQueue before the Promise microtask queue',
    explanation:
      'Between V8/libuv turns, Node.js processes `process.nextTick` callbacks before draining the Promise microtask queue.',
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Constant-Time Secret Comparison',
    question:
      'Why should HMAC signatures or API tokens be verified with `crypto.timingSafeEqual(bufA, bufB)` instead of `sigA === sigB`?',
    options: [
      '=== throws an error when comparing hexadecimal strings',
      '=== returns early on the first differing character, leaking timing side-channel clues, whereas timingSafeEqual runs in constant time',
      'timingSafeEqual automatically hashes raw passwords with bcrypt',
      '=== only compares the first 8 bytes of long strings',
    ],
    correctAnswer:
      '=== returns early on the first differing character, leaking timing side-channel clues, whereas timingSafeEqual runs in constant time',
    explanation:
      'Constant-time comparison prevents attackers from inferring valid signature prefixes byte by byte via response latency measurements.',
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Unhandled Promise Rejections',
    question:
      'In modern Node.js (v15+ default `--unhandled-rejections=throw`), what happens when a Promise rejects and no rejection handler is attached?',
    options: [
      'Node.js raises an uncaught exception and exits the process with a non-zero status code',
      'Node.js silently discards the rejection without logging anything',
      'Node.js retries the rejected async function three times automatically',
      'The Promise converts automatically into a fulfilled Promise with value undefined',
    ],
    correctAnswer:
      'Node.js raises an uncaught exception and exits the process with a non-zero status code',
    explanation:
      'Since Node.js 15, unhandled Promise rejections terminate the process by default rather than leaving failing services in an inconsistent state.',
  },

  // ── TIER 3: Extremely Hard (21–30) ────────────────────────────────────────
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'libuv Event Loop Phases',
    question:
      'Inside the `fs.readFile` I/O callback below, which message is guaranteed to log first and why?',
    codeSnippet: `const fs = require('node:fs');

fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
});`,
    options: [
      'The order is random depending on CPU speed',
      '"timeout" always logs first because 0ms timers run immediately',
      'Both run simultaneously on different worker threads',
      '"immediate" always logs before "timeout" because inside a poll-phase I/O callback, libuv advances directly to the check phase before looping back to timers',
    ],
    correctAnswer:
      '"immediate" always logs before "timeout" because inside a poll-phase I/O callback, libuv advances directly to the check phase before looping back to timers',
    explanation:
      'I/O callbacks execute during the libuv `poll` phase; immediately following `poll` is the `check` phase (`setImmediate`), whereas `timers` (`setTimeout`) executes at the start of the next tick.',
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '`process.nextTick` I/O Starvation',
    question:
      'Why does a recursive `process.nextTick(repeat)` loop completely starve incoming network I/O and timers, whereas a recursive `setImmediate(repeat)` loop does not?',
    options: [
      'setImmediate executes on a separate OS thread from the event loop',
      'Node drains the entire nextTickQueue before allowing the libuv loop to advance to the next phase (like poll or timers), whereas setImmediate callbacks queued during check run on the next iteration',
      'process.nextTick blocks the libuv thread pool while setImmediate bypasses it',
      'Node automatically kills setImmediate loops after 10 iterations',
    ],
    correctAnswer:
      'Node drains the entire nextTickQueue before allowing the libuv loop to advance to the next phase (like poll or timers), whereas setImmediate callbacks queued during check run on the next iteration',
    explanation:
      'Because `nextTickQueue` must empty completely before libuv moves to the next phase, scheduling new `nextTick` callbacks from within `nextTick` traps the process between phases indefinitely.',
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Writable Stream Backpressure & `drain`',
    question:
      'When calling `const ok = writable.write(chunk)` manually, what does `ok === false` indicate and what is the required producer protocol?',
    options: [
      'The internal write buffer has reached or exceeded highWaterMark; the producer should stop calling write() until writable emits the "drain" event',
      'The chunk was dropped and failed to write; the producer must immediately retry write(chunk) in a while loop',
      'The writable stream has closed permanently and can never accept more data',
      'The chunk was written synchronously and no further buffering is needed',
    ],
    correctAnswer:
      'The internal write buffer has reached or exceeded highWaterMark; the producer should stop calling write() until writable emits the "drain" event',
    explanation:
      '`write()` still buffers the chunk unless errored, returning `false` as a backpressure signal so producers pause pushing data until `"drain"` signals buffer headroom.',
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '`AsyncLocalStorage` Context Loss in User-Space Queues',
    question:
      'Why can `asyncLocalStorage.getStore()` unexpectedly return `undefined` inside a callback queued by a third-party connection pool?',
    options: [
      'AsyncLocalStorage only works inside top-level ES module code',
      'AsyncLocalStorage clears its store automatically after 5ms',
      'A user-space array queue loses the enqueue-time async context when a different async turn dequeues and invokes the callback, unless bound with AsyncResource.bind()',
      'AsyncLocalStorage does not propagate across Promise.then() chains',
    ],
    correctAnswer:
      'A user-space array queue loses the enqueue-time async context when a different async turn dequeues and invokes the callback, unless bound with AsyncResource.bind()',
    explanation:
      'Native async primitives and Promises preserve `AsyncLocalStorage` via V8/libuv async_hooks, but custom callback queues execute callbacks under the *dequeuer\'s* async context unless wrapped with `AsyncResource.bind()`.',
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'libuv Thread Pool (`UV_THREADPOOL_SIZE`) Boundaries',
    question:
      'Which group of Node.js APIs shares libuv\'s bounded worker thread pool (default 4 threads), unlike OS non-blocking TCP sockets?',
    options: [
      'net.Socket TCP reads, http.get(), and setTimeout()',
      'dns.resolve4(), process.nextTick(), and EventEmitter.emit()',
      'worker_threads Workers and child_process.fork() IPC channels',
      'node:fs async file operations, dns.lookup(), and CPU-bound async node:crypto / node:zlib calls',
    ],
    correctAnswer:
      'node:fs async file operations, dns.lookup(), and CPU-bound async node:crypto / node:zlib calls',
    explanation:
      'TCP sockets and `dns.resolve*()` (c-ares) use non-blocking OS/network polling directly, whereas file I/O, `getaddrinfo` (`dns.lookup`), `pbkdf2`/`scrypt`, and `zlib` run on libuv\'s worker pool.',
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'CJS `require(esm)` & Top-Level `await`',
    question:
      'In Node.js versions supporting synchronous `require()` of ES modules (Node 22/24+), what happens when a CommonJS module calls `require("./module.mjs")` if that ESM graph uses top-level `await`?',
    options: [
      'require() throws ERR_REQUIRE_ASYNC_MODULE because synchronous require() cannot block on an asynchronous module graph',
      'Node.js automatically pauses the entire event loop until the top-level await resolves',
      'require() returns a pending Promise instead of the module namespace',
      'Node.js silently strips the await keyword before compiling the module',
    ],
    correctAnswer:
      'require() throws ERR_REQUIRE_ASYNC_MODULE because synchronous require() cannot block on an asynchronous module graph',
    explanation:
      'Even with `require(esm)` enabled, `require()` remains strictly synchronous; graphs with top-level `await` must be loaded via dynamic `import()`.',
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'ESM Live Bindings vs CommonJS Export Snapshots',
    question:
      'Both `mod.mjs` and `mod.cjs` export a numeric `count` (`0`) and an `inc()` function that increments the module\'s internal `count` variable. After calling `inc()`, what does reading the destructured/imported `count` return in each?',
    codeSnippet: `// mod.mjs: export let count = 0; export function inc() { count++; }
// mod.cjs: let count = 0; module.exports = { count, inc() { count++; } };`,
    options: [
      'Both read 1',
      'Both read 0',
      'ESM reads 1 (live read-only binding to the module variable), whereas CommonJS reads 0 (the primitive value copied onto module.exports at load time)',
      'ESM throws a TypeError when inc() mutates an exported binding',
    ],
    correctAnswer:
      'ESM reads 1 (live read-only binding to the module variable), whereas CommonJS reads 0 (the primitive value copied onto module.exports at load time)',
    explanation:
      'ES module imports are live read-only bindings pointing directly to the exporting module\'s lexical binding, while CommonJS `module.exports = { count }` copies the primitive `0` at assignment time.',
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '`worker_threads` Transferables (`ArrayBuffer`)',
    question:
      'When sending a large `ArrayBuffer` via `worker.postMessage({ buffer }, [buffer])` in `node:worker_threads`, what happens on the sending thread immediately after `postMessage` returns?',
    options: [
      'The buffer is deeply cloned, leaving both threads with independent 100% readable copies',
      'Ownership transfers in O(1) without copying, and the sender\'s ArrayBuffer becomes detached (byteLength becomes 0)',
      'Both threads share mutable concurrent write access to the same ArrayBuffer without Atomics',
      'The sending thread blocks until the worker thread finishes reading the buffer',
    ],
    correctAnswer:
      'Ownership transfers in O(1) without copying, and the sender\'s ArrayBuffer becomes detached (byteLength becomes 0)',
    explanation:
      'Listing `buffer` in the `transferList` transfers ownership zero-copy and neuters/detaches the sender\'s view (`SharedArrayBuffer` is used instead when shared memory is needed).',
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'HTTP Keep-Alive & `server.requestTimeout`',
    question:
      'Why do modern Node.js versions enable `http.globalAgent` `keepAlive: true` by default and enforce a default `server.requestTimeout` (300s)?',
    options: [
      'keepAlive disables TLS encryption on HTTPS requests while requestTimeout forces HTTP/3',
      'keepAlive prevents Node.js from closing files opened with fs.open()',
      'requestTimeout automatically retries failed 500 responses from clients',
      'keepAlive reuses persistent TCP sockets (reducing handshake latency and TIME_WAIT port exhaustion), while requestTimeout mitigates slow-loris / stalled request socket starvation',
    ],
    correctAnswer:
      'keepAlive reuses persistent TCP sockets (reducing handshake latency and TIME_WAIT port exhaustion), while requestTimeout mitigates slow-loris / stalled request socket starvation',
    explanation:
      'Reusing pooled TCP connections avoids ephemeral port exhaustion under load, and bounding total request receipt duration (`requestTimeout`) prevents slow clients from holding sockets open indefinitely.',
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'V8 Garbage Collection & `WeakMap` Retention Traps',
    question:
      'In a long-running Node.js service, why does storing large per-request caches in `weakMap.set(singletonService, largeArray)` still leak memory, whereas `weakMap.set(req, largeArray)` does not?',
    options: [
      'WeakMap only supports garbage collection inside Worker threads',
      'WeakMap treats keys as strong references and values as weak references',
      'WeakMap holds weak references only to its keys, not its values, so entries attached to a live singleton key stay pinned forever, whereas entries keyed by transient req are collected after the request finishes',
      'V8 never runs Mark-Sweep-Compact garbage collection on WeakMap entries',
    ],
    correctAnswer:
      'WeakMap holds weak references only to its keys, not its values, so entries attached to a live singleton key stay pinned forever, whereas entries keyed by transient req are collected after the request finishes',
    explanation:
      'An entry in a `WeakMap` stays alive as long as its key is strongly reachable. Keying by a long-lived singleton retains the associated value indefinitely.',
  },
];
