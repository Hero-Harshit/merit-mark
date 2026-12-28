export const javascriptQuestions = [
  // ── TIER 1: Easy / Very Easy (1–10) ───────────────────────────────────────
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Variables & Constants',
    question: 'What happens at runtime if you try to reassign a variable declared with `const`?',
    codeSnippet: `const maxRetries = 3;
maxRetries = 5;`,
    options: [
      'The value silently stays 3 without throwing an error',
      'JavaScript throws a TypeError for assigning to a constant variable',
      'The variable converts automatically to let and becomes 5',
      'JavaScript throws a SyntaxError before execution begins',
    ],
    correctAnswer: 'JavaScript throws a TypeError for assigning to a constant variable',
    explanation:
      '`const` creates a read-only binding. Attempting to reassign that binding throws a TypeError at runtime.',
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Primitives & typeof',
    question: 'What string does the `typeof` operator return when evaluated on `null`?',
    codeSnippet: `console.log(typeof null);`,
    options: [`'null'`, `'undefined'`, `'object'`, `'boolean'`],
    correctAnswer: `'object'`,
    explanation:
      'Due to a longstanding quirk in the original JavaScript implementation preserved for backward compatibility, `typeof null` returns `\'object\'`.',
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Equality Operators',
    question: 'How does the strict equality operator (`===`) differ from loose equality (`==`)?',
    options: [
      '=== checks both value and type without performing type coercion',
      '=== compares object references deeply, while == compares shallowly',
      '=== converts strings to numbers before comparing values',
      '=== is only valid for primitive strings and numbers',
    ],
    correctAnswer: '=== checks both value and type without performing type coercion',
    explanation:
      'Strict equality (`===`) returns false immediately if the two operands have different types, whereas `==` coerces operands to a common type.',
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Array Transformation',
    question:
      'Which Array method returns a new array containing the result of calling a callback on every element without mutating the original array?',
    options: ['forEach()', 'splice()', 'push()', 'map()'],
    correctAnswer: 'map()',
    explanation:
      '`Array.prototype.map()` builds and returns a new array from the callback return values, whereas `forEach()` returns `undefined` and `splice()`/`push()` mutate in place.',
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Template Literals',
    question: 'Which syntax correctly embeds the variable `score` inside a template literal string?',
    options: [
      '`"Score: ${score}"`',
      '`` `Score: ${score}` ``',
      "`'Score: #{score}'`",
      '`` `Score: {{score}}` ``',
    ],
    correctAnswer: '`` `Score: ${score}` ``',
    explanation:
      'Template literals are wrapped in backtick characters and interpolate expressions using `${...}`.',
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Truthy & Falsy Values',
    question: 'Which of the following JavaScript values is truthy when evaluated in an `if` condition?',
    options: [`'false'`, `0`, `''`, `NaN`],
    correctAnswer: `'false'`,
    explanation:
      'Every non-empty string, including `\'false\'`, is truthy. `0`, `""`, `null`, `undefined`, `NaN`, and `false` are all falsy.',
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Object Property Access',
    question: 'Given the object below, which expression accesses the value `\'admin\'` without a syntax error?',
    codeSnippet: `const account = {
  name: 'Ada',
  'user-role': 'admin',
};`,
    options: [
      'account.user-role',
      'account->user-role',
      `account['user-role']`,
      `account::'user-role'`,
    ],
    correctAnswer: `account['user-role']`,
    explanation:
      'Property names containing hyphens are not valid identifiers for dot notation and must be accessed with bracket notation (`account[\'user-role\']`).',
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Functions',
    question:
      'What does a JavaScript function return if execution reaches the closing brace without encountering a `return` statement?',
    options: ['null', '0', 'false', 'undefined'],
    correctAnswer: 'undefined',
    explanation:
      'Functions without an explicit `return value;` statement implicitly return `undefined` (unless invoked as a constructor with `new`).',
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'JSON Serialization',
    question: 'Which built-in method converts a JavaScript object into a JSON-formatted string?',
    options: ['JSON.stringify()', 'JSON.parse()', 'Object.toString()', 'String.fromJSON()'],
    correctAnswer: 'JSON.stringify()',
    explanation:
      '`JSON.stringify()` serializes a JavaScript value into a JSON string, while `JSON.parse()` parses a JSON string back into a value.',
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Array Mutation',
    question: 'What does `items.push(40)` return in the snippet below?',
    codeSnippet: `const items = [10, 20, 30];
const result = items.push(40);`,
    options: ['40', '[10, 20, 30, 40]', '4', 'undefined'],
    correctAnswer: '4',
    explanation:
      '`Array.prototype.push()` appends elements to the array in place and returns the new `length` of the array (`4`).',
  },

  // ── TIER 2: Medium (11–20) ────────────────────────────────────────────────
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Closures & Loop Scoping',
    question: 'What does the following snippet log to the console?',
    codeSnippet: `const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns[0](), fns[2]());`,
    options: ['0 2', '0 3', '2 2', '3 3'],
    correctAnswer: '3 3',
    explanation:
      '`var` creates a single function-scoped binding for `i` shared by all three closures; when they run after the loop finishes, `i` is `3`.',
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Event Loop & Microtasks',
    question: 'In what order do the numbers print when this script runs?',
    codeSnippet: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
    options: ['1, 4, 3, 2', '1, 4, 2, 3', '1, 3, 4, 2', '1, 2, 3, 4'],
    correctAnswer: '1, 4, 3, 2',
    explanation:
      'Synchronous logs (`1`, `4`) run first, then the microtask queue (`Promise.then` logging `3`) drains completely before the next timer task (`2`).',
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`this` Binding',
    question: 'What happens when `readFn()` is called in strict mode?',
    codeSnippet: `'use strict';
const counter = {
  count: 5,
  read() {
    return this.count;
  },
};
const readFn = counter.read;
console.log(readFn());`,
    options: [
      'It logs 5',
      'It throws a TypeError because this is undefined',
      'It logs undefined without throwing',
      'It logs NaN',
    ],
    correctAnswer: 'It throws a TypeError because this is undefined',
    explanation:
      'Extracting `counter.read` into `readFn` loses the receiver binding; invoking `readFn()` in strict mode sets `this` to `undefined`, throwing a TypeError on `this.count`.',
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Nullish Coalescing vs Logical OR',
    question: 'What does `console.log(port ?? 3000, port || 3000)` output when `port` is `0`?',
    codeSnippet: `const port = 0;
console.log(port ?? 3000, port || 3000);`,
    options: ['3000 3000', '0 0', '0 3000', '3000 0'],
    correctAnswer: '0 3000',
    explanation:
      'Nullish coalescing (`??`) falls back only for `null` or `undefined`, keeping `0`, whereas `||` treats `0` as falsy and evaluates to `3000`.',
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Temporal Dead Zone (TDZ)',
    question: 'What is the outcome of executing this block?',
    codeSnippet: `let x = 10;
{
  console.log(x);
  let x = 20;
}`,
    options: [
      'It logs 10',
      'It logs undefined',
      'It logs 20',
      'It throws a ReferenceError due to the Temporal Dead Zone',
    ],
    correctAnswer: 'It throws a ReferenceError due to the Temporal Dead Zone',
    explanation:
      'The inner `let x` declaration is hoisted to the top of the block scope, shadowing the outer `x` and leaving `x` uninitialized in the TDZ at `console.log(x)`.',
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Object Spread & Shallow Copying',
    question: 'What value does `original.meta.version` hold after the assignment to `clone.meta.version`?',
    codeSnippet: `const original = { name: 'doc', meta: { version: 1 } };
const clone = { ...original };
clone.meta.version = 2;
console.log(original.meta.version);`,
    options: ['2', '1', 'undefined', 'A TypeError is thrown'],
    correctAnswer: '2',
    explanation:
      'Object spread (`{ ...original }`) performs a shallow copy, so `clone.meta` and `original.meta` reference the same nested object.',
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Promise Combinators',
    question:
      'When `Promise.allSettled([Promise.resolve("ok"), Promise.reject("err")])` settles, what does it produce?',
    options: [
      'A rejected Promise with reason "err"',
      'A fulfilled Promise resolving to [{ status: "fulfilled", value: "ok" }, { status: "rejected", reason: "err" }]',
      'A fulfilled Promise resolving to ["ok", undefined]',
      'A fulfilled Promise resolving only to ["ok"]',
    ],
    correctAnswer:
      'A fulfilled Promise resolving to [{ status: "fulfilled", value: "ok" }, { status: "rejected", reason: "err" }]',
    explanation:
      '`Promise.allSettled()` waits for every input promise to settle and always fulfills with an array of outcome descriptor objects.',
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Map vs Plain Object Keys',
    question:
      'Why does using two distinct objects `k1` and `k2` as keys work cleanly in a `Map` while colliding in a plain `{}`?',
    options: [
      'Plain objects automatically freeze keys upon insertion',
      'Map hashes keys using JSON.stringify internally',
      'Plain objects coerce non-Symbol keys to strings (both become "[object Object]"), whereas Map compares keys directly by identity',
      'Plain objects reject non-string keys with a TypeError',
    ],
    correctAnswer:
      'Plain objects coerce non-Symbol keys to strings (both become "[object Object]"), whereas Map compares keys directly by identity',
    explanation:
      'Plain object keys can only be strings or Symbols, so `{}` converts `k1` and `k2` to `"[object Object]"`. `Map` supports arbitrary values as keys using `SameValueZero`.',
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Null-Prototype Objects',
    question: 'What is true about an object created via `const dict = Object.create(null);`?',
    options: [
      'It is deeply frozen and cannot accept new properties',
      'It inherits directly from Array.prototype',
      'Keys added to it cannot be iterated with Object.keys()',
      'It has no prototype chain, so methods like dict.hasOwnProperty are undefined',
    ],
    correctAnswer:
      'It has no prototype chain, so methods like dict.hasOwnProperty are undefined',
    explanation:
      '`Object.create(null)` sets `[[Prototype]]` to `null`, excluding `Object.prototype` properties like `toString` and `hasOwnProperty` (making `Object.hasOwn(dict, key)` safer).',
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Destructuring Default Values',
    question: 'What does `console.log(a, b)` print after destructuring?',
    codeSnippet: `const { a = 1, b = 2 } = { a: undefined, b: null };
console.log(a, b);`,
    options: ['1 2', '1 null', 'undefined null', 'undefined 2'],
    correctAnswer: '1 null',
    explanation:
      'Destructuring default values trigger strictly when the extracted property value is `undefined`. Because `b` is `null`, its default `2` is not used.',
  },

  // ── TIER 3: Extremely Hard (21–30) ────────────────────────────────────────
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'ECMA-262 Promise Assimilation Timing',
    question:
      'In what exact order do the numbers print per ECMAScript Promise thenable-resolution microtask rules?',
    codeSnippet: `Promise.resolve()
  .then(() => {
    console.log(0);
    return Promise.resolve(4);
  })
  .then((res) => {
    console.log(res);
  });

Promise.resolve()
  .then(() => console.log(1))
  .then(() => console.log(2))
  .then(() => console.log(3))
  .then(() => console.log(5));`,
    options: [
      '0, 1, 2, 3, 4, 5',
      '0, 1, 4, 2, 3, 5',
      '0, 4, 1, 2, 3, 5',
      '0, 1, 2, 4, 3, 5',
    ],
    correctAnswer: '0, 1, 2, 3, 4, 5',
    explanation:
      'Returning `Promise.resolve(4)` from `.then()` enqueues `NewPromiseResolveThenableJob` (1st microtask turn) which calls `.then()` on the inner promise (2nd microtask turn) before resolving the outer promise to schedule `console.log(4)`.',
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Async Functions: `return` vs `return await`',
    question: 'What happens when `await runCheck()` executes?',
    codeSnippet: `async function failAsync() {
  throw new Error('boom');
}

async function runCheck() {
  try {
    return failAsync();
  } catch {
    return 'recovered';
  }
}`,
    options: [
      'runCheck() resolves to "recovered"',
      'runCheck() rejects with Error("boom") because catch is bypassed',
      'runCheck() resolves to undefined',
      'JavaScript throws a SyntaxError for returning a Promise inside try',
    ],
    correctAnswer: 'runCheck() rejects with Error("boom") because catch is bypassed',
    explanation:
      'Without `return await`, `runCheck` exits the `try` block immediately after obtaining the pending Promise from `failAsync()`, so its rejection is never intercepted by `catch`.',
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Proxy Essential Invariants',
    question:
      'Suppose `target` has an own property `x: 10` configured with `{ writable: false, configurable: false }`. What happens if a Proxy `get` trap intercepts `proxy.x` and returns `20`?',
    codeSnippet: `const target = {};
Object.defineProperty(target, 'x', { value: 10, writable: false, configurable: false });
const proxy = new Proxy(target, { get: () => 20 });
console.log(proxy.x);`,
    options: [
      'It logs 20 because Proxy traps always override target descriptors',
      'It logs 10 because the engine silently ignores the trap return value',
      'It throws a TypeError for violating the Proxy [[Get]] invariant',
      'It logs undefined',
    ],
    correctAnswer: 'It throws a TypeError for violating the Proxy [[Get]] invariant',
    explanation:
      'ECMA-262 enforces essential object invariants on Proxy traps: for a non-configurable, non-writable own data property, the `get` trap must return the exact `SameValue` as the target property or throw a `TypeError`.',
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'WeakRef & FinalizationRegistry Liveness',
    question:
      'Under the ECMAScript `WeakRef` specification, what is guaranteed if an object `obj` is wrapped in `new WeakRef(obj)` and its strong reference is cleared within the same synchronous job?',
    options: [
      'weakRef.deref() immediately returns undefined after `obj = null`',
      'FinalizationRegistry cleanup callbacks run synchronously right after `obj = null`',
      'weakRef.deref() throws a ReferenceError once strong references drop to zero',
      'weakRef.deref() continues to return the object for the rest of that synchronous execution turn (KeepDuringJob)',
    ],
    correctAnswer:
      'weakRef.deref() continues to return the object for the rest of that synchronous execution turn (KeepDuringJob)',
    explanation:
      'ECMA-262 adds `deref()` targets to the job-scoped `[[KeptAlive]]` set (`AddToKeptObjects`), preventing a single synchronous turn from observing a `WeakRef` switch from alive to collected mid-execution.',
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Completion Records in `try / finally`',
    question: 'What is the result of invoking `execute()` below?',
    codeSnippet: `function execute() {
  try {
    throw new Error('abrupt');
  } finally {
    return 'completed';
  }
}`,
    options: [
      'It returns "completed" and suppresses the Error',
      'It throws Error("abrupt") after running finally',
      'It returns undefined because both blocks have abrupt completions',
      'It throws a SyntaxError because return is disallowed in finally',
    ],
    correctAnswer: 'It returns "completed" and suppresses the Error',
    explanation:
      'Per ECMA-262 `TryStatement` evaluation, if the `finally` block produces an abrupt completion (`return`, `throw`, `break`, or `continue`), it overrides the completion record produced by the `try` block.',
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Built-in Subclassing & `Symbol.species`',
    question: 'What does `console.log(b instanceof TrackedArray, b instanceof Array)` output?',
    codeSnippet: `class TrackedArray extends Array {
  static get [Symbol.species]() {
    return Array;
  }
}
const a = new TrackedArray(1, 2, 3);
const b = a.map((n) => n * 2);
console.log(b instanceof TrackedArray, b instanceof Array);`,
    options: ['true true', 'false true', 'true false', 'false false'],
    correctAnswer: 'false true',
    explanation:
      '`Array.prototype.map` invokes `ArraySpeciesCreate`, which reads `a.constructor[Symbol.species]` (`Array`) to construct the derived array, making `b` a plain `Array`.',
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Equality Algorithms (`SameValue` vs `SameValueZero` vs `===`)',
    question:
      'Which comparison summary accurately distinguishes `===`, `Object.is()`, and `Set`/`Map` key matching (`SameValueZero`)?',
    options: [
      'Object.is treats NaN === NaN as true and +0 === -0 as false; Set/Map treat NaN as equal to NaN and +0 as equal to -0; === treats NaN === NaN as false and +0 === -0 as true',
      'Object.is and Set/Map behave identically for both NaN and -0/+0',
      'Set/Map use strict equality (===), so adding NaN twice creates two entries',
      'Object.is treats +0 and -0 as equal, while === distinguishes them',
    ],
    correctAnswer:
      'Object.is treats NaN === NaN as true and +0 === -0 as false; Set/Map treat NaN as equal to NaN and +0 as equal to -0; === treats NaN === NaN as false and +0 === -0 as true',
    explanation:
      '`Object.is` implements `SameValue`, `Set`/`Map` implement `SameValueZero` (differing from `SameValue` only on `-0`/`+0`), and `===` implements `IsStrictlyEqual`.',
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Generator `return()` & `try / finally`',
    question: 'What values are logged by the three `console.log` calls?',
    codeSnippet: `function* stream() {
  try {
    yield 1;
    yield 2;
  } finally {
    yield 'cleanup';
  }
}
const g = stream();
console.log(g.next().value);
console.log(g.return('done').value);
console.log(g.next().value);`,
    options: [
      '1, "done", undefined',
      '1, 2, "cleanup"',
      '1, "cleanup", "done"',
      '1, "cleanup", undefined',
    ],
    correctAnswer: '1, "cleanup", "done"',
    explanation:
      '`g.return("done")` injects a return completion at `yield 1`, which enters the `finally` block and pauses at `yield "cleanup"`. The next `g.next()` finishes `finally` and completes with the deferred return value `"done"`.',
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Direct vs Indirect `eval`',
    question:
      'Assuming no global variable `secret` exists, what does `inspect()` return when using indirect `eval`?',
    codeSnippet: `function inspect() {
  const secret = 42;
  return (0, eval)('typeof secret');
}`,
    options: [`'number'`, `'undefined'`, `'object'`, 'It throws a ReferenceError'],
    correctAnswer: `'undefined'`,
    explanation:
      'Calling `(0, eval)(...)` is an indirect `eval` invocation, which evaluates code in the global scope rather than `inspect()`\'s local lexical environment.',
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'SharedArrayBuffer & `Atomics.wait` Agent Restrictions',
    question:
      'Why does calling `Atomics.wait(int32View, 0, 0)` on a browser main UI thread throw a `TypeError`?',
    options: [
      'SharedArrayBuffer is completely disabled on all browser threads',
      'Atomics.wait only operates on Float64Array views',
      'Atomics.wait requires a negative timeout value on main threads',
      'Agents with [[CanBlock]] set to false (like the browser main thread) cannot synchronously block; Atomics.waitAsync or a Worker thread must be used instead',
    ],
    correctAnswer:
      'Agents with [[CanBlock]] set to false (like the browser main thread) cannot synchronously block; Atomics.waitAsync or a Worker thread must be used instead',
    explanation:
      'ECMA-262 `AgentCanSuspend()` forbids synchronous thread blocking on agents where `[[CanBlock]]` is `false` so UI threads cannot deadlock; `Atomics.waitAsync` returns a Promise instead.',
  },
];
