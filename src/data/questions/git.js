export const gitQuestions = [
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Repository Creation',
    question: 'What is the primary difference between git init and git clone?',
    options: [
      'git init downloads only the latest commit from GitHub, whereas git clone downloads all branches',
      'git init creates a new empty Git repository locally, whereas git clone copies an existing repository along with its history and remote configuration',
      'git clone works only offline, whereas git init requires an internet connection',
      'git init creates a new branch inside an existing repository'
    ],
    correctAnswer: 'git init creates a new empty Git repository locally, whereas git clone copies an existing repository along with its history and remote configuration',
    explanation: 'git init initializes a fresh .git directory in a folder; git clone copies a remote repository, sets up the origin remote, and checks out the default branch.'
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Staging & Commits',
    question: 'What does running git add app.js do?',
    options: [
      'It snapshots the current contents of app.js into the staging area (index) for the next commit',
      'It creates a new commit containing only app.js',
      'It immediately uploads app.js to the remote origin server',
      'It adds app.js to .gitignore'
    ],
    correctAnswer: 'It snapshots the current contents of app.js into the staging area (index) for the next commit',
    explanation: 'git add places the current working-tree state of the file into the staging index so it will be included in the upcoming git commit.'
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Inspecting Workspace',
    question: 'Which command displays the current branch name along with staged, unstaged, and untracked files?',
    options: [
      'git log',
      'git remote -v',
      'git show',
      'git status'
    ],
    correctAnswer: 'git status',
    explanation: 'git status summarizes which branch HEAD is on and categorizes working-tree paths into staged changes, unstaged changes, and untracked files.'
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Ignoring Files',
    question: 'What is the purpose of a .gitignore file in a Git repository?',
    options: [
      'It encrypts sensitive files before pushing them to a remote',
      'It specifies filename patterns for untracked files (such as build artifacts or logs) that Git should not track or stage',
      'It automatically deletes temporary files after every commit',
      'It hides commit messages from git log'
    ],
    correctAnswer: 'It specifies filename patterns for untracked files (such as build artifacts or logs) that Git should not track or stage',
    explanation: '.gitignore tells Git to leave matching untracked files unshown in git status and excluded from wildcard commands like git add .'
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Branching',
    question: 'Which command creates a new branch named feature/auth and immediately switches to it?',
    options: [
      'git branch feature/auth',
      'git merge feature/auth',
      'git switch -c feature/auth',
      'git push -u origin feature/auth'
    ],
    correctAnswer: 'git switch -c feature/auth',
    explanation: 'git switch -c <branch> (or the older git checkout -b <branch>) both creates the branch ref at HEAD and checks it out.'
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Syncing with Remotes',
    question: 'How does git fetch differ from git pull?',
    options: [
      'git fetch downloads new remote commits and updates remote-tracking branches without altering your local working branch, whereas git pull fetches and immediately merges (or rebases) into your current branch',
      'git pull only updates tags, whereas git fetch uploads local commits',
      'git fetch deletes local uncommitted changes automatically',
      'They are exact aliases in Git'
    ],
    correctAnswer: 'git fetch downloads new remote commits and updates remote-tracking branches without altering your local working branch, whereas git pull fetches and immediately merges (or rebases) into your current branch',
    explanation: 'git fetch is safe to run anytime to inspect incoming remote changes (e.g., origin/main) before integrating them with merge or rebase.'
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Viewing Differences',
    question: 'After you modify README.md and run git add README.md, why does plain git diff show no output?',
    options: [
      'git diff ignores Markdown files by default',
      'Plain git diff compares the working directory against the staging area (index); use git diff --staged to compare the staging area against HEAD',
      'git add deletes the diff metadata',
      'You must run git commit before running git diff'
    ],
    correctAnswer: 'Plain git diff compares the working directory against the staging area (index); use git diff --staged to compare the staging area against HEAD',
    explanation: 'Once a change is staged, the working tree matches the index, so plain git diff is empty. Passing --staged (or --cached) diffs the index against HEAD.'
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Commit History',
    question: 'Which command displays the repository commit history in a compact one-line-per-commit format?',
    options: [
      'git diff --stat',
      'git status --short',
      'git branch --list',
      'git log --oneline'
    ],
    correctAnswer: 'git log --oneline',
    explanation: 'git log --oneline prints each commit as an abbreviated hash followed by its commit subject line.'
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Recording Snapshots',
    question: 'What does git commit -m "Add login validation" record?',
    options: [
      'Only the list of lines deleted since the previous commit',
      'A temporary draft saved only until the terminal closes',
      'A new commit object referencing the staged snapshot, parent commit(s), author/committer metadata, and the commit message',
      'A remote pull request on the origin server'
    ],
    correctAnswer: 'A new commit object referencing the staged snapshot, parent commit(s), author/committer metadata, and the commit message',
    explanation: 'Every commit records a tree snapshot of the staged files, parent link(s), timestamps/identities, and the commit message.'
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Remotes',
    question: 'What does git remote -v display?',
    options: [
      'The configured remote names (such as origin) alongside their fetch and push URLs',
      'All local branches and their commit hashes',
      'Every tag ever pushed to GitHub',
      'The Git version number installed on the machine'
    ],
    correctAnswer: 'The configured remote names (such as origin) alongside their fetch and push URLs',
    explanation: 'git remote -v (verbose) lists each remote alias and the corresponding fetch and push URLs stored in .git/config.'
  },
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Merge Strategies',
    question: 'When does git merge feature perform a fast-forward merge by default instead of creating a new merge commit?',
    options: [
      'Whenever feature contains only one commit',
      'When the current branch has no new commits since feature branched off, so HEAD can simply advance to feature tip',
      'Whenever there are no merge conflicts in binary files',
      'Only when --squash is passed'
    ],
    correctAnswer: 'When the current branch has no new commits since feature branched off, so HEAD can simply advance to feature tip',
    explanation: 'If the target branch is a direct ancestor of the merged branch, Git advances the branch pointer without creating a merge commit unless --no-ff is specified.'
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Reset Modes',
    question: 'How does git reset --soft HEAD~1 differ from git reset --mixed HEAD~1 (the default)?',
    options: [
      '--soft deletes uncommitted working-tree edits, whereas --mixed preserves them',
      '--soft moves the branch pointer back one commit and leaves both the staging area and working directory untouched; --mixed also resets the staging area to match the new HEAD',
      '--mixed creates an inverse commit on top of HEAD, whereas --soft rewrites history',
      'They behave identically unless --hard is also passed'
    ],
    correctAnswer: '--soft moves the branch pointer back one commit and leaves both the staging area and working directory untouched; --mixed also resets the staging area to match the new HEAD',
    explanation: '--soft only moves the current branch ref (keeping changes staged), --mixed (default) resets the index as well (changes remain unstaged in working tree), and --hard also overwrites the working tree.'
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Undoing Shared Commits',
    question: 'Why is git revert <sha> preferred over git reset --hard <parent-sha> when undoing a commit that was already pushed to a shared main branch?',
    options: [
      'git revert deletes the commit from everyone else’s local clone automatically',
      'git reset cannot move branches backward more than one commit',
      'git revert creates a new commit that applies the inverse changes, preserving history so teammates do not suffer diverged-history conflicts',
      'git revert skips running pre-commit hooks'
    ],
    correctAnswer: 'git revert creates a new commit that applies the inverse changes, preserving history so teammates do not suffer diverged-history conflicts',
    explanation: 'Rewriting published history with reset forces collaborators to reconcile diverged branches; revert safely appends an inverse commit.'
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Detached HEAD',
    question: 'What does it mean when Git reports "You are in \'detached HEAD\' state"?',
    options: [
      'Your local .git directory is corrupted and missing parent links',
      'Your staging area contains unresolved merge conflicts',
      'Your remote origin repository has been deleted',
      'HEAD points directly to a specific commit hash instead of a symbolic branch reference'
    ],
    correctAnswer: 'HEAD points directly to a specific commit hash instead of a symbolic branch reference',
    explanation: 'Normally HEAD points to refs/heads/<branch>. Checking out a raw commit or tag points HEAD straight to a SHA; any new commits made there become unreachable once you switch away unless you create a branch.'
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Untracking Committed Files',
    question: 'You accidentally committed .env and then added .env to .gitignore, yet Git still tracks modifications to .env. Which command stops tracking .env without deleting it from disk?',
    options: [
      'git rm --cached .env',
      'git rm .env',
      'git clean -fd .env',
      'git restore --staged .env'
    ],
    correctAnswer: 'git rm --cached .env',
    explanation: '.gitignore only applies to untracked files. git rm --cached removes the entry from the index (and the next commit) while leaving the local file intact on disk.'
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Stashing Work',
    question: 'By default, what happens to brand-new untracked files when you run git stash without flags?',
    options: [
      'They are stashed alongside tracked changes',
      'They are permanently deleted',
      'They are ignored by git stash and remain in your working directory unless -u (--include-untracked) is passed',
      'They are automatically committed to a temporary branch'
    ],
    correctAnswer: 'They are ignored by git stash and remain in your working directory unless -u (--include-untracked) is passed',
    explanation: 'Plain git stash saves only tracked staged and unstaged modifications. Pass -u / --include-untracked to stash untracked files as well.'
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Cherry-Picking',
    question: 'When you run git cherry-pick abc1234 on branch main, what does Git do?',
    options: [
      'It applies the diff introduced by abc1234 onto main as a brand-new commit with a new SHA',
      'It moves commit abc1234 out of its original branch onto main with the exact same commit hash',
      'It merges the entire ancestry of abc1234 into main',
      'It deletes abc1234 from the reflog'
    ],
    correctAnswer: 'It applies the diff introduced by abc1234 onto main as a brand-new commit with a new SHA',
    explanation: 'cherry-pick replays a single commit diff relative to its parent onto the current HEAD, producing a distinct commit hash because its parent and committer timestamp differ.'
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Safe Force Pushing',
    question: 'After rebasing a private feature branch, why is git push --force-with-lease safer than git push --force?',
    options: [
      '--force-with-lease merges remote commits instead of overwriting history',
      '--force-with-lease automatically creates a backup branch on the server',
      '--force-with-lease runs unit tests on the remote server before overwriting',
      '--force-with-lease refuses to push if the remote branch was updated by someone else since your last fetch'
    ],
    correctAnswer: '--force-with-lease refuses to push if the remote branch was updated by someone else since your last fetch',
    explanation: '--force-with-lease checks that the remote ref still points to the expected commit SHA in your remote-tracking ref, preventing accidental clobbering of teammates’ new commits.'
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Restoring Files',
    question: 'Which command discards unstaged edits in src/index.js back to the version currently in the staging index?',
    options: [
      'git restore --staged src/index.js',
      'git restore src/index.js',
      'git revert src/index.js',
      'git reset --soft src/index.js'
    ],
    correctAnswer: 'git restore src/index.js',
    explanation: 'git restore <path> restores working-tree files from the index (discarding unstaged changes), whereas --staged restores the index from HEAD (unstaging).'
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Recovery with Reflog',
    question: 'After accidentally running git reset --hard HEAD~3 on a local branch, how can you recover the lost commits?',
    options: [
      'Commits cannot be recovered once reset --hard runs',
      'Run git fsck --delete to restore unreferenced blobs',
      'Inspect git reflog to find the previous HEAD commit SHA and reset or branch back to it',
      'Run git pull --force from origin even if the commits were never pushed'
    ],
    correctAnswer: 'Inspect git reflog to find the previous HEAD commit SHA and reset or branch back to it',
    explanation: 'Git records local HEAD movements in the reflog (retained by default for 90 days for reachable / 30 days for unreachable entries), letting you restore reset or rebased commits.'
  },
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Git Object Model',
    question: 'If you rename an existing tracked file from old.txt to new.txt without modifying its byte contents and commit the rename, what happens in Git’s internal object database?',
    options: [
      'The exact same blob SHA is reused; a new tree object maps the name "new.txt" to that existing blob SHA, and a new commit points to the tree',
      'A new blob object is created because filenames are stored inside blob headers',
      'Git creates a special "rename" object type storing old.txt -> new.txt',
      'Git modifies the existing tree object in place to preserve commit hashes'
    ],
    correctAnswer: 'The exact same blob SHA is reused; a new tree object maps the name "new.txt" to that existing blob SHA, and a new commit points to the tree',
    explanation: 'Git blobs store only raw content and byte length, never filenames or file modes. Filenames and permissions live in tree objects, so renames reuse the identical content-addressed blob.'
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Rebase vs Merge Conflict Sides',
    question: 'During a conflict in the middle of git rebase main (while rebasing your feature branch onto main), what do --ours and --theirs refer to in git checkout --ours / --theirs?',
    options: [
      '--ours is your feature branch commit and --theirs is main, identical to git merge',
      'Git disables --ours and --theirs during rebase',
      '--ours always points to the original merge base ancestor',
      '--ours is the upstream base (main / commits already replayed onto it), and --theirs is the feature branch commit currently being replayed'
    ],
    correctAnswer: '--ours is the upstream base (main / commits already replayed onto it), and --theirs is the feature branch commit currently being replayed',
    explanation: 'Rebase checks out the target base (main) first and then applies each feature commit on top of it. Therefore HEAD during rebase (--ours) is the upstream main branch, and the incoming patch (--theirs) is your feature commit.'
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'DAG Topology & Squash Merges',
    question: 'What long-term DAG consequence occurs if you merge feature into main with git merge --squash feature and then continue committing on feature to merge again later?',
    options: [
      'Git automatically fast-forwards future merges cleanly',
      'Because --squash creates a single-parent commit on main without recording feature as a parent, Git’s merge-base for a second merge remains the old common ancestor, causing spurious conflicts over already-squashed changes',
      'The feature branch is automatically deleted from the remote',
      'main loses all blame history for earlier commits'
    ],
    correctAnswer: 'Because --squash creates a single-parent commit on main without recording feature as a parent, Git’s merge-base for a second merge remains the old common ancestor, causing spurious conflicts over already-squashed changes',
    explanation: 'Unlike a normal two-parent merge, git merge --squash does not advance the DAG merge-base between main and feature. Re-using the feature branch later causes Git to re-merge old changes.'
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Transplanting Branches with --onto',
    question: 'Branch topicB was created off unmerged branch topicA (main -> topicA -> topicB). You now want ONLY topicB’s own commits transplanted directly onto main without topicA’s commits. Which command accomplishes this?',
    codeSnippet: 'A---B---C (main)\n     \\\n      D---E (topicA)\n           \\\n            F---G (topicB)',
    options: [
      'git rebase --onto main topicA topicB',
      'git rebase main topicB',
      'git merge --no-ff main topicB',
      'git cherry-pick topicA..main'
    ],
    correctAnswer: 'git rebase --onto main topicA topicB',
    explanation: 'git rebase --onto <newbase> <upstream> <branch> takes the range <upstream>..<branch> (commits F and G reachable from topicB but not topicA) and replays them onto main.'
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Automated Bisect Exit Codes',
    question: 'When automating bug discovery with git bisect run ./test.sh, which exit code tells Git that the current commit cannot be tested (for example, it fails to compile) and should be skipped rather than marked good or bad?',
    options: [
      'Exit code 1',
      'Exit code 255',
      'Exit code 125',
      'Exit code 2'
    ],
    correctAnswer: 'Exit code 125',
    explanation: 'In git bisect run, exit code 0 marks the commit good, 1..127 (excluding 125) marks it bad, and 125 specifically signals git bisect skip for untestable commits.'
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Git Worktrees',
    question: 'Which restriction does git worktree add enforce across linked working trees sharing the same repository?',
    options: [
      'Linked worktrees cannot share the .git object database and must re-clone all objects',
      'Commits made in one worktree are invisible to git log in the main worktree',
      'Only detached HEAD checkouts are allowed in secondary worktrees',
      'The same local branch cannot be checked out in more than one worktree simultaneously (unless --force is passed)'
    ],
    correctAnswer: 'The same local branch cannot be checked out in more than one worktree simultaneously (unless --force is passed)',
    explanation: 'All linked worktrees share the single .git object store and refs. Locking a branch to one worktree prevents two working directories from mutating and advancing the same branch concurrently out of sync.'
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Force-With-Lease & Force-If-Includes',
    question: 'How can git push --force-with-lease still unintentionally overwrite a teammate’s newly pushed commit, and which flag prevents that scenario?',
    options: [
      '--force-with-lease ignores tags unless --tags is passed',
      'If an automated background git fetch updates your remote-tracking ref (origin/feature) without you integrating it, --force-with-lease passes; adding --force-if-includes ensures the remote tip actually appears in your local reflog',
      '--force-with-lease never checks the remote branch on HTTPS remotes',
      'There is no scenario where --force-with-lease can overwrite unintegrated remote commits'
    ],
    correctAnswer: 'If an automated background git fetch updates your remote-tracking ref (origin/feature) without you integrating it, --force-with-lease passes; adding --force-if-includes ensures the remote tip actually appears in your local reflog',
    explanation: 'Background fetches (common in IDEs) advance refs/remotes/origin/* so --force-with-lease sees the latest remote SHA as "expected". --force-if-includes verifies that the remote-tracking tip was actually checked out or integrated into local history.'
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Git Rerere',
    question: 'What does enabling git config rerere.enabled true do during repeated rebases or merges?',
    options: [
      'It records conflict pre-image hunks and your resolved post-image so identical conflicts encountered later are automatically re-applied to the working tree',
      'It automatically runs git push after every successful rebase',
      'It converts merge commits into fast-forward commits automatically',
      'It replays reflog entries across remote clones'
    ],
    correctAnswer: 'It records conflict pre-image hunks and your resolved post-image so identical conflicts encountered later are automatically re-applied to the working tree',
    explanation: 'rerere ("reuse recorded resolution") hashes conflict markers and stores your resolution in .git/rr-cache, saving manual re-resolution across long-lived branches or multi-step rebases.'
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Submodules & Gitlinks',
    question: 'What does the parent repository actually store in its tree object at the path of a Git submodule?',
    options: [
      'A compressed copy of every file inside the submodule',
      'Only the branch name listed in .gitmodules',
      'A symbolic link pointing to the remote Git URL',
      'A gitlink entry (mode 160000) recording the exact 40-character (or SHA-256) commit SHA checked out in the submodule'
    ],
    correctAnswer: 'A gitlink entry (mode 160000) recording the exact 40-character (or SHA-256) commit SHA checked out in the submodule',
    explanation: 'The parent tree contains a mode 160000 commit-type entry (gitlink) pinning the submodule to a specific commit hash, while .gitmodules maps that path to the remote URL.'
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Snapshots vs Packfile Deltas',
    question: 'How does Git reconcile storing a full directory tree snapshot per commit conceptually with keeping repository disk usage small?',
    options: [
      'Git stores only unified diffs inside commit objects and reconstructs files on checkout',
      'Git deletes blobs older than 30 days automatically during commits',
      'Loose objects store full snapshots, and git gc / packfiles later compress similar objects together using binary deltas while keeping the logical commit/tree/blob snapshot model intact',
      'Git delegates file deduplication solely to the OS filesystem'
    ],
    correctAnswer: 'Loose objects store full snapshots, and git gc / packfiles later compress similar objects together using binary deltas while keeping the logical commit/tree/blob snapshot model intact',
    explanation: 'Logically, every commit points to an immutable tree snapshot reusing unchanged blob SHAs. Physically, packfiles (*.pack) apply zlib and delta compression across object versions for compact storage and transport.'
  }
];
