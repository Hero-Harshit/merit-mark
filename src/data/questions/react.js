export const reactQuestions = [
  // ── TIER 1: Easy / Very Easy (1–10) ───────────────────────────────────────
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'JSX Component Naming',
    question: 'Why must custom React function components begin with an uppercase letter in JSX?',
    options: [
      'JSX treats lowercase tags like <card /> as built-in HTML strings, whereas uppercase names like <Card /> reference component functions',
      'JavaScript forbids lowercase function declarations inside modules',
      'React only attaches event listeners to uppercase components',
      'Lowercase components cannot accept props in JSX',
    ],
    correctAnswer:
      'JSX treats lowercase tags like <card /> as built-in HTML strings, whereas uppercase names like <Card /> reference component functions',
    explanation:
      'JSX compiles `<card />` into `jsx("card", ...)` (a DOM tag string), while `<Card />` compiles into `jsx(Card, ...)` (a JavaScript identifier).',
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: '`useState` Hook Basics',
    question: 'What does calling `useState(initialValue)` return inside a function component?',
    options: [
      'Only the current state value directly',
      'A two-element array containing the current state value and a state updater function',
      'A Promise that resolves whenever the state changes',
      'An object with { get, set } methods',
    ],
    correctAnswer:
      'A two-element array containing the current state value and a state updater function',
    explanation:
      '`useState` returns `[state, setState]`, allowing array destructuring to read the current value and schedule updates.',
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'List Keys',
    question:
      'What is the primary reason React requires a stable, unique `key` prop when rendering arrays of elements?',
    options: [
      'It automatically sorts the rendered list alphabetically',
      'It exposes the item ID as a data-key HTML attribute in the DOM',
      'It lets React match elements across renders to track additions, removals, and reorders',
      'It prevents the parent component from re-rendering',
    ],
    correctAnswer:
      'It lets React match elements across renders to track additions, removals, and reorders',
    explanation:
      'Stable keys give React identity continuity between render passes so state and DOM nodes stay paired with the right list item.',
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Props Immutability',
    question: 'How should a React component treat the `props` object it receives?',
    options: [
      'Mutate props directly whenever local edits are needed',
      'Delete unused keys from props before returning JSX',
      'Assign default values directly onto props.title',
      'Treat props as read-only inputs and manage changes through state or callbacks',
    ],
    correctAnswer:
      'Treat props as read-only inputs and manage changes through state or callbacks',
    explanation:
      'React components must be pure with respect to their props; mutating `props` violates one-way data flow and causes unpredictable rendering.',
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Conditional Rendering with `&&`',
    question: 'What subtle UI issue occurs when rendering `{count && <Badge />}` if `count` is `0`?',
    codeSnippet: `function Notifications({ count }) {
  return <div>{count && <Badge count={count} />}</div>;
}`,
    options: [
      'React renders the digit 0 inside the <div>',
      'React throws a runtime error because 0 is not a ReactElement',
      'React renders <Badge count={0} /> anyway',
      'React renders nothing at all',
    ],
    correctAnswer: 'React renders the digit 0 inside the <div>',
    explanation:
      'In JavaScript, `0 && <Badge />` evaluates to `0`. Unlike `false`, `null`, or `undefined`, React renders the number `0` as text.',
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'React Fragments',
    question: 'Why do developers wrap adjacent JSX elements in a Fragment (`<>...</>`)?',
    options: [
      'To isolate component CSS styles automatically',
      'To return multiple sibling elements from a component without adding an extra wrapper DOM node',
      'To memoize the children against parent re-renders',
      'To convert HTML elements into Web Components',
    ],
    correctAnswer:
      'To return multiple sibling elements from a component without adding an extra wrapper DOM node',
    explanation:
      'A Fragment groups multiple JSX children into a single return expression while keeping the rendered DOM structure flat.',
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'JSX Event Handlers',
    question: 'Which JSX prop syntax properly registers `handleSubmit` to run only when the button is clicked?',
    options: [
      '<button onClick={handleSubmit()}>Save</button>',
      '<button onclick="handleSubmit()">Save</button>',
      '<button onClick={handleSubmit}>Save</button>',
      '<button onClick={{ handleSubmit }}>Save</button>',
    ],
    correctAnswer: '<button onClick={handleSubmit}>Save</button>',
    explanation:
      'Passing `handleSubmit` passes the function reference. Writing `handleSubmit()` calls the function immediately during render.',
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Controlled Form Inputs',
    question: 'What defines a "controlled" `<input>` element in React?',
    options: [
      'It reads its text solely from document.getElementById() on form submission',
      'It uses defaultValue without an onChange handler',
      'It disables browser autocomplete and spellcheck',
      'Its displayed value is bound to React state via `value` and updated via `onChange`',
    ],
    correctAnswer:
      'Its displayed value is bound to React state via `value` and updated via `onChange`',
    explanation:
      'A controlled input makes React state the single source of truth for the input value at every keystroke.',
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: '`useEffect` Dependency Array',
    question:
      'In a standard production build, how often does a `useEffect(fn, [])` callback with an empty dependency array run for a mounted component instance?',
    options: [
      'After every single re-render of the component',
      'Once after the initial mount (with its cleanup running when the component unmounts)',
      'Never; an empty array disables the effect completely',
      'Only when props change',
    ],
    correctAnswer:
      'Once after the initial mount (with its cleanup running when the component unmounts)',
    explanation:
      'An empty dependency array `[]` tells React the effect depends on no reactive render values, so it runs on mount and cleans up on unmount.',
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Lifting State Up',
    question:
      'When two sibling components need to display and edit the same synchronized piece of state, what is the idiomatic React solution?',
    options: [
      'Lift the state into their closest common parent and pass the value and update callback down as props',
      'Duplicate the useState hook in both siblings and sync them with setInterval',
      'Store the shared state inside window.localStorage on every keystroke',
      'Mutate a shared module-level global variable during render',
    ],
    correctAnswer:
      'Lift the state into their closest common parent and pass the value and update callback down as props',
    explanation:
      'Lifting state up keeps a single source of truth in the nearest common ancestor so both siblings stay consistent.',
  },

  // ── TIER 2: Medium (11–20) ────────────────────────────────────────────────
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'State Snapshots & Batched Updates',
    question: 'What number does the button display after a user clicks it once?',
    codeSnippet: `function Counter() {
  const [count, setCount] = useState(0);
  function handleTriple() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }
  return <button onClick={handleTriple}>{count}</button>;
}`,
    options: ['3', '0', '1', '2'],
    correctAnswer: '1',
    explanation:
      'Within `handleTriple`, `count` is fixed to `0` from that render\'s closure snapshot, so all three calls enqueue `setCount(0 + 1)`. Using `c => c + 1` increments to `3`.',
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`useEffect` Cleanup Execution Timing',
    question:
      'When a `useEffect` dependency changes and causes a re-render, when does the previous effect\'s cleanup function run?',
    options: [
      'Synchronously before the component function body re-executes',
      'Only when the entire component unmounts from the tree',
      'Simultaneously before DOM updates are committed',
      'After React commits the new DOM for the re-render, right before invoking the new effect callback',
    ],
    correctAnswer:
      'After React commits the new DOM for the re-render, right before invoking the new effect callback',
    explanation:
      'React commits the updated render first, then flushes passive effects by running the previous render\'s cleanup before running the new render\'s effect.',
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`useRef` vs `useState`',
    question: 'Why does changing `countRef.current = countRef.current + 1` fail to update the JSX on screen?',
    options: [
      'Mutating ref.current updates a persistent plain object property without scheduling a React re-render',
      'useRef values are frozen after the first render',
      'React resets ref.current to its initial value on every click',
      'useRef only works for DOM elements and rejects numbers',
    ],
    correctAnswer:
      'Mutating ref.current updates a persistent plain object property without scheduling a React re-render',
    explanation:
      '`useRef` provides a mutable box preserved across renders, intentionally decoupled from React\'s re-render queue.',
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`useLayoutEffect` vs `useEffect`',
    question: 'When is `useLayoutEffect` specifically needed instead of `useEffect`?',
    options: [
      'For all asynchronous fetch requests to improve performance',
      'When measuring DOM geometry (such as getBoundingClientRect) and updating layout/state before the browser paints to prevent visual flicker',
      'Whenever a component subscribes to WebSocket messages',
      'Whenever an effect needs a cleanup function',
    ],
    correctAnswer:
      'When measuring DOM geometry (such as getBoundingClientRect) and updating layout/state before the browser paints to prevent visual flicker',
    explanation:
      '`useLayoutEffect` runs synchronously after DOM mutation and before browser paint, avoiding the one-frame flash of unadjusted layout.',
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`React.memo` & `useCallback`',
    question:
      'Why does wrapping `Child` in `React.memo(Child)` still re-render `Child` whenever the parent re-renders if the parent passes `onAction={() => save(id)}`?',
    options: [
      'React.memo ignores function props completely',
      'Arrow functions always throw off the React key reconciliation algorithm',
      'Each parent render creates a brand-new function reference, failing React.memo\'s shallow Object.is prop comparison',
      'React.memo only prevents re-renders triggered by Context, not parent state',
    ],
    correctAnswer:
      'Each parent render creates a brand-new function reference, failing React.memo\'s shallow Object.is prop comparison',
    explanation:
      '`React.memo` compares previous and next props with `Object.is`. An inline arrow creates a fresh function identity each render unless stabilized with `useCallback`.',
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Context Propagation',
    question:
      'What happens when `<AppContext.Provider value={{ user, theme }}>` re-renders with a new inline object literal for `value`?',
    options: [
      'Only consumers that read the specific property that changed re-render',
      'React performs a deep equality check on the value object before notifying consumers',
      'Consumers wrapped in React.memo never re-render when context changes',
      'Every descendant calling useContext(AppContext) re-renders because the value object identity changed',
    ],
    correctAnswer:
      'Every descendant calling useContext(AppContext) re-renders because the value object identity changed',
    explanation:
      'Context propagates updates via `Object.is(prevValue, nextValue)`. A fresh inline object changes reference on every provider render, waking all consumers unless memoized.',
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Resetting State with `key`',
    question:
      'How can a parent component cleanly reset all internal state inside `<ProfileEditor userId={id} />` whenever `id` changes?',
    options: [
      'Render <ProfileEditor key={id} userId={id} /> so React unmounts the old instance and mounts a fresh one',
      'Pass reset={true} and mutate hooks conditionally',
      'Wrap ProfileEditor in React.memo',
      'Call ProfileEditor.resetState() directly on the function component',
    ],
    correctAnswer:
      'Render <ProfileEditor key={id} userId={id} /> so React unmounts the old instance and mounts a fresh one',
    explanation:
      'Changing a component\'s `key` instructs React\'s reconciler that it is a different component instance, discarding the prior state and mounting fresh.',
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: '`useReducer` Dispatch Identity',
    question:
      'Why is it safe to omit the `dispatch` function returned by `useReducer` from `useEffect` dependency arrays?',
    options: [
      'useReducer automatically disables exhaustive-deps checks for the entire file',
      'React guarantees that dispatch keeps the exact same function reference across all renders of that component',
      'dispatch is stored globally on window',
      'useEffect ignores functions in dependency arrays',
    ],
    correctAnswer:
      'React guarantees that dispatch keeps the exact same function reference across all renders of that component',
    explanation:
      'Just like `useState` setters, `useReducer`\'s `dispatch` identity is guaranteed stable across re-renders for the lifetime of the mounted component.',
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'StrictMode Development Checks',
    question:
      'In React 18+ development mode inside `<StrictMode>`, why does React intentionally run component render functions and `useEffect` setup+cleanup twice on mount?',
    options: [
      'To pre-warm the production cache before bundling',
      'Because StrictMode disables state batching in development',
      'To expose impure renders and missing effect cleanups (like unclosed listeners or subscriptions) early in development',
      'To simulate server-side hydration mismatches on every mount',
    ],
    correctAnswer:
      'To expose impure renders and missing effect cleanups (like unclosed listeners or subscriptions) early in development',
    explanation:
      'Double-invoking renders and setup/cleanup cycles in development verifies that components are pure and that effects cleanly tear down and re-establish side effects.',
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Lazy State Initialization',
    question: 'What is the runtime difference between `useState(parseExpensiveData())` and `useState(() => parseExpensiveData())`?',
    options: [
      'There is no difference; React optimizes both identically',
      'The arrow form runs parseExpensiveData asynchronously after mount',
      'The arrow form prevents setState from triggering re-renders',
      'The arrow initializer runs parseExpensiveData only once on initial mount, whereas calling it directly executes it on every render',
    ],
    correctAnswer:
      'The arrow initializer runs parseExpensiveData only once on initial mount, whereas calling it directly executes it on every render',
    explanation:
      'Although React ignores the initial argument after mount, `parseExpensiveData()` is still evaluated by JavaScript on every render unless wrapped in an initializer function.',
  },

  // ── TIER 3: Extremely Hard (21–30) ────────────────────────────────────────
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'React Fiber Double-Buffering',
    question:
      'How does React\'s Fiber reconciler ensure an interrupted or aborted concurrent render never leaves the visible UI in a half-updated state?',
    options: [
      'It clones the entire real DOM into an offscreen Shadow DOM and diffs HTML strings',
      'It double-buffers two Fiber trees (`current` and `workInProgress`) linked via `alternate` pointers, swapping `root.current` atomically at commit',
      'It pauses JavaScript execution using SharedArrayBuffer locks until all components finish',
      'It rolls back mutated DOM nodes by replaying inverse CSS animations',
    ],
    correctAnswer:
      'It double-buffers two Fiber trees (`current` and `workInProgress`) linked via `alternate` pointers, swapping `root.current` atomically at commit',
    explanation:
      'All reconciliation work happens off-screen on the `workInProgress` Fiber tree (linked to `current` via `.alternate`). Only when the tree is complete does React commit and flip `root.current`.',
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Render Phase vs Commit Phase Semantics',
    question:
      'Which statement accurately distinguishes React\'s Render (Reconciliation) Phase from its Commit Phase?',
    options: [
      'The Render Phase is pure and interruptible (can pause, abort, or restart), whereas the Commit Phase mutates the host DOM synchronously in one uninterrupted pass',
      'Both phases can pause and yield to the browser between individual DOM mutations',
      'The Commit Phase is interruptible by high-priority user clicks, while the Render Phase is uninterruptible',
      'useEffect setup callbacks execute inside the Render Phase before Fiber diffing finishes',
    ],
    correctAnswer:
      'The Render Phase is pure and interruptible (can pause, abort, or restart), whereas the Commit Phase mutates the host DOM synchronously in one uninterrupted pass',
    explanation:
      'Because the Render Phase produces only Fiber work and side-effect flags, React can yield or discard it safely; once it enters Commit, DOM mutations complete synchronously so users never see partial UI.',
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Commit Sub-Phases & Effect Scheduling Order',
    question:
      'During a React 18+ commit after a re-render, in what exact order do `useLayoutEffect`, `ref` updates, DOM mutations, and `useEffect` run?',
    options: [
      'useEffect cleanup/setup -> DOM mutations -> ref attachments -> useLayoutEffect setup',
      'ref attachments -> useEffect cleanup -> DOM mutations -> useLayoutEffect setup',
      'useLayoutEffect setup -> DOM mutations -> ref detachments -> useEffect setup',
      'DOM mutations & useLayoutEffect cleanups (mutation sub-phase) -> ref attachments & useLayoutEffect setups synchronously before paint (layout sub-phase) -> useEffect cleanups/setups asynchronously after paint',
    ],
    correctAnswer:
      'DOM mutations & useLayoutEffect cleanups (mutation sub-phase) -> ref attachments & useLayoutEffect setups synchronously before paint (layout sub-phase) -> useEffect cleanups/setups asynchronously after paint',
    explanation:
      'React splits Commit into `beforeMutation`, `mutation` (DOM changes, ref detach, layout cleanups), and `layout` (ref attach, layout setups before paint), scheduling passive `useEffect` work post-paint.',
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '`useSyncExternalStore` & Concurrent Tearing',
    question:
      'What concurrency hazard does `useSyncExternalStore` solve when reading from an external mutable store during concurrent rendering?',
    options: [
      'It compresses external store payloads using WebAssembly workers',
      'It prevents React from ever re-rendering children when props change',
      'It prevents "tearing" (components in the same render pass observing different snapshots if the store mutates while React yields) by checking snapshot consistency and forcing synchronous re-renders on mismatch',
      'It automatically persists the external store to IndexedDB',
    ],
    correctAnswer:
      'It prevents "tearing" (components in the same render pass observing different snapshots if the store mutates while React yields) by checking snapshot consistency and forcing synchronous re-renders on mismatch',
    explanation:
      'If a concurrent render yields to the browser and an external store mutates mid-tree, components rendered before and after the yield could show conflicting values. `useSyncExternalStore` detects snapshot drift and re-renders synchronously.',
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Concurrent Lanes & Update Rebasing',
    question:
      'When an urgent input update (`SyncLane`) interrupts an in-progress `startTransition` update (`TransitionLane`) targeting the same state queue, how does React preserve state integrity?',
    options: [
      'The urgent update preempts and commits first; the transition update stays in the Fiber update queue and rebases onto the newly committed baseState when resumed',
      'The transition update is permanently discarded and never runs',
      'React merges both updates into a single transition and delays the urgent input until the transition completes',
      'React throws a ConcurrentUpdateConflict error in development',
    ],
    correctAnswer:
      'The urgent update preempts and commits first; the transition update stays in the Fiber update queue and rebases onto the newly committed baseState when resumed',
    explanation:
      'React\'s lane-based update queue retains skipped lower-priority updates in `baseQueue`, so after the high-priority lane commits, the transition replays cleanly atop the latest committed state.',
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Hook Linked List (`memoizedState`) Invariant',
    question:
      'Why does calling a React Hook conditionally inside an `if` branch corrupt component state at runtime?',
    options: [
      'JSX transforms reject if statements around hook identifiers at compile time',
      'React stores a component\'s hooks as a singly linked list on `fiber.memoizedState` and matches each hook across renders strictly by call index',
      'Each hook creates a separate Web Worker keyed by its variable name',
      'Conditional hooks clear all sibling component Context values',
    ],
    correctAnswer:
      'React stores a component\'s hooks as a singly linked list on `fiber.memoizedState` and matches each hook across renders strictly by call index',
    explanation:
      'Hooks have no string keys inside `fiber.memoizedState`. Skipping a hook shifts every subsequent `hook.next` pointer onto the wrong hook slot.',
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Suspense Unwinding & Thenable Ping Mechanism',
    question:
      'Internally, how does React\'s Fiber reconciler detect and recover when a descendant suspends inside a `<Suspense fallback={...}>` boundary?',
    options: [
      'It inspects every component function with AST parsing for async keywords before rendering',
      'It wraps every child render in an async/await Promise.race with a 16ms timeout',
      'The suspending child throws a Promise (thenable) during render; React unwinds the work-in-progress stack to the nearest Suspense boundary, commits its fallback, and attaches a `.then()` ping listener to schedule a retry',
      'The child calls window.postMessage to pause the Fiber scheduler',
    ],
    correctAnswer:
      'The suspending child throws a Promise (thenable) during render; React unwinds the work-in-progress stack to the nearest Suspense boundary, commits its fallback, and attaches a `.then()` ping listener to schedule a retry',
    explanation:
      'React uses thrown thenables (or `use(promise)` integration with the same unwind path) to halt the suspended branch, unwind to the enclosing Suspense fiber, render `fallback`, and retry the lane when the thenable resolves.',
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '`useDeferredValue` vs Debouncing',
    question:
      'How does `useDeferredValue(query)` differ fundamentally from debouncing `query` with `setTimeout(..., 250)`?',
    options: [
      'useDeferredValue always waits a hardcoded 250ms before re-rendering',
      'Debouncing executes inside the Commit Phase while useDeferredValue skips reconciliation',
      'useDeferredValue blocks user keystrokes until the expensive tree finishes rendering',
      'useDeferredValue imposes no fixed timer delay: it begins the deferred render immediately at background priority and yields/restarts if urgent input arrives',
    ],
    correctAnswer:
      'useDeferredValue imposes no fixed timer delay: it begins the deferred render immediately at background priority and yields/restarts if urgent input arrives',
    explanation:
      'Unlike fixed-duration timers that waste idle time on fast machines and still freeze the main thread once fired, `useDeferredValue` leverages React concurrent priority and interruptibility.',
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'React 19 Callback Ref Cleanup Functions',
    question:
      'What new capability did React 19 introduce for callback refs (`ref={(el) => { ... }}`) compared to React 18?',
    options: [
      'A callback ref can return a cleanup function that React invokes when the element unmounts or the ref changes, replacing the older `callback(null)` pattern',
      'Callback refs automatically convert DOM nodes into immutable snapshots',
      'Callback refs now run inside the Render Phase before DOM nodes exist',
      'Callback refs can only be attached to class components in React 19',
    ],
    correctAnswer:
      'A callback ref can return a cleanup function that React invokes when the element unmounts or the ref changes, replacing the older `callback(null)` pattern',
    explanation:
      'In React 19, returning a cleanup function from a ref callback gives symmetric setup/teardown ergonomics (similar to `useEffect`), instead of checking `if (node === null)` on unmount.',
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Automatic Batching & `flushSync` Escape Hatch',
    question:
      'In React 18+, updates inside `setTimeout` or `Promise.then` are automatically batched. How can you force React to commit a specific `setState` synchronously right away (e.g., to scroll to a newly added DOM item)?',
    options: [
      'Pass `{ sync: true }` as the second argument to setState',
      'Wrap the state update inside `flushSync(() => { setState(...); })` from `react-dom`',
      'Call `useLayoutEffect` directly inside the click handler',
      'Replace `useState` with `useMemo`',
    ],
    correctAnswer:
      'Wrap the state update inside `flushSync(() => { setState(...); })` from `react-dom`',
    explanation:
      '`flushSync` forces React to flush any pending updates inside its callback synchronously through render and DOM commit before the line after `flushSync(...)` runs.',
  },
];
