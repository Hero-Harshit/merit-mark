export const javaStudyGuide = {
  subjectId: 'java',
  subjectName: 'Java',
  title: 'Java & Object-Oriented Programming',
  subtitle:
    'Core syntax, OOP, collections, exceptions, generics, streams, and JVM internals.',
  estimatedReadMinutes: 20,
  overview:
    'Java runs on the JVM, letting compiled bytecode work across Windows, macOS, and Linux. Start with classes, types, and collections, then build intuition for generics, exceptions, memory ordering, and virtual threads.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Types, Classes, Strings & Control Flow',
      summary:
        'Understand how Java compiles to bytecode, compares primitives vs objects, and models behavior inside classes.',
      keyConcepts: [
        {
          term: 'JVM Compilation Model',
          description:
            '`javac` compiles `.java` files into platform-independent bytecode (`.class`). The JVM executes bytecode and uses JIT compilation to optimize hot code paths into native machine code.',
        },
        {
          term: 'Primitives vs Reference Types',
          description:
            'Java has 8 primitives (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`). Everything else (`String`, arrays, custom objects) is a reference type stored on the heap.',
        },
        {
          term: '== vs .equals()',
          description:
            '`==` checks reference identity (same object in memory). Always call `.equals()` (or `Objects.equals(a, b)`) to compare `String` or object content safely.',
        },
        {
          term: 'final & static Modifiers',
          description:
            '`final` blocks reassignment of variables, overriding of methods, or subclassing of classes. `static` attaches a member to the class itself rather than individual instances.',
        },
        {
          term: 'Arrays vs ArrayList',
          description:
            'Arrays have a fixed length read via `.length`. `ArrayList<T>` resizes dynamically, stores object references, and exposes `.size()` along with `.add()` and `.get()`.',
        },
        {
          term: 'Constructors & Overloading',
          description:
            'Constructors match the class name with no return type. Overloading lets one class define multiple methods or constructors with the same name but different parameter lists.',
        },
      ],
      bestPractices: [
        'Use `Objects.equals(a, b)` when either object reference might be `null`.',
        'Prefer `StringBuilder` when building strings inside loops instead of repeated `+` concatenation.',
        'Declare fields `private` by default and expose only the behavior callers actually need.',
        'Use `var` only when the right-hand expression makes the type obvious to readers.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Inheritance, Interfaces, Collections, Exceptions & Streams',
      summary:
        'Design clean object contracts, choose the right collection type, handle errors safely, and transform lists with Streams.',
      keyConcepts: [
        {
          term: 'Abstract Class vs Interface',
          description:
            'A class can `extends` one superclass (abstract or concrete) and `implements` many interfaces. Interfaces cannot hold mutable instance state or constructors, while abstract classes can.',
        },
        {
          term: 'Pass-by-Value of References',
          description:
            'Java is always pass-by-value. Passing an object copies its reference value, so changing object fields is visible outside, but reassigning the parameter variable is not.',
        },
        {
          term: 'Core Collections',
          description:
            '`ArrayList` allows duplicates and fast random access. `HashSet` guarantees uniqueness. `LinkedHashSet` keeps insertion order without duplicates. `HashMap<K, V>` maps unique keys to values in average O(1).',
        },
        {
          term: 'equals() & hashCode() Contract',
          description:
            'Whenever you override `equals()`, override `hashCode()` too. Equal objects **must** return the same hash code, or `HashMap` and `HashSet` lookups will fail silently.',
        },
        {
          term: 'Checked vs Unchecked Exceptions',
          description:
            'Checked exceptions (`IOException`, `SQLException`) must be declared or caught. Unchecked exceptions extend `RuntimeException` (`NullPointerException`, `IllegalArgumentException`).',
        },
        {
          term: 'Streams API (Lazy Pipelines)',
          description:
            'Intermediate steps (`filter`, `map`, `sorted`) are lazy and do nothing until a terminal step (`collect`, `toList`, `count`, `reduce`) executes the pipeline.',
        },
      ],
      bestPractices: [
        'Program to interfaces (`List<String>`, `Map<String, Integer>`) instead of concrete classes in signatures.',
        'Always use `try`-with-resources for streams, readers, sockets, and database connections.',
        'Never swallow exceptions with an empty `catch` block; log context or rethrow cleanly.',
        'Always pair custom `equals()` implementations with matching `hashCode()`.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Generics, Memory Model, HashMap Internals & Virtual Threads',
      summary:
        'Understand type erasure, wildcards, lock-free visibility, boxed integer caching, and lightweight concurrency in modern Java.',
      keyConcepts: [
        {
          term: 'Type Erasure in Generics',
          description:
            'Generic type arguments exist for compile-time checking only and are erased at runtime. That is why `obj instanceof List<String>` fails to compile while `obj instanceof List<?>` is allowed.',
        },
        {
          term: 'PECS Wildcards',
          description:
            '**Producer extends, Consumer super**: use `List<? extends Number>` when reading values out, and `List<? super Integer>` when safely inserting `Integer` values in.',
        },
        {
          term: 'Integer Caching (-128 to 127)',
          description:
            'Autoboxing calls `Integer.valueOf()`, which caches instances from `-128` to `127`. `127 == 127` is `true` for boxed `Integer`, but `128 == 128` is `false`.',
        },
        {
          term: 'volatile vs Atomicity',
          description:
            '`volatile` ensures visibility and prevents reordering across threads, but compound ops like `count++` (read-modify-write) still race. Use `AtomicInteger` or `synchronized`.',
        },
        {
          term: 'HashMap Treeification (Java 8+)',
          description:
            'When a bucket accumulates more than 8 colliding entries (and table capacity is at least 64), `HashMap` converts that bucket from a linked list to a Red-Black Tree for O(log n) worst-case lookup.',
        },
        {
          term: 'Virtual Threads (Java 21)',
          description:
            'Virtual threads are lightweight JVM-managed threads multiplexed onto a small pool of OS carrier threads. They unmount automatically during blocking I/O, scaling to millions of tasks.',
        },
      ],
      bestPractices: [
        'Use `AtomicInteger` or `synchronized` for shared counters; never rely on `volatile` for `count++`.',
        'Remember static methods are hidden by subclasses, not overridden dynamically.',
        'Avoid `return` inside `finally` blocks, as it silently discards exceptions thrown in `try`.',
        'Remember classloaders delegate upward first so user code cannot spoof core `java.lang.*` classes.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'Entry point',
      description: 'Standard method invoked by the JVM when launching a class.',
    },
    {
      item: 'String compare',
      description: 'Compares content safely without throwing NullPointerException.',
    },
    {
      item: 'Array length',
      description: 'Distinct size accessors for arrays, strings, and collections.',
    },
    {
      item: 'Immutable record',
      description: 'Generates final fields, constructor, equals, hashCode, toString.',
    },
    {
      item: 'try-with-resources',
      description: 'Automatically closes `AutoCloseable` resources on exit.',
    },
    {
      item: 'Stream pipeline',
      description: 'Lazy functional transform executed on terminal step.',
    },
    {
      item: 'PECS wildcard',
      description: 'Producer extends for reading; Consumer super for writing.',
    },
    {
      item: 'Atomic counter',
      description: 'Lock-free thread-safe increment without lost updates.',
    },
    {
      item: 'volatile',
      description: 'Guarantees cross-thread visibility and ordering (not atomicity).',
    },
    {
      item: 'Virtual threads',
      description: 'Runs lightweight JVM threads efficiently for blocking I/O.',
    },
  ],
};
