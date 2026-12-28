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
      codeExamples: [
        {
          title: 'Safe Default Arguments & Unpacking',
          code: `def append_score(score, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(score)
    return bucket

records = [("Ada", 92), ("Lin", 85), ("Sam", 78)]
passing = [name for name, pts in records if pts >= 80]
first_name, *others = passing
# first_name -> "Ada", others -> ["Lin"]`,
          note: 'Using None as a sentinel and initializing a fresh list inside the function body prevents shared-state bugs across calls.',
        },
        {
          title: 'Parallel Iteration with enumerate & zip',
          code: `subjects = ["HTML", "Python", "SQL"]
averages = [74.5, 81.0, 68.2]

pairs = zip(subjects, averages, strict=True)
summary = {
    idx: f"{name}: {avg:.1f}%"
    for idx, (name, avg) in enumerate(pairs, start=1)
}
# {1: 'HTML: 74.5%', 2: 'Python: 81.0%', 3: 'SQL: 68.2%'}`,
          note: 'In Python 3.10+, passing strict=True to zip() raises a ValueError if the input iterables have mismatched lengths instead of silently truncating.',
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
      codeExamples: [
        {
          title: 'Lazy Generator Pipeline & Context Manager',
          code: `from contextlib import contextmanager

@contextmanager
def managed_stream(lines):
    stream = iter(lines)
    try:
        yield stream
    finally:
        # Cleanup hook always runs on exit
        pass

def clean_rows(raw_lines):
    for line in raw_lines:
        stripped = line.strip()
        if stripped and not stripped.startswith("#"):
            yield stripped.upper()`,
          note: 'Chaining generator expressions or yield functions processes millions of rows without materializing intermediate lists in RAM.',
        },
        {
          title: 'Decorator with functools.wraps & Dataclass',
          code: `from dataclasses import dataclass
from functools import wraps

def trace_calls(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        return fn(*args, **kwargs)
    return wrapper

@dataclass(frozen=True)
class CandidateResult:
    name: str
    correct: int
    total: int = 30

    @property
    def percentage(self) -> float:
        return (self.correct / self.total) * 100`,
          note: 'frozen=True makes dataclass instances immutable and hashable (when all fields are hashable), allowing them to serve as dict keys or set members.',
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
      codeExamples: [
        {
          title: 'Reusable Non-Negative Descriptor with __set_name__',
          code: `class BoundedInt:
    def __init__(self, low, high):
        self.low = low
        self.high = high

    def __set_name__(self, owner, name):
        self.private_name = f"_{name}"

    def __get__(self, instance, owner=None):
        if instance is None:
            return self
        return getattr(instance, self.private_name)

    def __set__(self, instance, value):
        if not (self.low <= value <= self.high):
            msg = f"Expected {self.low}..{self.high}, got {value}"
            raise ValueError(msg)
        setattr(instance, self.private_name, value)

class ExamPaper:
    score = BoundedInt(0, 30)`,
          note: '__set_name__ (Python 3.6+) is invoked automatically during class creation so descriptors know their bound attribute name without manual repetition.',
        },
        {
          title: 'Concurrent I/O with asyncio.TaskGroup',
          code: `import asyncio

async def fetch_section(section_id: int) -> str:
    await asyncio.sleep(0.05)
    return f"section-{section_id}"

async def load_all():
    async with asyncio.TaskGroup() as group:
        tasks = [
            group.create_task(fetch_section(i))
            for i in (1, 2, 3)
        ]
    return [task.result() for task in tasks]`,
          note: 'asyncio.TaskGroup (Python 3.11+) cancels sibling tasks automatically if any task raises an exception, eliminating orphaned background coroutines.',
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
      syntax: 'if value is None:',
      description: 'Checks object identity safely; never use == None.',
    },
    {
      item: 'Safe default arg',
      syntax: 'def fn(items=None): items = items or []',
      description: 'Avoids sharing a single mutable default list across calls.',
    },
    {
      item: 'Dictionary lookup',
      syntax: 'counts.get(key, 0)',
      description: 'Returns default value instead of raising KeyError when absent.',
    },
    {
      item: 'Generator yield',
      syntax: 'yield item',
      description: 'Produces values lazily on demand with O(1) memory footprint.',
    },
    {
      item: 'Context manager',
      syntax: 'with open(path) as f:',
      description: 'Guarantees deterministic cleanup even if an exception occurs.',
    },
    {
      item: 'Decorator metadata',
      syntax: '@functools.wraps(fn)',
      description: 'Preserves the wrapped function’s name, docstring, and annotations.',
    },
    {
      item: 'Slot optimization',
      syntax: '__slots__ = ("id", "score")',
      description: 'Omits per-instance __dict__ to cut memory footprint on large object counts.',
    },
    {
      item: 'MRO inspection',
      syntax: 'MyClass.__mro__',
      description: 'Displays the C3-linearized lookup order used by super().',
    },
    {
      item: 'Asyncio concurrency',
      syntax: 'await asyncio.gather(*coros)',
      description: 'Runs multiple awaitables concurrently on a single event loop.',
    },
    {
      item: 'CPU parallelism',
      syntax: 'ProcessPoolExecutor()',
      description: 'Bypasses the GIL across multiple OS processes for CPU-bound work.',
    },
  ],
};
