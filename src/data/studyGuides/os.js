export const osStudyGuide = {
  subjectId: 'os',
  subjectName: 'OS',
  title: 'Operating Systems Fundamentals',
  subtitle:
    'Processes, threads, CPU scheduling, synchronization, deadlocks, memory, and filesystems.',
  estimatedReadMinutes: 19,
  overview:
    'An operating system sits between your apps and the hardware. Focus on how processes and threads share the CPU, how locks prevent race conditions and deadlocks, how virtual memory and paging keep RAM safe, and how inodes store files.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Kernel, Processes, Threads & CPU Scheduling',
      summary:
        'See how the OS isolates running programs, transitions into kernel mode via system calls, and schedules work across cores.',
      keyConcepts: [
        {
          term: 'Program vs Process vs Thread',
          description:
            'A program is a passive file on disk. A **process** is a running instance with its own address space. A **thread** is the smallest CPU unit inside a process, sharing memory with sibling threads.',
        },
        {
          term: 'User Mode vs Kernel Mode',
          description:
            'Apps run in restricted user mode so a crash cannot break the machine. Privileged tasks (disk, network, memory) go through controlled **system calls** into kernel mode.',
        },
        {
          term: 'Process States',
          description:
            'Processes cycle through **New**, **Ready** (waiting for CPU), **Running**, **Blocked/Waiting** (waiting for I/O or a lock), and **Terminated**.',
        },
        {
          term: 'Process Control Block (PCB)',
          description:
            'During a context switch, the OS saves CPU registers, program counter, stack pointer, open files, and scheduling state into the PCB so the process can resume later.',
        },
        {
          term: 'Core Scheduling Algorithms',
          description:
            '**FCFS** serves jobs in arrival order. **Round Robin** shares fixed time slices (quanta) for fairness. **SJF / SRTF** minimizes average wait time by favoring shortest remaining work.',
        },
        {
          term: 'Zombie vs Orphan Processes',
          description:
            'A **zombie** finished running but still awaits its parent calling `wait()` to read its exit code. An **orphan** outlives its parent and gets adopted by `init`/`systemd`.',
        },
      ],
      bestPractices: [
        'Use threads for shared-memory concurrency and separate processes when strong fault isolation matters.',
        'Keep Round Robin quanta larger than context-switch cost (typically 10ms to 100ms).',
        'Always reap child processes with `wait()`/`waitpid()` in C/Unix servers to avoid zombie buildup.',
        'Keep related threads on the same CPU core when possible to preserve warm L1/L2 caches.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Concurrency, Synchronization & Deadlocks',
      summary:
        'Protect shared state with mutexes and semaphores, spot the four Coffman conditions, and prevent deadlocks before they happen.',
      keyConcepts: [
        {
          term: 'Critical Section & Race Conditions',
          description:
            'A race condition occurs when output depends on exact thread interleaving. Any code updating shared mutable data is a critical section requiring mutual exclusion.',
        },
        {
          term: 'Mutex vs Semaphore',
          description:
            'A **mutex** enforces ownership: only the thread that locked it should unlock it. A **semaphore** is a counter used for resource pools or signaling across threads.',
        },
        {
          term: 'Spinlock vs Blocking Lock',
          description:
            'Spinlocks loop burning CPU until free (useful only for tiny waits on multicore CPUs). Blocking locks sleep the thread so the core can run other work. Pure spinlocks deadlock single-core CPUs.',
        },
        {
          term: 'The Four Deadlock Conditions',
          description:
            'Deadlock requires all four Coffman conditions simultaneously: **Mutual Exclusion**, **Hold and Wait**, **No Preemption**, and **Circular Wait**. Breaking any one breaks deadlock.',
        },
        {
          term: 'Banker Algorithm (Avoidance)',
          description:
            'Before granting a resource request, the OS checks whether the system remains in a **safe state** with at least one ordering allowing every process to finish.',
        },
        {
          term: 'Priority Inversion & Inheritance',
          description:
            'If a low-priority thread holds a lock needed by a high-priority thread, **priority inheritance** temporarily raises the holder priority so medium-priority jobs cannot starve it.',
        },
      ],
      bestPractices: [
        'Acquire multiple locks in one consistent global order to eliminate circular wait deadlocks.',
        'Hold locks for the shortest possible duration; never perform network or disk I/O while holding a mutex.',
        'Check wait conditions inside a `while` loop (not `if`) to handle spurious wakeups safely.',
        'Prefer blocking mutexes over busy-wait spinlocks in user-space applications.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Virtual Memory, Paging, TLB & File Systems',
      summary:
        'Understand how virtual addresses map to RAM frames, calculate effective access time, handle page faults, and trace POSIX inodes.',
      keyConcepts: [
        {
          term: 'Paging & Fragmentation',
          description:
            'Paging divides virtual memory into fixed-size pages and RAM into matching frames. It eliminates external fragmentation, leaving only minor **internal fragmentation** inside the final page.',
        },
        {
          term: 'Multi-Level Page Tables',
          description:
            'Flat page tables for sparse 64-bit address spaces would waste gigabytes per process. 4- or 5-level hierarchical tables allocate nodes only for actively mapped regions.',
        },
        {
          term: 'TLB & Effective Access Time',
          description:
            'The **TLB** caches recent virtual-to-physical translations in hardware. With hit ratio `h`, TLB time `t`, and RAM time `m`: `EAT = h(t + m) + (1 - h)(t + 2m)`.',
        },
        {
          term: 'Page Faults, Belady & Thrashing',
          description:
            'Accessing an unmapped page triggers a **page fault** trap. **FIFO** can suffer Belady anomaly (more frames causing more faults). Constant swapping causes **thrashing**.',
        },
        {
          term: 'Copy-on-Write & execve()',
          description:
            '`fork()` shares read-only pages via **Copy-on-Write**, copying only pages that get written. `execve()` keeps the same PID and replaces the memory image while keeping non-`O_CLOEXEC` fds open.',
        },
        {
          term: 'Inodes, Hard Links & TLB Shootdown',
          description:
            'POSIX frees a file data blocks only when **both** link count hits 0 and all open fds close. Unmapping shared pages on multicore CPUs requires a **TLB shootdown** IPI.',
        },
      ],
      bestPractices: [
        'Use `LRU` or Clock approximation instead of FIFO to avoid Belady anomaly in caching/paging.',
        'Watch working-set size against physical RAM so servers never enter swap thrashing.',
        'Pass `O_CLOEXEC` when opening sensitive file descriptors so `execve()` does not leak them.',
        'Understand virtual-to-physical translation steps (`TLB -> Page Table -> Frame + Offset`).',
      ],
    },
  ],
  quickReference: [
    {
      item: 'System call',
      description: 'Controlled trap interface from user mode into kernel mode.',
    },
    {
      item: 'FCFS / RR / SJF',
      description: 'Arrival order, fair time slice, or shortest remaining job.',
    },
    {
      item: 'Mutex',
      description: 'Exclusive lock released by the thread that acquired it.',
    },
    {
      item: 'Semaphore',
      description: 'Coordinates available slots or cross-thread signaling.',
    },
    {
      item: 'Deadlock rules',
      description: 'All four Coffman conditions must hold simultaneously.',
    },
    {
      item: 'TLB EAT',
      description: 'Average memory lookup time with a single-level page table.',
    },
    {
      item: 'Page fault',
      description: 'Loads a missing virtual page from backing store on demand.',
    },
    {
      item: 'Copy-on-Write',
      description: 'Delays duplicating memory pages until a process writes.',
    },
    {
      item: 'Inode cleanup',
      description: 'Condition for freeing POSIX file data blocks on disk.',
    },
    {
      item: 'TLB shootdown',
      description: 'Keeps multicore virtual-to-physical caches coherent on unmap.',
    },
  ],
};
