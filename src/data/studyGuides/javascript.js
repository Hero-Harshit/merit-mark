export const javascriptStudyGuide = {
  subjectId: 'javascript',
  subjectName: 'JavaScript',
  title: 'Modern JavaScript (ES6+)',
  subtitle:
    'Scope, closures, prototypes, promises, and how the event loop runs your code.',
  estimatedReadMinutes: 18,
  overview:
    'JavaScript runs in both browsers and servers. Knowing the basics (let/const, arrays, destructuring, closures, and promises) plus how this, prototypes, and microtasks behave will help you read and debug almost any JS code.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Scope, Types, Functions & Immutable Data Patterns',
      summary:
        'Build a solid grounding in ECMAScript variable declarations, value vs reference semantics, equality rules, modern function expressions, and declarative array transformations.',
      keyConcepts: [
        {
          term: 'Block Scope & Temporal Dead Zone (let / const vs var)',
          description:
            '`let` and `const` are block-scoped (`{ ... }`) and remain uninitialized in the Temporal Dead Zone (TDZ) until their declaration line executes, throwing a `ReferenceError` if accessed early. `var` is function-scoped and hoisted with an initial value of `undefined`. Note that `const` prevents binding reassignment, not mutation of referenced objects or arrays.',
        },
        {
          term: 'Primitives vs Object References',
          description:
            'JavaScript has seven primitive types (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`), which are immutable and compared by value. Objects, arrays, and functions are passed and assigned by reference. Historically, `typeof null` evaluates to `"object"` due to a legacy engine representation tag.',
        },
        {
          term: 'Strict Equality (===) vs Abstract Equality (==)',
          description:
            'Strict equality (`===`) compares both type and value without implicit type coercion, whereas `==` performs complex coercions (for example, `"" == 0` is `true`, and `null == undefined` is `true`). `Object.is(a, b)` matches `===` except it treats `NaN` as equal to `NaN` and distinguishes `+0` from `-0`.',
        },
        {
          term: 'Arrow Functions & Lexical Scoping',
          description:
            'Arrow functions (`=>`) provide concise syntax and inherit `this`, `arguments`, and `super` lexically from their enclosing scope rather than binding their own at call time. Because they have no `[[Construct]]` internal method or `prototype` property, arrow functions cannot be invoked with `new`.',
        },
        {
          term: 'Destructuring, Rest & Spread Syntax',
          description:
            'Object and array destructuring unpack values into local bindings with optional defaults (`const { role = "student" } = user`). Rest parameters (`...args`) collect remaining arguments into a real `Array`, while spread syntax (`...items`) performs a shallow copy or expansion into arrays, objects, or function calls.',
        },
        {
          term: 'Declarative Array Methods (map, filter, reduce)',
          description:
            '`map` transforms every element into a new array of equal length, `filter` retains elements passing a predicate, and `reduce` folds elements into a single accumulated value. Unlike `sort`, `reverse`, and `splice`, these methods do not mutate the original array (modern ES2023 also adds `toSorted` and `toReversed`).',
        },
      ],
      codeExamples: [
        {
          title: 'Block Scope, Nullish Coalescing & Safe Object Cloning',
          code: `const defaultConfig = { retries: 3, timeoutMs: 2500 };

function buildRequestConfig(overrides = {}) {
  const retries = overrides.retries ?? defaultConfig.retries;
  const endpoint = overrides.endpoint?.trim() ?? '/api/status';

  return {
    ...defaultConfig,
    ...overrides,
    retries,
    endpoint,
  };
}

// Preserves 0 instead of falling back like || would
const custom = buildRequestConfig({
  retries: 0,
  endpoint: '  /v1/health  ',
});
console.log(custom);
// { retries: 0, timeoutMs: 2500, endpoint: '/v1/health' }`,
          note: 'Using `??` (nullish coalescing) falls back only for `null` and `undefined`, preventing valid falsy numbers like `0` or empty strings from being overwritten.',
        },
        {
          title: 'Transforming Collections with map, filter & reduce',
          code: `const submissions = [
  { id: 's1', score: 84, active: true },
  { id: 's2', score: 42, active: true },
  { id: 's3', score: 91, active: false },
];

const activePassingScores = submissions
  .filter((item) => item.active && item.score > 50)
  .map(({ id, score }) => ({ id, score }));

const totalScore = activePassingScores.reduce(
  (sum, item) => sum + item.score,
  0
);
console.log({ activePassingScores, totalScore });`,
          note: 'Chaining `filter`, `map`, and `reduce` keeps transformation pipelines readable and leaves the source `submissions` array untouched.',
        },
      ],
      bestPractices: [
        'Default to `const` for every binding and switch to `let` only when reassignment is genuinely required; avoid `var` in modern code.',
        'Use `===` (or `Object.is` for `NaN`/`-0` edge cases) to eliminate subtle type-coercion bugs.',
        'Prefer `??` over `||` whenever `0`, `false`, or `""` are valid domain values.',
        'Keep helper functions pure by returning new objects or arrays rather than mutating caller arguments in place.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Closures, Prototypes, `this` Binding & Async Promises',
      summary:
        'Understand how JavaScript resolves `this` dynamically, links objects via prototype chains, preserves private state with closures, and coordinates concurrent work with Promises and `async`/`await`.',
      keyConcepts: [
        {
          term: 'Lexical Closures & Private State',
          description:
            'A closure is formed when a function retains access to variables from its outer lexical environment even after that outer function has returned. Closures enable encapsulated state, memoization caches, and factory functions without exposing internal variables on the returned object.',
        },
        {
          term: 'Dynamic `this` Resolution & Explicit Binding',
          description:
            'For regular functions, `this` depends on the call site: new binding (`new Fn()`), explicit binding (`fn.call`, `fn.apply`, `fn.bind`), implicit method call (`obj.fn()`), or default binding (`undefined` in strict mode, global object in sloppy mode). Detached callbacks lose implicit `this` unless bound or wrapped in an arrow function.',
        },
        {
          term: 'Prototypal Inheritance & ES6 `class` Syntax',
          description:
            'Every object has an internal `[[Prototype]]` link inspected during property lookups via the prototype chain. ES6 `class` declarations are syntactic sugar over constructor functions and prototypes: class methods live on `ClassName.prototype` (shared across instances) while class fields are attached per instance.',
        },
        {
          term: 'Promise States & Combinators',
          description:
            'A `Promise` transitions once from `pending` to either `fulfilled` or `rejected`. `Promise.all` fails fast on the first rejection; `Promise.allSettled` waits for every outcome with status objects; `Promise.race` settles with the first settled promise; `Promise.any` resolves with the first fulfillment or rejects with an `AggregateError`.',
        },
        {
          term: 'async / await & Structured Error Handling',
          description:
            'An `async` function always returns a Promise. `await` suspends execution of the enclosing `async` function until the awaited Promise settles, resuming on the microtask queue. Wrap independent `await` chains in `try / catch` and start concurrent operations before awaiting them.',
        },
        {
          term: 'ES Modules (ESM) Live Bindings',
          description:
            'ES Modules (`import` / `export`) are statically analyzable at parse time, execute in strict mode automatically, and expose live read-only bindings to exported values. Static structure enables bundlers to perform dead-code elimination (tree-shaking).',
        },
      ],
      codeExamples: [
        {
          title: 'Closure-Based Rate Limiter & Explicit `this` Binding',
          code: `function createCounter(initial = 0) {
  let count = initial;
  return {
    increment(step = 1) {
      count += step;
      return count;
    },
    value() {
      return count;
    },
  };
}

const tracker = createCounter(10);
// Safe even when detached from the object
const detachedRead = tracker.value;
console.log(tracker.increment(5)); // 15
console.log(detachedRead()); // 15 (closure keeps count)`,
          note: 'Relying on closure variables rather than `this` inside factory objects makes returned methods safe even when destructured or passed as callbacks.',
        },
        {
          title: 'Parallel Async Requests with Promise.allSettled',
          code: `async function loadDashboard(fetchers) {
  const calls = fetchers.map((fn) => fn());
  const results = await Promise.allSettled(calls);

  const data = [];
  const errors = [];

  for (const outcome of results) {
    if (outcome.status === 'fulfilled') {
      data.push(outcome.value);
    } else {
      errors.push(outcome.reason?.message ?? 'Request failed');
    }
  }

  return { data, errors };
}`,
          note: 'Launching all promises concurrently and inspecting `Promise.allSettled` avoids sequential waterfall delays and allows partial success handling.',
        },
      ],
      bestPractices: [
        'Do not `await` inside a `for` loop when iterations are independent; collect Promises and await `Promise.all` or `Promise.allSettled` instead.',
        'Always attach `.catch()` or wrap `await` in `try / catch` to prevent unhandled promise rejections.',
        'Define shared instance methods on `class` prototypes rather than creating duplicate arrow methods in constructors unless callback binding is explicitly needed.',
        'Keep ES Module exports static and free of top-level side effects so bundlers can tree-shake unused modules cleanly.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Event Loop Microtasks, Metaprogramming & Memory Semantics',
      summary:
        'Examine the exact scheduling order of synchronous frames, microtasks, and macrotasks, alongside `Proxy`/`Reflect`, lazy generators, and weak reference memory patterns.',
      keyConcepts: [
        {
          term: 'Call Stack, Microtask Queue & Macrotask Queue',
          description:
            'After the synchronous call stack empties, the engine drains the entire microtask queue (`Promise.then/catch/finally`, `queueMicrotask`, `MutationObserver`), including newly enqueued microtasks, before moving to the next macrotask (`setTimeout`, `setInterval`, I/O callbacks) or rendering frame.',
        },
        {
          term: 'Iterators, Generators & Async Iteration',
          description:
            'An iterable implements `[Symbol.iterator]()` returning an object with `next() -> { value, done }`. Generator functions (`function*`) pause at `yield` and resume on demand, enabling lazy infinite sequences. `async function*` pairs with `for await...of` for streaming paginated or chunked data.',
        },
        {
          term: 'Property Descriptors, freeze & Proxy / Reflect',
          description:
            'Object properties carry descriptors (`value`, `writable`, `enumerable`, `configurable`, or `get`/`set`). `Object.freeze` enforces shallow immutability only. `Proxy` intercepts fundamental operations (`get`, `set`, `has`, `deleteProperty`) and pairs with `Reflect` to forward default behavior accurately.',
        },
        {
          term: 'WeakMap, WeakSet & Garbage Collection Reachability',
          description:
            'Garbage collectors reclaim objects unreachable from root references. `WeakMap` keys and `WeakSet` values must be objects (or non-registered symbols) and are held weakly, allowing unused keys to be collected automatically without memory leaks (great for private metadata or per-object caches).',
        },
        {
          term: 'Deep Copying with structuredClone',
          description:
            'Object spread (`{ ...obj }`) and `Object.assign` copy only top-level properties, leaving nested objects shared. `structuredClone(value)` performs a deep clone supporting circular references, `Date`, `Map`, `Set`, and typed arrays (though functions and DOM nodes cannot be cloned).',
        },
        {
          term: 'Cancellation with AbortController',
          description:
            '`AbortController` produces an `AbortSignal` passed to `fetch`, event listeners, and custom async workflows. Calling `controller.abort()` rejects in-flight requests cleanly and removes registered listeners automatically when `{ signal }` is supplied to `addEventListener`.',
        },
      ],
      codeExamples: [
        {
          title: 'Event Loop Priority: Sync vs Microtask vs Macrotask',
          code: `console.log('1: sync start');

setTimeout(() => console.log('4: macrotask timer'), 0);

Promise.resolve()
  .then(() => {
    console.log('2: microtask 1');
    queueMicrotask(() => console.log('3: nested microtask 2'));
  });

console.log('1b: sync end');
// Output: 1 -> 1b -> 2 -> 3 -> 4`,
          note: 'All microtasks, including microtasks scheduled inside another microtask, execute before the engine picks up the `setTimeout` macrotask.',
        },
        {
          title: 'Validated State Guard with Proxy, Reflect & WeakMap',
          code: `const auditLog = new WeakMap();

function createValidatedRecord(target) {
  auditLog.set(target, { updates: 0 });

  return new Proxy(target, {
    set(obj, prop, value, receiver) {
      const invalid =
        typeof value !== 'number' || value < 0 || value > 100;
      if (prop === 'score' && invalid) {
        throw new RangeError('Score must be 0 to 100.');
      }
      const meta = auditLog.get(obj);
      if (meta) meta.updates += 1;
      return Reflect.set(obj, prop, value, receiver);
    },
  });
}`,
          note: 'Returning `Reflect.set(...)` preserves proper invariant checks and prototype setter `this` forwarding (`receiver`), while `WeakMap` avoids retaining stale objects.',
        },
      ],
      bestPractices: [
        'Never create unbounded recursive `queueMicrotask` or Promise chains, as microtask draining starves timers and UI painting.',
        'Use `WeakMap` when associating metadata with external objects whose lifecycles you do not control.',
        'Pass an `AbortSignal` into async fetches and `addEventListener` registrations to prevent leaked listeners and stale state updates.',
        'Remember `Object.freeze` is shallow; recursively freeze nested structures or use `structuredClone` when true isolation is required.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'const / let',
      syntax: 'const id = 1; let count = 0;',
      description: 'Block-scoped declarations subject to Temporal Dead Zone before initialization.',
    },
    {
      item: 'Strict Equality & Object.is',
      syntax: 'a === b; Object.is(NaN, NaN);',
      description: 'Type-safe comparison without coercion; `Object.is` also matches `NaN` and distinguishes `-0`.',
    },
    {
      item: 'Optional Chaining & Nullish',
      syntax: 'user?.profile?.name ?? "Guest"',
      description: 'Short-circuits `null`/`undefined` property reads and falls back only on nullish values.',
    },
    {
      item: 'Array.prototype.reduce',
      syntax: 'arr.reduce((acc, cur) => acc + cur, 0)',
      description: 'Folds array elements into a single accumulated value without mutating the source array.',
    },
    {
      item: 'Explicit `this` Binding',
      syntax: 'fn.call(ctx, a) / fn.bind(ctx)',
      description: 'Sets `this` explicitly for regular functions (`bind` returns a permanently bound function).',
    },
    {
      item: 'Promise.allSettled',
      syntax: 'await Promise.allSettled(tasks)',
      description: 'Runs tasks concurrently and collects every `{ status, value | reason }` outcome.',
    },
    {
      item: 'queueMicrotask',
      syntax: 'queueMicrotask(() => runNext())',
      description: 'Schedules a callback on the microtask queue before the next macrotask or paint.',
    },
    {
      item: 'Generator Function',
      syntax: 'function* seq() { yield 1; }',
      description: 'Produces a lazy iterator whose execution pauses and resumes across `yield` points.',
    },
    {
      item: 'Proxy & Reflect',
      syntax: 'new Proxy(obj, { get(t, k, r) { return Reflect.get(t, k, r); } })',
      description: 'Intercepts object operations while delegating standard semantics safely via `Reflect`.',
    },
    {
      item: 'WeakMap / structuredClone',
      syntax: 'new WeakMap(); structuredClone(obj);',
      description: 'Weakly held object-keyed map for leak-free metadata and native deep object cloning.',
    },
  ],
};
