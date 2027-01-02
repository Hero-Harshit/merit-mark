export const gitStudyGuide = {
  subjectId: 'git',
  subjectName: 'Git',
  title: 'Git & Version Control',
  subtitle:
    'Commits, branches, rebasing, fixing mistakes, and how Git stores history.',
  estimatedReadMinutes: 18,
  overview:
    'Git tracks your project as snapshots, not just line diffs. Once you see how your working folder, staging area, and commit history fit together (and that a branch is just a pointer to a commit), merging, rebasing, and recovering lost work feel much simpler.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Three-Tree Model, Snapshots & Essential Branching',
      summary:
        'Understand how files move from Working Directory to Index to Commit History, manage ignore rules, and work with lightweight branches.',
      keyConcepts: [
        {
          term: 'The Three Trees',
          description:
            '1) Working Directory: editable files on disk. 2) Staging Area (Index): the exact tree queued for the next commit. 3) Repository (.git): immutable committed snapshots referenced by HEAD.',
        },
        {
          term: 'Staging & Diff Scopes',
          description:
            'git diff compares Working Directory against Staging Area. git diff --staged (or --cached) compares Staging Area against HEAD. git add -p lets you stage individual hunks selectively.',
        },
        {
          term: 'HEAD & Branch Pointers',
          description:
            'A branch is a tiny file storing a commit hash. HEAD usually points symbolically to the active branch (e.g., ref: refs/heads/main); checking out a raw commit hash enters detached HEAD state.',
        },
        {
          term: '.gitignore vs. Already Tracked Files',
          description:
            'Adding a pattern to .gitignore prevents untracked files from being staged, but files already committed remain tracked until removed from the index with git rm --cached <file>.',
        },
        {
          term: 'Modern Switching & Creating Branches',
          description:
            'git switch <branch> switches branches cleanly, while git switch -c <new-branch> creates and checks out a new branch without mixing file-restore semantics.',
        },
      ],
      bestPractices: [
        'Write short, imperative commit messages (for example, "Fix timer drift on tab switch") under 50 to 72 characters.',
        'Inspect git diff --staged before every commit to verify no unintended edits or credentials are included.',
        'Keep commits small (one logical change per commit) so git revert and git bisect stay easy to use.',
        'Use git status -sb for a compact summary of branch tracking ahead/behind counts and modified paths.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Merging, Rebasing, Remotes, Stashing & Undo Strategies',
      summary:
        'Coordinate parallel work across remotes, resolve conflicts cleanly, choose between merge and rebase, and undo mistakes safely.',
      keyConcepts: [
        {
          term: 'Fast-Forward vs. 3-Way Merge',
          description:
            'If the target branch has no new commits since branching, Git fast-forwards the pointer unless --no-ff forces a merge commit. Otherwise, Git performs a 3-way merge using the common ancestor (merge base).',
        },
        {
          term: 'Rebasing & The Golden Rule',
          description:
            'git rebase replays your branch commits onto a new base commit, producing new commit hashes and linear history. Never rebase commits already pushed to a shared branch used by teammates.',
        },
        {
          term: 'git fetch vs. git pull & Safe Force Push',
          description:
            'git fetch downloads remote commits into remote-tracking refs (origin/main) without touching your working tree. git pull runs fetch followed by merge (or rebase with --rebase). Always prefer git push --force-with-lease over --force so unseen remote commits are never overwritten.',
        },
        {
          term: 'revert vs. reset vs. restore',
          description:
            'git restore <file> discards unstaged working edits; git restore --staged <file> unstages without losing work. git revert <sha> creates a new inverse commit (safe for shared branches). git reset moves the branch pointer (--soft keeps index & working tree; --mixed resets index; --hard resets both).',
        },
        {
          term: 'Stashing Work in Progress',
          description:
            'git stash push -u -m "wip" saves both tracked and untracked changes temporarily; git stash pop reapplies and drops the entry, whereas git stash apply keeps it in the stash stack.',
        },
      ],
      bestPractices: [
        'Use annotated tags (git tag -a v1.0.0 -m "Release 1.0.0") for releases instead of lightweight tags.',
        'When resolving conflicts, inspect both sides carefully and run your test suite before committing or continuing rebase.',
        'Configure pull.ff only or pull.rebase true globally to avoid accidental clutter from unintended merge commits.',
        'Inspect remote state with git log main..origin/main after git fetch before integrating changes.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Interactive Rebase, Bisect, Reflog & Git Object Internals',
      summary:
        'Clean up commit series, binary-search regressions automatically, recover orphaned history, and inspect Git’s content-addressable store.',
      keyConcepts: [
        {
          term: 'Interactive Rebase (git rebase -i)',
          description:
            'Allows reordering, editing, rewording, dropping, squashing (combining messages), or fixing up (folding changes into the previous commit while discarding the message) across local commits.',
        },
        {
          term: 'git cherry-pick',
          description:
            'Applies the diff of a specific commit from another branch as a brand-new commit on the current branch, which is useful for backporting small fixes without merging an entire branch.',
        },
        {
          term: 'git bisect (Binary Search Debugging)',
          description:
            'Locates the exact commit that introduced a regression in O(log N) steps using git bisect start, bad, good, and optional automated test scripts via git bisect run <cmd>.',
        },
        {
          term: 'git reflog & Commit Recovery',
          description:
            'The reflog records every local movement of HEAD and branch refs (typically retained for 90 days). Even after git reset --hard or a botched rebase, orphaned commits can be recovered via HEAD@{n} until garbage-collected.',
        },
        {
          term: 'Content-Addressable Object Database',
          description:
            'Git stores four object types inside .git/objects keyed by hash: blob (file bytes without filename), tree (directory listing of blobs/subtrees with names & modes), commit (root tree, parent hashes, author, message), and annotated tag.',
        },
      ],
      bestPractices: [
        'Enable git config --global rerere.enabled true so Git remembers how you resolved recurring rebase conflicts.',
        'Use git commit --fixup=<sha> paired with git rebase -i --autosquash to tidy review feedback effortlessly.',
        'Run git blame -w -C <file> to ignore whitespace changes and trace lines moved across files.',
        'Remember reflog entries are strictly local to your machine; remote repositories do not expose your personal reflog.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'Hunk staging',
      description: 'Interactively review and stage individual diff hunks.',
    },
    {
      item: 'Staged diff',
      description: 'Shows exact changes queued in the Index vs. HEAD.',
    },
    {
      item: 'Create branch',
      description: 'Creates and switches to a new branch atomically.',
    },
    {
      item: 'Unstage file',
      description: 'Removes changes from Staging Area while preserving working edits.',
    },
    {
      item: 'Public undo',
      description: 'Creates a new commit reversing an earlier commit safely.',
    },
    {
      item: 'Pointer reset',
      description: 'Moves branch pointer with varying effects on Index and Working Tree.',
    },
    {
      item: 'History cleanup',
      description: 'Reorders, squashes, fixups, or edits the last 4 local commits.',
    },
    {
      item: 'Safe force push',
      description: 'Updates rewritten remote branch only if no unseen commits arrived.',
    },
    {
      item: 'Binary search',
      description: 'Isolates regression-introducing commit in O(log N) steps.',
    },
    {
      item: 'Recovery log',
      description: 'Lists recent local HEAD movements to rescue orphaned commits.',
    },
  ],
};
