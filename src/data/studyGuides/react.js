export const reactStudyGuide = {
  subjectId: 'react',
  subjectName: 'React',
  title: 'React & Hooks',
  subtitle:
    'JSX, props, state, hooks, rendering, and practical performance tips.',
  estimatedReadMinutes: 20,
  overview:
    'React turns state and props into UI. Keep state immutable, give list items stable keys, clean up your effects, and reach for memoization or transitions only when an interface actually feels slow.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'JSX, Unidirectional Props, State & Keyed Lists',
      summary:
        'Learn how React compiles JSX into element trees, manages local component state immutably, handles form inputs, and matches list items across renders using keys.',
      keyConcepts: [
        {
          term: 'JSX Compilation & Pure Render Functions',
          description:
            'JSX syntax (`<Card title="JS" />`) compiles to `jsx()` calls returning lightweight plain JavaScript element objects. Component functions should be pure during rendering: given the same props and state, they must return the same JSX without mutating external variables or triggering side effects.',
        },
        {
          term: 'Unidirectional Data Flow & Props Immutability',
          description:
            'Data flows downward from parent components to children via read-only `props` (including `children` composition). Child components communicate upward by invoking callback props passed down by parents rather than mutating props directly.',
        },
        {
          term: 'useState, Batching & Functional Updaters',
          description:
            'Calling a `useState` setter enqueues a re-render; React batches multiple state updates occurring in the same event handler or async callback. When computing the next state from the previous state, pass a functional updater (`setCount((prev) => prev + 1)`) to avoid stale closures.',
        },
        {
          term: 'Immutable Object & Array State Updates',
          description:
            'React detects state changes using `Object.is` reference comparison. Mutating an existing array or object in place (`items.push(x)` followed by `setItems(items)`) keeps the same reference and skips re-rendering; always produce new references via spread, `map`, or `filter`.',
        },
        {
          term: 'List Reconciliation & Stable Keys',
          description:
            'The `key` prop uniquely identifies sibling elements across renders so React can preserve component state and reorder DOM nodes accurately. Using array indices as keys breaks state alignment whenever items are inserted, deleted, or sorted.',
        },
        {
          term: 'Controlled vs Uncontrolled Inputs',
          description:
            'A controlled input binds `value` (or `checked`) to React state and updates via `onChange`, giving React single-source-of-truth validation and formatting control. An uncontrolled input lets the DOM hold its own state and is read on demand through a `ref` or `FormData`.',
        },
      ],
      codeExamples: [
        {
          title: 'Functional State Updaters & Immutable Array Operations',
          code: `import { useState } from 'react';

export function TaskChecklist() {
  const [tasks, setTasks] = useState([
    { id: 't1', label: 'Review closures', done: false },
    { id: 't2', label: 'Practice hooks', done: true },
  ]);

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            {task.label}
          </label>
        </li>
      ))}
    </ul>
  );
}`,
          note: 'Combining a functional updater (`prev => ...`) with immutable `.map()` and stable `task.id` keys guarantees accurate state updates even under rapid clicks.',
        },
        {
          title: 'Deriving Values During Render Instead of Redundant State',
          code: `function ScoreSummary({ scores }) {
  // Derived during render (no extra state needed)
  const passedCount = scores.filter((s) => s >= 50).length;
  const total = scores.reduce((sum, s) => sum + s, 0);
  const average = scores.length
    ? Math.round(total / scores.length)
    : 0;

  return (
    <div>
      <span>Passed: {passedCount}</span>
      <span>Average: {average}%</span>
    </div>
  );
}`,
          note: 'Computing derived totals directly from props or existing state eliminates out-of-sync state bugs and avoids redundant render passes.',
        },
      ],
      bestPractices: [
        'Never mutate objects or arrays stored in React state; always replace them with new copies.',
        'Always pass stable, unique domain IDs to `key` on mapped lists rather than array indices for dynamic collections.',
        'Use functional updaters (`setState(prev => ...)`) whenever the next state depends on the prior state.',
        'Compute derived values directly during render instead of storing synchronized copies in extra state variables.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Effects, Refs, Reducers, Context & Custom Hooks',
      summary:
        'Synchronize components with external systems cleanly, manage non-visual refs, structure complex transitions with reducers, and share cross-tree state safely.',
      keyConcepts: [
        {
          term: 'useEffect Synchronization & Cleanup Functions',
          description:
            '`useEffect` runs after React commits DOM changes and the browser paints, synchronizing components with external systems (event listeners, timers, network requests). Returning a cleanup function tears down prior listeners before the next effect runs or when the component unmounts, preventing memory leaks and stale-fetch race conditions.',
        },
        {
          term: 'Strict Rules of Hooks',
          description:
            'Hooks must only be called at the top level of React function components or custom hooks, never inside conditions, loops, or nested callbacks. React tracks hook state by call order across renders, so conditional hook calls shift slots and corrupt state.',
        },
        {
          term: 'useRef for DOM Access & Mutable Escape Hatches',
          description:
            '`useRef(initialValue)` returns a persistent `{ current }` container across the component lifecycle. Mutating `ref.current` does not trigger a re-render, making refs ideal for imperative DOM focus/measurement, storing timer IDs, or tracking previous values.',
        },
        {
          term: 'useReducer for Structured State Transitions',
          description:
            '`useReducer(reducer, initialState)` centralizes complex, interdependent state transitions into a pure `(state, action) => nextState` function. It decouples event handlers from update logic and keeps `dispatch` identity stable across renders.',
        },
        {
          term: 'Context API & Re-Render Propagation',
          description:
            '`createContext` and `useContext` pass values through the component tree without prop drilling. Every consumer calling `useContext(Ctx)` re-renders whenever the Provider `value` reference changes (`Object.is`), so memoize Provider objects or split frequently updated state from stable dispatchers.',
        },
        {
          term: 'Custom Hooks for Logic Reuse',
          description:
            'A custom hook (`useSomething`) is a JavaScript function whose name starts with `use` and that calls built-in hooks. Custom hooks share stateful behavior, not shared state itself; each component calling the hook receives its own isolated hook state.',
        },
      ],
      codeExamples: [
        {
          title: 'Race-Safe Data Fetching in useEffect with AbortController',
          code: `import { useEffect, useState } from 'react';

export function SubjectPreview({ subjectId }) {
  const [guide, setGuide] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setError(null);

    fetch(\`/api/guides/\${subjectId}\`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
      })
      .then((data) => setGuide(data))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      });

    return () => controller.abort();
  }, [subjectId]);

  if (error) return <p role="alert">{error}</p>;
  return <article>{guide?.title ?? 'Loading...'}</article>;
}`,
          note: 'Aborting the previous request in the cleanup function prevents slow earlier responses from overwriting a newer `subjectId` selection.',
        },
        {
          title: 'Splitting State & Dispatch Contexts to Prevent Unnecessary Renders',
          code: `import { createContext, useContext, useReducer } from 'react';

const StateCtx = createContext(null);
const DispatchCtx = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    default:
      return state;
  }
}

export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <StateCtx.Provider value={state}>
      <DispatchCtx.Provider value={dispatch}>
        {children}
      </DispatchCtx.Provider>
    </StateCtx.Provider>
  );
}

export const useCounterDispatch = () => useContext(DispatchCtx);`,
          note: 'Components that only invoke `dispatch` subscribe to `DispatchCtx` and never re-render when `state.count` updates.',
        },
      ],
      bestPractices: [
        'Declare all reactive props and state used inside `useEffect` in its dependency array; never suppress dependency warnings by omitting dependencies.',
        'Always clean up timers, WebSocket listeners, `IntersectionObserver` instances, and `AbortController` requests in effect cleanups.',
        'Reach for `useReducer` when multiple state fields change together or transitions follow explicit domain actions.',
        'Memoize or split Context Provider values so unrelated subtrees do not re-render on every ancestor update.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Fiber Reconciliation, Memoization & Concurrent Features',
      summary:
        'Understand React render vs commit phases, referential stability optimization, synchronous layout effects, error/suspense boundaries, and concurrent transitions.',
      keyConcepts: [
        {
          term: 'Fiber Architecture: Render Phase vs Commit Phase',
          description:
            'React separates work into a pure, interruptible Render Phase (computing element diffs across Fiber nodes) and a synchronous Commit Phase (applying DOM mutations and running layout effects). Because the Render Phase can pause, resume, or discard work in concurrent mode, render functions must have zero side effects.',
        },
        {
          term: 'React.memo, useMemo & useCallback',
          description:
            '`React.memo` skips re-rendering a child when all props pass shallow `Object.is` checks. `useMemo` caches expensive computed values across renders, while `useCallback` preserves function reference identity so memoized children or `useEffect` dependencies do not invalidate unnecessarily.',
        },
        {
          term: 'useLayoutEffect vs useEffect',
          description:
            '`useLayoutEffect` fires synchronously after DOM mutations but **before** the browser paints the screen, making it suitable for reading layout geometry (scroll height, bounding boxes) and applying immediate visual adjustments without flicker. Excessive synchronous work inside it blocks painting.',
        },
        {
          term: 'Error Boundaries & Suspense Boundaries',
          description:
            'Error Boundaries (class components implementing `getDerivedStateFromError` and `componentDidCatch`) catch render, lifecycle, and constructor errors in descendant trees and display fallback UI, though they do not catch async callbacks or event handler errors. `Suspense` coordinates fallback rendering while lazy components or async resources load.',
        },
        {
          term: 'Concurrent Transitions (useTransition & useDeferredValue)',
          description:
            '`useTransition` marks state updates as non-urgent transitions (`isPending`), allowing urgent interactions like typing in an input to interrupt heavy list re-renders. `useDeferredValue` defers propagating a rapidly changing value to expensive child trees while keeping the primary input responsive.',
        },
        {
          term: 'useSyncExternalStore & Preventing Tearing',
          description:
            'When reading mutable stores outside React (browser APIs, external state libraries) during concurrent rendering, `useSyncExternalStore(subscribe, getSnapshot)` guarantees consistent snapshots across a single render pass so different parts of the UI never display conflicting store versions ("tearing").',
        },
      ],
      codeExamples: [
        {
          title: 'Non-Blocking Filter Updates with useTransition',
          code: `import { useState, useTransition } from 'react';

export function FilterableCatalog({ items }) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState(items);
  const [isPending, startTransition] = useTransition();

  function handleSearch(event) {
    const nextQuery = event.target.value;
    setQuery(nextQuery); // Urgent: updates input immediately

    startTransition(() => {
      const lower = nextQuery.toLowerCase();
      setFiltered(
        items.filter((item) =>
          item.title.toLowerCase().includes(lower)
        )
      );
    });
  }

  return (
    <div>
      <input
        value={query}
        onChange={handleSearch}
        placeholder="Filter catalog..."
      />
      {isPending && <span>Updating results...</span>}
      <ul>
        {filtered.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}`,
          note: 'Separating the urgent `setQuery` update from the transitioned `setFiltered` update keeps keystrokes responsive even for large datasets.',
        },
        {
          title: 'Subscribing Safely to Browser Media Queries with useSyncExternalStore',
          code: `import { useSyncExternalStore } from 'react';

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onStoreChange);
      return () =>
        mql.removeEventListener('change', onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}`,
          note: 'Providing a subscribe callback, client snapshot, and server fallback ensures tear-free synchronization with external browser APIs.',
        },
      ],
      bestPractices: [
        'Push state down or lift children props (`{children}`) before reaching for `React.memo`; composition often prevents re-renders with zero memoization overhead.',
        'Measure with React DevTools Profiler before wrapping trivial calculations in `useMemo` or `useCallback`.',
        'Reserve `useLayoutEffect` strictly for DOM layout reads/writes that must occur before browser paint; use `useEffect` everywhere else.',
        'Wrap dynamically imported routes (`React.lazy`) in both an `ErrorBoundary` and a `Suspense` boundary for resilient loading and error recovery.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'useState',
      syntax: 'const [val, setVal] = useState(init)',
      description: 'Declares local component state; supports lazy initializer function and functional updaters.',
    },
    {
      item: 'useEffect',
      syntax: 'useEffect(() => { ... return cleanup; }, [deps])',
      description: 'Runs post-paint side effects and cleans up prior listeners on dependency change or unmount.',
    },
    {
      item: 'useRef',
      syntax: 'const ref = useRef(initial)',
      description: 'Holds mutable `.current` reference across renders without triggering re-renders.',
    },
    {
      item: 'useReducer',
      syntax: 'const [state, dispatch] = useReducer(reducer, init)',
      description: 'Manages multi-field state updates through pure action-driven reducer transitions.',
    },
    {
      item: 'useContext',
      syntax: 'const theme = useContext(ThemeContext)',
      description: 'Reads nearest ancestor Context Provider value and subscribes to reference updates.',
    },
    {
      item: 'React.memo',
      syntax: 'export default memo(Component)',
      description: 'Skips child re-renders when props remain shallowly equal via `Object.is`.',
    },
    {
      item: 'useMemo / useCallback',
      syntax: 'useMemo(() => calc(a), [a]) / useCallback(fn, [deps])',
      description: 'Caches computed values or preserves function references between renders.',
    },
    {
      item: 'useLayoutEffect',
      syntax: 'useLayoutEffect(() => measureDom(), [deps])',
      description: 'Executes synchronously after DOM mutation and before browser paint.',
    },
    {
      item: 'useTransition',
      syntax: 'const [isPending, startTransition] = useTransition()',
      description: 'Marks non-urgent UI updates as interruptible so user inputs stay responsive.',
    },
    {
      item: 'ErrorBoundary / Suspense',
      syntax: '<ErrorBoundary><Suspense fallback={...}>...</Suspense></ErrorBoundary>',
      description: 'Isolates render failures and coordinates declarative loading fallbacks.',
    },
  ],
};
