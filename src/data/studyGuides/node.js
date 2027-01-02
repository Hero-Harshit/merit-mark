export const nodeStudyGuide = {
  subjectId: 'node',
  subjectName: 'Node',
  title: 'Node.js & Backend Systems',
  subtitle:
    'Modules, buffers, streams, HTTP servers, and how the Node.js event loop works.',
  estimatedReadMinutes: 19,
  overview:
    'Node.js pairs V8 with libuv so one JavaScript thread can handle lots of I/O smoothly. Focus on how ESM and CommonJS load files, how buffers and streams avoid eating memory, and when nextTick, timers, and workers run.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Runtime Architecture, Modules (ESM & CJS) & Core APIs',
      summary:
        'Understand how Node.js structures modules, resolves filesystem paths cross-platform, handles binary buffers, and executes non-blocking file I/O.',
      keyConcepts: [
        {
          term: 'CommonJS (CJS) vs ES Modules (ESM)',
          description:
            'CommonJS loads modules synchronously at runtime via `require()` and `module.exports`, providing `__dirname` and `__filename` wrappers. ES Modules (`"type": "module"` or `.mjs`) use static `import`/`export`, load asynchronously, support top-level `await`, and derive paths via `import.meta.url` (`fileURLToPath`).',
        },
        {
          term: 'node: Built-in Protocol & Core Modules',
          description:
            'Prefixing core module imports with `node:` (`import fs from "node:fs/promises"`) guarantees Node resolves the built-in runtime module rather than a third-party package of the same name and clarifies runtime dependencies.',
        },
        {
          term: 'Cross-Platform Paths (`path.join` vs `path.resolve`)',
          description:
            '`path.join` concatenates segments and normalizes separators without treating `/foo` as root reset, whereas `path.resolve` processes segments right-to-left until forming an absolute path (using `process.cwd()` if no root segment appears). Always use `node:path` rather than manual `/` concatenation.',
        },
        {
          term: 'The `process` Global & Exit Codes',
          description:
            '`process` exposes environment configuration (`process.env`), CLI arguments (`process.argv`), working directory (`process.cwd()`), and standard I/O streams (`stdin`, `stdout`, `stderr`). Exit code `0` signals success; non-zero codes signal failure (avoid calling `process.exit()` abruptly before pending I/O flushes; prefer setting `process.exitCode`).',
        },
        {
          term: 'Buffer & Binary Data Handling',
          description:
            '`Buffer` is a `Uint8Array` subclass representing fixed-length raw binary memory outside V8 string encoding overhead. Use `Buffer.from(str, "utf8")` or `Buffer.alloc(size)` (zero-filled) rather than the unsafe, uninitialized `Buffer.allocUnsafe` unless immediately overwriting every byte.',
        },
        {
          term: 'Non-Blocking File I/O with `node:fs/promises`',
          description:
            'Synchronous `fs.*Sync` functions block the entire single JS thread until disk I/O finishes, stalling all concurrent requests. Server handlers should use `node:fs/promises` (`readFile`, `writeFile`, `stat`) or streams for large files.',
        },
      ],
      bestPractices: [
        'Use the `node:` specifier prefix for all Node.js core module imports.',
        'Avoid `fs.*Sync` calls inside request lifecycles; reserve synchronous APIs strictly for one-time CLI startup scripts.',
        'Prefer `process.exitCode = 1` over `process.exit(1)` so stdout/stderr logs and cleanup handlers finish flushing naturally.',
        'Use `Buffer.alloc()` instead of `Buffer.allocUnsafe()` when creating buffers that may be exposed externally.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'EventEmitter, Streams, Backpressure & HTTP Services',
      summary:
        'Build memory-bounded data pipelines with streams and `stream.pipeline`, handle `EventEmitter` errors safely, and write clean `node:http` services with graceful shutdown.',
      keyConcepts: [
        {
          term: 'EventEmitter Contracts & Unhandled Error Events',
          description:
            '`EventEmitter` (`node:events`) dispatches listeners synchronously in registration order when `emit()` is called. Crucially, if an emitter emits an `"error"` event with no `"error"` listener attached, Node throws the error as an uncaught exception and terminates the process.',
        },
        {
          term: 'Stream Types & Constant-Memory Processing',
          description:
            'Node provides four stream abstractions: `Readable` (data source), `Writable` (destination), `Duplex` (independent read/write channels like TCP sockets), and `Transform` (computes output from input chunks, such as `zlib` compression). Streaming processes gigabyte files using only kilobytes of `highWaterMark` buffer memory.',
        },
        {
          term: 'Backpressure & `stream.pipeline` vs `.pipe()`',
          description:
            'Backpressure occurs when a fast `Readable` outpaces a slow `Writable`: `writable.write()` returns `false`, signaling the producer to pause until `"drain"` fires. Unlike `.pipe()`, `stream.pipeline` (especially `node:stream/promises`) handles backpressure, propagates errors, and destroys all streams on failure or completion.',
        },
        {
          term: 'Core `node:http` Request & Response Streams',
          description:
            'In `http.createServer((req, res) => ...)`, `req` is an `IncomingMessage` (`Readable` stream) and `res` is a `ServerResponse` (`Writable` stream). Headers must be written before body chunks, and `res.end()` signals response completion.',
        },
        {
          term: 'Cryptographic Hashing & Timing-Safe Comparisons',
          description:
            '`node:crypto` provides SHA-256 digests (`createHash`), keyed HMAC signatures (`createHmac`), CSPRNG tokens (`randomBytes` / `randomUUID`), and `crypto.timingSafeEqual`. Comparing API secrets with `===` leaks length/prefix timing differences, whereas `timingSafeEqual` runs in constant time for equal-length buffers.',
        },
        {
          term: 'Graceful Shutdown on SIGTERM / SIGINT',
          description:
            'Container orchestrators send `SIGTERM` before forcing termination. A graceful handler stops accepting new connections via `server.close()`, waits for in-flight requests and database pools to finish, and exits cleanly within a bounded timeout.',
        },
      ],
      bestPractices: [
        'Always register an `"error"` listener on every `EventEmitter` or stream you instantiate.',
        'Always prefer `stream.pipeline` (from `node:stream/promises`) over chaining `.pipe()` manually.',
        'Use `crypto.timingSafeEqual` (checking equal byte lengths first) when verifying signatures or tokens.',
        'Implement `SIGTERM` and `SIGINT` handlers on servers to drain active connections gracefully.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'libuv Event Loop Phases, Worker Threads & Production Diagnostics',
      summary:
        'Master the exact scheduling behavior of `libuv` phases, `nextTick` vs microtasks, thread pool sizing, CPU offloading via Worker Threads, and `AsyncLocalStorage` context propagation.',
      keyConcepts: [
        {
          term: 'libuv Event Loop Phases',
          description:
            'Each tick of the Node.js event loop visits distinct phases in order: **Timers** (`setTimeout`/`setInterval` thresholds), **Pending Callbacks** (deferred system errors), **Idle/Prepare** (internal), **Poll** (retrieving new I/O events and executing I/O callbacks), **Check** (`setImmediate` callbacks), and **Close Callbacks** (`socket.on("close")`).',
        },
        {
          term: 'process.nextTick vs Microtasks vs setImmediate',
          description:
            'Between **every** phase transition and after the current synchronous operation, Node drains the `process.nextTick` queue first, followed by the V8 Promise microtask queue. Only after both queues empty does execution enter the next `libuv` phase (`setImmediate` runs in the Check phase). Recursive `process.nextTick` calls starve I/O polling completely.',
        },
        {
          term: 'The libuv Thread Pool (`UV_THREADPOOL_SIZE`)',
          description:
            'While network sockets use OS-level non-blocking epoll/kqueue/IOCP on a single thread, blocking operations like `fs` calls, `dns.lookup()`, `zlib`, and async `crypto.scrypt`/`pbkdf2` execute on a `libuv` worker pool (default size 4, configurable up to 1024 via `UV_THREADPOOL_SIZE`).',
        },
        {
          term: 'worker_threads vs cluster vs child_process',
          description:
            '`worker_threads` run isolated V8 isolates inside the same process and can share memory via `SharedArrayBuffer`, making them useful for CPU-heavy JS computation. `cluster` forks multiple processes sharing a listening port to scale HTTP throughput across CPU cores. `child_process` spawns external OS programs.',
        },
        {
          term: 'AsyncLocalStorage for Request Context Tracing',
          description:
            '`AsyncLocalStorage` (`node:async_hooks`) creates asynchronous context stores that propagate automatically across Promises, timers, and callbacks initiated inside `als.run(store, fn)`, enabling correlation IDs and per-request logging without threading context arguments through every function.',
        },
        {
          term: 'Path Traversal Defense & Event Loop Monitoring',
          description:
            'Joining untrusted URL paths with a base directory without verifying canonical boundaries allows `../` traversal outside the root; always resolve paths and verify `resolved.startsWith(rootDir + path.sep)`. Monitor loop saturation in production using `perf_hooks.monitorEventLoopDelay`.',
        },
      ],
      bestPractices: [
        'Offload CPU-intensive loops, cryptography, or heavy JSON/data parsing to `worker_threads` so the main event loop remains responsive.',
        'Prefer `setImmediate()` over recursive `process.nextTick()` when deferring work across event loop turns without starving I/O.',
        'Use `AsyncLocalStorage` for per-request trace IDs and metadata instead of module-level mutable variables.',
        'Validate user-supplied file paths against an explicit `path.resolve` root boundary with `path.sep` before touching the filesystem.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'node: Specifier',
      description: 'Explicitly resolves Node.js built-in core modules without package shadowing.',
    },
    {
      item: 'ESM Module Directory',
      description: 'Replaces CommonJS `__dirname` inside ES Module files.',
    },
    {
      item: 'Buffer Allocation',
      description: 'Creates zero-initialized binary memory or encodes UTF-8/hex/base64 payloads.',
    },
    {
      item: 'EventEmitter Error Safety',
      description: 'Prevents uncaught exception crashes when an emitter signals an error event.',
    },
    {
      item: 'stream.pipeline',
      description: 'Composes streams with automatic backpressure management and cleanup on errors.',
    },
    {
      item: 'process.nextTick',
      description: 'Runs callback before microtasks and before the event loop advances to the next phase.',
    },
    {
      item: 'setImmediate',
      description: 'Executes in the `libuv` Check phase immediately after the I/O Poll phase.',
    },
    {
      item: 'AsyncLocalStorage',
      description: 'Preserves per-request asynchronous context across awaits and callbacks.',
    },
    {
      item: 'worker_threads',
      description: 'Executes CPU-bound JavaScript in parallel threads without blocking HTTP I/O.',
    },
    {
      item: 'crypto.timingSafeEqual',
      description: 'Compares equal-length secret buffers in constant time to resist timing attacks.',
    },
  ],
};
