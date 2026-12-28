export const pythonQuestions = [
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Operators & Identity',
    question: 'What is the difference between == and is in Python?',
    options: [
      '== compares object identity in memory, whereas is compares value equality',
      '== compares value equality, whereas is checks whether two references point to the exact same object',
      'is works only on integers, whereas == works only on strings',
      'They are interchangeable in all Python versions'
    ],
    correctAnswer: '== compares value equality, whereas is checks whether two references point to the exact same object',
    explanation: '== delegates to __eq__ to compare values, while is compares object identities (id(a) == id(b)). Use is primarily for singletons like None.'
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Built-in Collections',
    question: 'Which statement accurately contrasts a Python list and a tuple?',
    options: [
      'A list cannot contain duplicate values, whereas a tuple can',
      'A tuple can only store integers, whereas a list can store mixed types',
      'A list is mutable (elements can be modified in place), whereas a tuple is immutable in size and bindings',
      'Tuples are indexed starting at 1, whereas lists start at 0'
    ],
    correctAnswer: 'A list is mutable (elements can be modified in place), whereas a tuple is immutable in size and bindings',
    explanation: 'Lists support append, pop, and item assignment; tuples do not support item assignment or resizing after creation.'
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Dictionaries',
    question: 'What does counts.get("apples", 0) return if "apples" is not a key in the dictionary counts?',
    options: [
      'It returns 0 without raising an exception or mutating counts',
      'It inserts "apples": 0 into counts and returns None',
      'It raises a KeyError',
      'It returns False'
    ],
    correctAnswer: 'It returns 0 without raising an exception or mutating counts',
    explanation: 'dict.get(key, default) safely returns the fallback value when the key is missing without modifying the dictionary (unlike dict.setdefault).'
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Slicing',
    question: 'What is the output of printing letters[1:4] for letters = ["a", "b", "c", "d", "e"]?',
    options: [
      '["a", "b", "c", "d"]',
      '["b", "c", "d", "e"]',
      '["b", "c"]',
      '["b", "c", "d"]'
    ],
    correctAnswer: '["b", "c", "d"]',
    explanation: 'Python slice bounds [start:stop] include the start index (1 -> "b") and exclude the stop index (4 -> "e").'
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Functions',
    question: 'What value does a Python function return if execution reaches the end of the function body without hitting a return statement?',
    options: [
      'False',
      'None',
      '0',
      'An empty tuple ()'
    ],
    correctAnswer: 'None',
    explanation: 'Every Python function returns None implicitly when it completes without an explicit return expression.'
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Loops & Ranges',
    question: 'Which sequence of integers is produced by list(range(2, 8, 2))?',
    options: [
      '[2, 4, 6]',
      '[2, 4, 6, 8]',
      '[0, 2, 4, 6]',
      '[2, 3, 4, 5, 6, 7]'
    ],
    correctAnswer: '[2, 4, 6]',
    explanation: 'range(start, stop, step) begins at 2, increments by 2, and stops strictly before reaching 8.'
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Context Managers',
    question: 'Why is with open("data.txt", "r", encoding="utf-8") as f: preferred over calling open() without a with block?',
    options: [
      'It loads the entire file into GPU memory for faster reading',
      'It automatically creates the file if it does not exist in read mode',
      'It guarantees the file handle is closed automatically when the block exits, even if an exception occurs',
      'It converts the file contents directly into a dictionary'
    ],
    correctAnswer: 'It guarantees the file handle is closed automatically when the block exits, even if an exception occurs',
    explanation: 'The with statement invokes __enter__ and __exit__ on the file context manager, ensuring deterministic resource cleanup.'
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Sets',
    question: 'What happens when you create s = {1, 2, 2, 3, 1} in Python?',
    options: [
      'Python raises a ValueError for duplicate items',
      's becomes a dictionary with keys 1, 2, 3',
      's preserves duplicates in insertion order',
      's becomes a set containing {1, 2, 3} with duplicates removed'
    ],
    correctAnswer: 's becomes a set containing {1, 2, 3} with duplicates removed',
    explanation: 'Sets store unique hashable elements only; duplicate values are automatically deduplicated.'
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'String Formatting',
    question: 'What does f"{7 / 2:.2f}" evaluate to in Python 3?',
    options: [
      '"3.5"',
      '"3.50"',
      '"3"',
      '"7 / 2:.2f"'
    ],
    correctAnswer: '"3.50"',
    explanation: 'The :.2f format specifier in an f-string formats the floating-point result (3.5) to exactly two decimal places.'
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Iteration Helpers',
    question: 'What does enumerate(["x", "y"], start=1) yield during a for loop?',
    options: [
      '(1, "x"), (2, "y")',
      '("x", 1), ("y", 2)',
      '(0, "x"), (1, "y")',
      '[1, "x", 2, "y"]'
    ],
    correctAnswer: '(1, "x"), (2, "y")',
    explanation: 'enumerate(iterable, start=1) yields (index, element) tuples beginning at the specified start counter.'
  },
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Function Default Arguments',
    question: 'What does the following Python code print?',
    codeSnippet: 'def add_tag(tag, bucket=[]):\n    bucket.append(tag)\n    return bucket\n\nprint(add_tag("a"))\nprint(add_tag("b"))',
    options: [
      '["a"] then ["b"]',
      '[] then ["a", "b"]',
      '["a"] then raises UnboundLocalError',
      '["a"] then ["a", "b"]'
    ],
    correctAnswer: '["a"] then ["a", "b"]',
    explanation: 'Default argument values are evaluated once when def executes, not on each call. Both calls mutate the same default list object.'
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Copying Objects',
    question: 'What happens after running b = a.copy(); b[0].append(99) on a = [[1, 2], [3, 4]]?',
    options: [
      'Only b changes to [[1, 2, 99], [3, 4]], while a remains unchanged',
      'Python raises TypeError because nested lists cannot be copied',
      'Both a and b reflect [[1, 2, 99], [3, 4]] because list.copy() performs a shallow copy',
      'b becomes a tuple of lists'
    ],
    correctAnswer: 'Both a and b reflect [[1, 2, 99], [3, 4]] because list.copy() performs a shallow copy',
    explanation: 'list.copy() creates a new outer list, but its elements still reference the exact same inner list objects unless copy.deepcopy() is used.'
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Generators & Comprehensions',
    question: 'What is printed by the second sum(gen) call in this snippet?',
    codeSnippet: 'gen = (x * 2 for x in range(3))\nfirst = sum(gen)\nsecond = sum(gen)\nprint(first, second)',
    options: [
      '6 6',
      '6 0',
      '12 0',
      '6 then raises StopIteration'
    ],
    correctAnswer: '6 0',
    explanation: 'A generator expression returns a single-pass iterator. The first sum(gen) exhausts it (0 + 2 + 4 = 6), so the second sum(gen) receives zero items and returns 0.'
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Exception Handling',
    question: 'In a try / except / else / finally block, when does the else clause execute?',
    options: [
      'Only when the try block completes without raising an exception',
      'Always, even if try executes a return statement',
      'Only when an exception is raised and caught by except',
      'Only if finally is omitted'
    ],
    correctAnswer: 'Only when the try block completes without raising an exception',
    explanation: 'The else suite runs strictly when no exception occurred in try (and no return/break exited try early), keeping success-path code out of the exception-catching scope.'
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Class vs Static Methods',
    question: 'How does a @classmethod differ from a @staticmethod inside a Python class?',
    options: [
      '@staticmethod automatically caches return values across calls',
      '@staticmethod can modify class attributes, whereas @classmethod cannot',
      '@classmethod can only be called on instances, never on the class itself',
      '@classmethod receives the class (cls) as its automatic first argument, whereas @staticmethod receives no implicit self or cls argument'
    ],
    correctAnswer: '@classmethod receives the class (cls) as its automatic first argument, whereas @staticmethod receives no implicit self or cls argument',
    explanation: '@classmethod binds cls (respecting subclasses when inherited), making it ideal for alternative constructors; @staticmethod behaves like a plain function namespaced on the class.'
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Closures & Loop Scoping',
    question: 'What does this code print?',
    codeSnippet: 'fns = [lambda: i for i in range(3)]\nprint([fn() for fn in fns])',
    options: [
      '[0, 1, 2]',
      '[2, 2, 2]',
      '[0, 0, 0]',
      'Raises NameError because i goes out of scope'
    ],
    correctAnswer: '[2, 2, 2]',
    explanation: 'Python closures bind variables lexically by cell reference, not by value at creation time. When each lambda runs after the list comprehension finishes, i holds its final value 2.'
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Hashability',
    question: 'Which object raises TypeError: unhashable type when used as a dictionary key?',
    options: [
      '(1, "two", frozenset({3}))',
      'frozenset({1, 2})',
      '(1, [2, 3])',
      'None'
    ],
    correctAnswer: '(1, [2, 3])',
    explanation: 'A tuple is hashable only if all of its elements are hashable. Because [2, 3] is a mutable list, hashing (1, [2, 3]) raises TypeError.'
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Modules & Execution',
    question: 'What value does __name__ hold inside helper.py when main.py executes import helper?',
    options: [
      '"helper"',
      '"__main__"',
      '"helper.py"',
      '"__init__"'
    ],
    correctAnswer: '"helper"',
    explanation: '__name__ is set to "__main__" only for the top-level script being executed directly; imported modules receive their module name.'
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Iterables & zip()',
    question: 'By default in Python 3, what happens when zip([1, 2, 3], ["a", "b"]) is iterated without strict=True?',
    options: [
      'It raises ValueError for unequal lengths',
      'It stops as soon as the shortest iterable is exhausted, yielding (1, "a") and (2, "b")',
      'It pads the shorter iterable with None',
      'It repeats "a" to match the length of the first list'
    ],
    correctAnswer: 'It stops as soon as the shortest iterable is exhausted, yielding (1, "a") and (2, "b")',
    explanation: 'zip() truncates to the shortest input by default; use itertools.zip_longest() to pad or zip(..., strict=True) in Python 3.10+ to require equal lengths.'
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Argument Unpacking',
    question: 'In a function signature def process(a, b, /, c, *, d):, how may callers pass arguments c and d?',
    options: [
      'c must be positional-only and d can be positional or keyword',
      'The / and * symbols multiply the arguments together',
      'All four parameters must be passed as keyword arguments',
      'a and b are positional-only, c can be positional or keyword, and d must be passed by keyword'
    ],
    correctAnswer: 'a and b are positional-only, c can be positional or keyword, and d must be passed by keyword',
    explanation: 'Parameters before / are positional-only (Python 3.8+), parameters between / and * accept positional or keyword arguments, and parameters after * are keyword-only.'
  },
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'C3 Linearization & MRO',
    question: 'What happens when Python evaluates the following class definitions?',
    codeSnippet: 'class A: pass\nclass B: pass\nclass X(A, B): pass\nclass Y(B, A): pass\nclass Z(X, Y): pass',
    options: [
      'Z.__mro__ becomes (Z, X, Y, A, B, object)',
      'Z.__mro__ picks A before B because X is listed first',
      'Python raises TypeError because no consistent C3 method resolution order exists for Z',
      'Z inherits methods only from X and ignores Y'
    ],
    correctAnswer: 'Python raises TypeError because no consistent C3 method resolution order exists for Z',
    explanation: 'X requires A before B while Y requires B before A. C3 linearization preserves local precedence order and monotonicity, so it rejects Z with TypeError: Cannot create a consistent method resolution order (MRO).'
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Descriptor Lookup Precedence',
    question: 'Suppose class Box defines a non-data descriptor attr (implementing only __get__) and an instance b has b.__dict__["attr"] = 42. What does b.attr evaluate to?',
    options: [
      'It returns 42 from b.__dict__ because instance __dict__ takes precedence over non-data descriptors',
      'It calls the descriptor __get__ method, ignoring b.__dict__',
      'It raises AttributeError due to the name collision',
      'It returns a bound method object'
    ],
    correctAnswer: 'It returns 42 from b.__dict__ because instance __dict__ takes precedence over non-data descriptors',
    explanation: 'Under object.__getattribute__, data descriptors (defining __set__ or __delete__) outrank instance __dict__, whereas instance __dict__ outranks non-data descriptors (which define only __get__).'
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Augmented Assignment & Tuples',
    question: 'What is the state of t after executing the try/except block below?',
    codeSnippet: 't = ([1, 2], "ok")\ntry:\n    t[0] += [3]\nexcept TypeError:\n    pass',
    options: [
      't is unchanged: ([1, 2], "ok")',
      't is ([1, 2, 3], "ok") because list.__iadd__ mutated the list before tuple item assignment raised TypeError',
      'No TypeError is raised and t becomes ([1, 2, 3], "ok")',
      't becomes (None, "ok")'
    ],
    correctAnswer: 't is ([1, 2, 3], "ok") because list.__iadd__ mutated the list before tuple item assignment raised TypeError',
    explanation: 't[0] += [3] first calls list.__iadd__ (mutating the list in place to [1, 2, 3]) and returns that list, then attempts t[0] = result, which raises TypeError on the tuple.'
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Asyncio & Concurrency Internals',
    question: 'In CPython, what happens if an `async def` coroutine executes a synchronous CPU-heavy loop (`for _ in range(10**8): ...`) without awaiting inside an `asyncio` event loop?',
    options: [
      'The event loop automatically preempts the coroutine every 5 ms using the GIL check interval',
      'The coroutine blocks the entire event loop thread until the loop finishes, starving all other scheduled tasks',
      'asyncio automatically offloads CPU-bound coroutines to a ProcessPoolExecutor',
      'Python raises RuntimeError: blocking call in async context'
    ],
    correctAnswer: 'The coroutine blocks the entire event loop thread until the loop finishes, starving all other scheduled tasks',
    explanation: 'asyncio uses cooperative single-threaded multitasking. Tasks yield control only at await points; synchronous computation blocks the event loop thread unless explicitly offloaded via run_in_executor or asyncio.to_thread.'
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: '__slots__ Inheritance',
    question: 'If class Base defines __slots__ = ("x",) and class Child(Base) does NOT define __slots__, what is true about instances of Child?',
    options: [
      'Child inherits Base.__slots__ only and forbids adding new dynamic attributes',
      'Python raises TypeError unless Child redeclares __slots__ = ()',
      'Child instances receive an instance __dict__, allowing arbitrary dynamic attributes (while x still uses Base slot)',
      'Base.__slots__ is erased so x moves into Child.__dict__'
    ],
    correctAnswer: 'Child instances receive an instance __dict__, allowing arbitrary dynamic attributes (while x still uses Base slot)',
    explanation: '__slots__ only suppresses __dict__ creation on classes that declare __slots__. A subclass without __slots__ creates __dict__ for its own instances; use __slots__ = () in subclasses to avoid __dict__.'
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Generators & yield from',
    question: 'What does list(outer()) produce in the following generator delegation code?',
    codeSnippet: 'def inner():\n    yield 1\n    return 99\n\ndef outer():\n    val = yield from inner()\n    yield val',
    options: [
      '[99]',
      '[1, None]',
      '[1] (StopIteration terminates outer immediately)',
      '[1, 99]'
    ],
    correctAnswer: '[1, 99]',
    explanation: 'Inside a generator, return 99 raises StopIteration(99). The yield from expression catches that StopIteration and evaluates to its .value (99), which outer then yields.'
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Metaclasses & Object Creation',
    question: 'During instantiation Foo(), if Foo.__new__(cls) returns an object whose type is NOT an instance of Foo (for example, an int), how does Python handle Foo.__init__?',
    options: [
      'Foo.__init__ is NOT called at all',
      'Foo.__init__ is called with the returned int as self',
      'Python raises TypeError immediately after __new__ returns',
      'Python wraps the int inside a Foo instance first'
    ],
    correctAnswer: 'Foo.__init__ is NOT called at all',
    explanation: '`type.__call__` executes `obj = cls.__new__(cls, *args, **kwargs)`, and invokes `obj.__init__(*args, **kwargs)` only if `isinstance(obj, cls)` is true.'
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Dynamic super() Dispatch',
    question: 'What does super().ping() inside class Left resolve to when called on an instance of Diamond(Left, Right) where Left and Right both inherit from Root?',
    codeSnippet: 'class Root:\n    def ping(self): return ["Root"]\nclass Left(Root):\n    def ping(self): return ["Left"] + super().ping()\nclass Right(Root):\n    def ping(self): return ["Right"] + super().ping()\nclass Diamond(Left, Right): pass',
    options: [
      '["Left", "Root"] because Left directly inherits from Root',
      '["Left", "Right"] because Root is skipped',
      '["Left", "Right", "Root"] because super() follows Diamond.__mro__',
      'Infinite recursion until RecursionError'
    ],
    correctAnswer: '["Left", "Right", "Root"] because super() follows Diamond.__mro__',
    explanation: 'Zero-argument super() uses the runtime type(self).__mro__ (Diamond, Left, Right, Root, object) and delegates to the next class after Left in that MRO, which is Right.'
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Memory Leaks & functools.lru_cache',
    question: 'Why does decorating an ordinary instance method with @functools.lru_cache(maxsize=128) risk leaking memory for short-lived objects?',
    options: [
      'self is passed as the first positional argument, so the cache holds strong references to instances until evicted or cleared',
      'lru_cache disables Python reference counting globally',
      'lru_cache copies the entire class __dict__ on every call',
      'Decorated methods cannot be called more than 128 times'
    ],
    correctAnswer: 'self is passed as the first positional argument, so the cache holds strong references to instances until evicted or cleared',
    explanation: 'Because lru_cache lives on the class object and keys on (self, *args), cached entries retain strong references to self, preventing garbage collection of instances.'
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Bytecode Scope Binding',
    question: 'Why does calling bump() below raise UnboundLocalError instead of printing 10?',
    codeSnippet: 'count = 10\ndef bump():\n    print(count)\n    count = 20\nbump()',
    options: [
      'Global variables are read-only in Python modules',
      'Python 3 forbids local variables from sharing names with module globals',
      'print() requires count to be declared nonlocal',
      'The assignment count = 20 marks count as a local variable for the entire function body at compile time, so print(count) reads an uninitialized local slot'
    ],
    correctAnswer: 'The assignment count = 20 marks count as a local variable for the entire function body at compile time, so print(count) reads an uninitialized local slot',
    explanation: 'Python determines variable scope statically per function block. Any assignment to a name anywhere in a function binds that name as local throughout the function unless declared global or nonlocal.'
  }
];
