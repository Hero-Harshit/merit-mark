export const pythonStudyGuide = {
  subjectId: 'python',
  subjectName: 'Python',
  title: 'Python 3 & Standard Library',
  subtitle:
    'Data types, functions, generators, classes, memory behavior, and async code.',
  estimatedReadMinutes: 22,
  overview:
    'Python is readable and packed with helpful built-ins. Get comfortable with everyday tools like comprehensions, unpacking, and with blocks, then learn how references, descriptors, MRO, and the GIL shape real programs.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Data Types, Mutability, Control Flow & Comprehensions',
      summary:
        'Work confidently with Python’s core objects, slicing syntax, truthiness rules, function parameter binding, and declarative comprehensions.',
      keyConcepts: [
        {
          term: 'Mutability & Variable Binding',
          description:
            'Variables bind names to objects rather than fixed memory boxes. int, float, str, tuple, and frozenset are immutable; list, dict, set, and bytearray can be mutated in place.',
        },
        {
          term: 'Identity (is) vs. Equality (==)',
          description:
            '== compares values via __eq__, whereas is compares object identity (memory address). Always use "is None" or "is not None" instead of "== None".',
        },
        {
          term: 'Slicing & Extended Unpacking',
          description:
            'seq[start:stop:step] creates a shallow copy of a slice without raising IndexError on out-of-bounds indices. Starred unpacking (head, *mid, tail = items) captures variable-length sequences.',
        },
        {
          term: 'Default Mutable Argument Pitfall',
          description:
            'Default parameter expressions evaluate once at function definition time (def), not per call. Using def add(x, target=[]): shares the same list across every invocation.',
        },
        {
          term: 'Comprehensions & Truthiness',
          description:
            'Empty containers ([], {}, set(), ""), 0, and None evaluate to False in boolean contexts. List, set, and dict comprehensions replace verbose append loops cleanly.',
        },
      ],
      bestPractices: [
        'Use tuple for fixed heterogeneous records and list for homogeneous mutable sequences.',
        'Check empty collections with "if not items:" rather than "if len(items) == 0:".',
        'Prefer dict.get(key, default) or "in" checks over catching KeyError in routine lookups.',
        'Remember that loop else blocks (for ... else:) run only when the loop finishes without hitting break.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Exceptions, Generators, Decorators & Object-Oriented Design',
      summary:
        'Structure resilient code using context managers, lazy generator pipelines, closures, decorators, dataclasses, and typed interfaces.',
      keyConcepts: [
        {
          term: 'try / except / else / finally',
          description:
            'The else clause executes only when the try block raises no exception, keeping normal continuation logic out of broad try blocks. finally always executes for cleanup.',
        },
        {
          term: 'Context Managers (with)',
          description:
            'Objects implementing __enter__ and __exit__ (or functions decorated with @contextlib.contextmanager) guarantee deterministic resource release even when exceptions occur.',
        },
        {
          term: 'Iterators & Generators (yield)',
          description:
            'A function containing yield returns a generator iterator that pauses execution between next() calls, streaming large datasets with O(1) auxiliary memory.',
        },
        {
          term: 'LEGB Scope & Decorators',
          description:
            'Name lookup follows Local -> Enclosing -> Global -> Built-in. Decorators wrap functions using enclosing closures; applying @functools.wraps preserves __name__ and __doc__.',
        },
        {
          term: 'Dataclasses & Properties',
          description:
            '@dataclass auto-generates __init__, __repr__, and __eq__. @property turns attribute access into computed validation logic without breaking caller syntax.',
        },
      ],
      bestPractices: [
        'Chain exceptions with "raise CustomError(...) from original_err" to preserve root-cause tracebacks.',
        'Use collections.Counter, defaultdict, and deque instead of reinventing frequency maps or queue lists.',
        'Always decorate wrapper functions with @functools.wraps(fn) so introspection and debugging stay intact.',
        'Avoid bare "except:" clauses; catch specific exception types like ValueError or OSError.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Data Model Internals, Descriptors, MRO & Concurrency',
      summary:
        'Master CPython runtime internals including C3 linearization, descriptors, __slots__, copy semantics, the GIL, and asyncio structured concurrency.',
      keyConcepts: [
        {
          term: 'Method Resolution Order (C3 Linearization)',
          description:
            'In multiple inheritance, Python computes Class.__mro__ using C3 linearization so each parent appears before its own bases and left-to-right order is preserved. super() follows MRO dynamically, not merely the direct parent.',
        },
        {
          term: 'Descriptor Protocol',
          description:
            'Any object defining __get__, __set__, or __delete__ controls attribute lookup on owner classes. Data descriptors (defining __set__ or __delete__) take precedence over instance __dict__, whereas non-data descriptors (like functions/methods) do not.',
        },
        {
          term: '__slots__ & Memory Layout',
          description:
            'Declaring __slots__ = ("x", "y") replaces the per-instance __dict__ with fixed descriptor slots, reducing memory overhead across millions of instances and blocking accidental dynamic attributes.',
        },
        {
          term: 'GIL, Threading, Multiprocessing & asyncio',
          description:
            'In standard CPython, the Global Interpreter Lock allows only one thread to execute Python bytecode at a time. Use multiprocessing or ProcessPoolExecutor for CPU-bound work, and asyncio or threading for I/O-bound concurrency.',
        },
        {
          term: 'Shallow vs. Deep Copy & Cyclic GC',
          description:
            'copy.copy() duplicates only the outer container, sharing nested mutable objects. copy.deepcopy() recursively clones the object graph. CPython combines immediate reference counting with a generational cyclic garbage collector.',
        },
      ],
      bestPractices: [
        'Use __new__ only when subclassing immutable built-ins (like str or tuple) or implementing singletons; handle normal initialization in __init__.',
        'Beware of asyncio blocking calls (e.g., time.sleep or synchronous requests) that freeze the entire event loop; offload them with asyncio.to_thread().',
        'Understand __getattr__ (fallback only when normal lookup fails) vs. __getattribute__ (intercepts every attribute access and risks infinite recursion if not delegated via super()).',
        'Inspect `__mro__` when designing cooperative mixins and ensure every class in the hierarchy forwards `*args, **kwargs` to `super().__init__()`.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'None comparison',
      description: 'Checks object identity safely; never use == None.',
    },
    {
      item: 'Safe default arg',
      description: 'Avoids sharing a single mutable default list across calls.',
    },
    {
      item: 'Dictionary lookup',
      description: 'Returns default value instead of raising KeyError when absent.',
    },
    {
      item: 'Generator yield',
      description: 'Produces values lazily on demand with O(1) memory footprint.',
    },
    {
      item: 'Context manager',
      description: 'Guarantees deterministic cleanup even if an exception occurs.',
    },
    {
      item: 'Decorator metadata',
      description: 'Preserves the wrapped function’s name, docstring, and annotations.',
    },
    {
      item: 'Slot optimization',
      description: 'Omits per-instance __dict__ to cut memory footprint on large object counts.',
    },
    {
      item: 'MRO inspection',
      description: 'Displays the C3-linearized lookup order used by super().',
    },
    {
      item: 'Asyncio concurrency',
      description: 'Runs multiple awaitables concurrently on a single event loop.',
    },
    {
      item: 'CPU parallelism',
      description: 'Bypasses the GIL across multiple OS processes for CPU-bound work.',
    },
  ],
};
