export const sqlQuestions = [
  {
    id: 1,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'SELECT & Deduplication',
    question: 'Which SQL keyword removes duplicate rows from the result set of a SELECT query?',
    options: [
      'UNIQUE',
      'GROUP',
      'DISTINCT',
      'FILTER'
    ],
    correctAnswer: 'DISTINCT',
    explanation: 'SELECT DISTINCT collapses identical rows in the query output so each unique combination of selected columns appears once.'
  },
  {
    id: 2,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'NULL Comparisons',
    question: 'Why does WHERE email = NULL fail to return rows where the email column has no value?',
    options: [
      'NULL is automatically converted to an empty string "" during comparisons',
      'SQL forbids NULL values in character columns',
      'The = operator only works on primary keys',
      'NULL cannot be compared with = because any comparison with NULL evaluates to UNKNOWN; you must use IS NULL'
    ],
    correctAnswer: 'NULL cannot be compared with = because any comparison with NULL evaluates to UNKNOWN; you must use IS NULL',
    explanation: 'In SQL three-valued logic, NULL represents an unknown value, so col = NULL yields UNKNOWN rather than TRUE. Always use IS NULL or IS NOT NULL.'
  },
  {
    id: 3,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Primary Keys',
    question: 'Which two properties must every PRIMARY KEY column (or composite key) satisfy?',
    options: [
      'It must be auto-incrementing and numeric',
      'It must contain unique values and cannot contain NULL',
      'It must be indexed and encrypted',
      'It must reference another table via a foreign key'
    ],
    correctAnswer: 'It must contain unique values and cannot contain NULL',
    explanation: 'A PRIMARY KEY uniquely identifies each row in a table, enforcing both UNIQUENESS and NOT NULL constraints.'
  },
  {
    id: 4,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Joins',
    question: 'What does an INNER JOIN between Orders and Customers return?',
    options: [
      'Only the rows where the join condition matches between Orders and Customers',
      'All rows from both tables regardless of whether keys match',
      'The Cartesian product of every order with every customer',
      'All rows from Orders even if no matching customer exists'
    ],
    correctAnswer: 'Only the rows where the join condition matches between Orders and Customers',
    explanation: 'INNER JOIN keeps strictly the pairs of rows from both tables that satisfy the ON predicate.'
  },
  {
    id: 5,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'LEFT JOIN',
    question: 'In SELECT u.name, o.id FROM users u LEFT JOIN orders o ON u.id = o.user_id, what appears for a user who has placed zero orders?',
    options: [
      'The user row is omitted from the output',
      'o.id defaults to 0',
      'The database raises a foreign key error',
      'The user row appears with NULL in o.id'
    ],
    correctAnswer: 'The user row appears with NULL in o.id',
    explanation: 'LEFT JOIN preserves every row from the left table (users) and fills unmatched right-table columns with NULL.'
  },
  {
    id: 6,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Aggregate Functions',
    question: 'How does COUNT(*) differ from COUNT(phone) on a table of 100 customers where 20 customers have phone = NULL?',
    options: [
      'COUNT(*) returns 80 and COUNT(phone) returns 100',
      'Both return 80 because NULLs invalidate the row',
      'COUNT(*) returns 100 and COUNT(phone) returns 80',
      'COUNT(phone) raises an error when NULLs exist'
    ],
    correctAnswer: 'COUNT(*) returns 100 and COUNT(phone) returns 80',
    explanation: 'COUNT(*) counts all rows regardless of NULLs, whereas COUNT(column) counts only rows where column IS NOT NULL.'
  },
  {
    id: 7,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'DML Safety',
    question: 'What happens if you execute UPDATE employees SET salary = 50000; without a WHERE clause?',
    options: [
      'The database rejects the statement as a syntax error',
      'Every row in the employees table has its salary set to 50000',
      'Only the first row in the table is updated',
      'Only rows where salary is currently NULL are updated'
    ],
    correctAnswer: 'Every row in the employees table has its salary set to 50000',
    explanation: 'Without a WHERE predicate, UPDATE modifies every single row in the target table.'
  },
  {
    id: 8,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Pattern Matching',
    question: 'In standard SQL, what does the predicate WHERE code LIKE \'A_9%\' match?',
    options: [
      'Strings starting with A, followed by exactly one character, then 9, then zero or more characters',
      'Strings starting with A followed by zero or more characters, then 9',
      'Strings containing an underscore character literally between A and 9',
      'Strings ending with A_9'
    ],
    correctAnswer: 'Strings starting with A, followed by exactly one character, then 9, then zero or more characters',
    explanation: 'In LIKE patterns, _ matches any single character and % matches zero or more characters.'
  },
  {
    id: 9,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Sorting Results',
    question: 'Which clause sorts query output by created_at newest-first and ties by id ascending?',
    options: [
      'SORT BY created_at DESC, id ASC',
      'GROUP BY created_at DESC, id ASC',
      'RANK BY created_at DESC, id ASC',
      'ORDER BY created_at DESC, id ASC'
    ],
    correctAnswer: 'ORDER BY created_at DESC, id ASC',
    explanation: 'ORDER BY controls result ordering, accepting ASC (ascending, default) or DESC (descending) per column.'
  },
  {
    id: 10,
    sectionId: 'TIER-1',
    difficulty: 'easy',
    difficultyLabel: 'Easy / Very Easy',
    topic: 'Grouping Data',
    question: 'Which query correctly computes the total order amount for each customer_id?',
    options: [
      'SELECT customer_id, SUM(amount) FROM orders ORDER BY customer_id;',
      'SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id;',
      'SELECT DISTINCT customer_id, SUM(amount) FROM orders;',
      'SELECT customer_id, amount FROM orders HAVING SUM(amount);'
    ],
    correctAnswer: 'SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id;',
    explanation: 'GROUP BY partitions rows by customer_id so SUM(amount) aggregates within each customer group.'
  },
  {
    id: 11,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'WHERE vs HAVING',
    question: 'What is the difference between WHERE and HAVING in an aggregate SQL query?',
    options: [
      'WHERE only works with numeric columns, whereas HAVING works with text',
      'HAVING filters rows before joins; WHERE filters after ORDER BY',
      'WHERE filters individual rows before GROUP BY aggregation; HAVING filters aggregated groups after GROUP BY',
      'HAVING cannot reference aggregate functions like COUNT(*)'
    ],
    correctAnswer: 'WHERE filters individual rows before GROUP BY aggregation; HAVING filters aggregated groups after GROUP BY',
    explanation: 'Filtering rows early with WHERE reduces the work done by GROUP BY, while HAVING applies conditions to the grouped results (such as HAVING COUNT(*) > 5).'
  },
  {
    id: 12,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Logical Query Execution Order',
    question: 'Why does referencing a column alias defined in SELECT inside the WHERE clause fail in standard SQL?',
    codeSnippet: 'SELECT price * qty AS line_total\nFROM order_items\nWHERE line_total > 100;',
    options: [
      'WHERE is logically evaluated before SELECT, so the alias line_total does not exist yet during WHERE filtering',
      'SQL forbids arithmetic expressions inside SELECT',
      'Column aliases can only be referenced in FROM',
      'Aliases cannot contain underscores'
    ],
    correctAnswer: 'WHERE is logically evaluated before SELECT, so the alias line_total does not exist yet during WHERE filtering',
    explanation: 'SQL logical query processing evaluates FROM/JOIN, then WHERE, GROUP BY, HAVING, and only then SELECT (followed by ORDER BY). Thus ORDER BY can see SELECT aliases, while WHERE cannot.'
  },
  {
    id: 13,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'LEFT JOIN Filter Placement',
    question: 'What happens to unmatched users when you place o.status = \'paid\' in the WHERE clause instead of the ON clause of a LEFT JOIN?',
    codeSnippet: 'SELECT u.id, o.id\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nWHERE o.status = \'paid\';',
    options: [
      'Unmatched users still appear with NULL for o.id',
      'The WHERE filter discards NULL-padded rows, effectively turning the LEFT JOIN into an INNER JOIN',
      'Only paid orders from the first user are returned',
      'The database automatically moves the condition into the ON clause'
    ],
    correctAnswer: 'The WHERE filter discards NULL-padded rows, effectively turning the LEFT JOIN into an INNER JOIN',
    explanation: 'For users without orders, o.status is NULL, and NULL = \'paid\' is UNKNOWN, so WHERE filters those rows out. Put right-table predicates in ON to retain unmatched left rows.'
  },
  {
    id: 14,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'NOT IN & NULL Trap',
    question: 'Given table A with ids (1, 2, 3) and table B with parent_id values (1, NULL), what does SELECT id FROM A WHERE id NOT IN (SELECT parent_id FROM B) return?',
    options: [
      'Rows 2 and 3',
      'Row 3 only',
      'Rows 1, 2, and 3',
      'Zero rows (an empty result set)'
    ],
    correctAnswer: 'Zero rows (an empty result set)',
    explanation: 'id NOT IN (1, NULL) expands to id <> 1 AND id <> NULL. Because id <> NULL evaluates to UNKNOWN, the entire WHERE predicate can never be TRUE. Use NOT EXISTS or filter IS NOT NULL.'
  },
  {
    id: 15,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'UNION vs UNION ALL',
    question: 'When combining two SELECT queries whose rows are already known to be disjoint, why is UNION ALL preferred over UNION?',
    options: [
      'UNION ALL preserves columns with different types, whereas UNION does not',
      'UNION discards NULL rows automatically',
      'UNION ALL concatenates rows directly without paying the sort/hash deduplication cost required by UNION',
      'UNION ALL executes both queries in parallel transactions'
    ],
    correctAnswer: 'UNION ALL concatenates rows directly without paying the sort/hash deduplication cost required by UNION',
    explanation: 'UNION implies DISTINCT across the combined set, forcing the engine to deduplicate results, whereas UNION ALL simply appends the streams.'
  },
  {
    id: 16,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'NULL Handling Functions',
    question: 'What does COALESCE(NULL, \'\', \'fallback\') return in SQL?',
    options: [
      '\'\' (an empty string)',
      '\'fallback\'',
      'NULL',
      'Raises a type mismatch error'
    ],
    correctAnswer: '\'\' (an empty string)',
    explanation: 'COALESCE returns its first non-NULL argument from left to right. An empty string \'\' is non-NULL, so evaluation stops and returns \'\'.'
  },
  {
    id: 17,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Composite B-Tree Indexes',
    question: 'A table has a composite B-tree index on (last_name, first_name). Which query CANNOT typically use an efficient B-tree prefix range seek on that index alone?',
    options: [
      'WHERE last_name = \'Patel\'',
      'WHERE first_name = \'Riya\'',
      'WHERE last_name = \'Patel\' AND first_name = \'Riya\'',
      'WHERE last_name LIKE \'Pat%\''
    ],
    correctAnswer: 'WHERE first_name = \'Riya\'',
    explanation: 'B-tree composite indexes are sorted primarily by the leading column (last_name). Filtering solely on the trailing column (first_name) cannot seek directly without scanning or using a separate index.'
  },
  {
    id: 18,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'DELETE vs TRUNCATE',
    question: 'How does TRUNCATE TABLE logs differ from DELETE FROM logs (without WHERE) in most relational databases?',
    options: [
      'TRUNCATE removes the table schema permanently like DROP TABLE',
      'TRUNCATE deallocates data pages minimally without per-row DELETE triggers/logging, whereas DELETE logs and removes rows individually',
      'DELETE resets identity sequences automatically, whereas TRUNCATE never does',
      'TRUNCATE supports a WHERE clause to keep recent rows'
    ],
    correctAnswer: 'TRUNCATE deallocates data pages minimally without per-row DELETE triggers/logging, whereas DELETE logs and removes rows individually',
    explanation: 'TRUNCATE quickly reclaims table storage at the page/segment level and usually bypasses row-level ON DELETE triggers, while DELETE is row-by-row DML.'
  },
  {
    id: 19,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Referential Integrity',
    question: 'What does specifying ON DELETE CASCADE on a child table foreign key constraint do when a referenced parent row is deleted?',
    options: [
      'It sets the foreign key column in child rows to NULL',
      'It blocks deletion of the parent row if any child rows exist',
      'It automatically deletes all matching child rows referencing that parent row',
      'It archives the child rows to a history table'
    ],
    correctAnswer: 'It automatically deletes all matching child rows referencing that parent row',
    explanation: 'ON DELETE CASCADE propagates the parent row deletion to dependent child rows automatically, whereas RESTRICT/NO ACTION rejects the delete and SET NULL clears the reference.'
  },
  {
    id: 20,
    sectionId: 'TIER-2',
    difficulty: 'medium',
    difficultyLabel: 'Medium',
    topic: 'Correlated Subqueries & EXISTS',
    question: 'Why is WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) often safer and faster than IN for large or nullable subqueries?',
    options: [
      'EXISTS executes once per database startup and caches results globally',
      'EXISTS automatically creates a temporary index on orders.user_id',
      'IN cannot join on integer columns',
      'EXISTS tests boolean existence and short-circuits on the first matching row without materialized NULL-comparison issues'
    ],
    correctAnswer: 'EXISTS tests boolean existence and short-circuits on the first matching row without materialized NULL-comparison issues',
    explanation: 'EXISTS evaluates strictly to TRUE or FALSE (never UNKNOWN) and can stop scanning as soon as one matching row is found.'
  },
  {
    id: 21,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Window Ranking Functions',
    question: 'For scores [100, 100, 90] ordered descending, what values do ROW_NUMBER(), RANK(), and DENSE_RANK() produce respectively?',
    options: [
      'ROW_NUMBER: 1,2,3 | RANK: 1,1,3 | DENSE_RANK: 1,1,2',
      'ROW_NUMBER: 1,1,2 | RANK: 1,1,3 | DENSE_RANK: 1,2,3',
      'ROW_NUMBER: 1,2,3 | RANK: 1,1,2 | DENSE_RANK: 1,1,3',
      'ROW_NUMBER: 1,1,3 | RANK: 1,2,3 | DENSE_RANK: 1,1,2'
    ],
    correctAnswer: 'ROW_NUMBER: 1,2,3 | RANK: 1,1,3 | DENSE_RANK: 1,1,2',
    explanation: 'ROW_NUMBER assigns unique sequential integers even on ties; RANK leaves gaps after ties (1, 1, 3); DENSE_RANK leaves no gaps (1, 1, 2).'
  },
  {
    id: 22,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Window Frame Defaults (RANGE vs ROWS)',
    question: 'Two rows share the exact same order_date = \'2026-05-01\' with amounts 10 and 20. What does SUM(amount) OVER (ORDER BY order_date) return for BOTH rows?',
    codeSnippet: 'SELECT order_date, amount,\n  SUM(amount) OVER (ORDER BY order_date) AS running_total\nFROM sales;',
    options: [
      '10 for the first row and 30 for the second row',
      '10 for the first row and 20 for the second row',
      '30 for both rows because the default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which includes all peer rows',
      'The database raises an error due to non-unique ORDER BY keys'
    ],
    correctAnswer: '30 for both rows because the default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which includes all peer rows',
    explanation: 'In standard SQL, specifying ORDER BY in OVER() without an explicit frame defaults to RANGE (not ROWS). Peers with identical ORDER BY keys are included together in the frame; use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW for strict row-by-row running totals.'
  },
  {
    id: 23,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'LAST_VALUE Window Frame Trap',
    question: 'Why does LAST_VALUE(price) OVER (PARTITION BY sku ORDER BY updated_at) unexpectedly return the current row price on every row instead of the partition maximum timestamp price?',
    options: [
      'Because the default window frame stops at CURRENT ROW, so the frame never sees subsequent rows unless you specify ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING',
      'LAST_VALUE is a non-standard alias for LAG(price, 0)',
      'PARTITION BY disables ORDER BY inside LAST_VALUE',
      'LAST_VALUE only evaluates the first row when updated_at is indexed'
    ],
    correctAnswer: 'Because the default window frame stops at CURRENT ROW, so the frame never sees subsequent rows unless you specify ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING',
    explanation: 'When ORDER BY is present without an explicit frame clause, the window frame ends at CURRENT ROW. Extending the frame to UNBOUNDED FOLLOWING allows LAST_VALUE to see the final row of the partition.'
  },
  {
    id: 24,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Isolation Levels & Write Skew',
    question: 'Under Snapshot Isolation (such as PostgreSQL REPEATABLE READ), which concurrency anomaly can still occur even though dirty reads, non-repeatable reads, and phantom reads are prevented?',
    options: [
      'Dirty write',
      'Read uncommitted',
      'Lost update on the exact same row',
      'Write skew, where two concurrent transactions read an overlapping snapshot and update disjoint rows that violate a multi-row invariant'
    ],
    correctAnswer: 'Write skew, where two concurrent transactions read an overlapping snapshot and update disjoint rows that violate a multi-row invariant',
    explanation: 'Snapshot Isolation detects first-committer-wins conflicts only when two transactions write the same row. Disjoint writes based on a shared invariant (e.g., ensuring at least one doctor remains on call) succeed concurrently unless SERIALIZABLE (SSI) or explicit locking is used.'
  },
  {
    id: 25,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'CHECK Constraint Three-Valued Logic',
    question: 'A table defines age INT CHECK (age >= 18). What happens when you execute INSERT INTO applicants (age) VALUES (NULL);?',
    options: [
      'The insert fails because NULL is not >= 18',
      'The insert succeeds because CHECK constraints reject only FALSE, whereas NULL >= 18 evaluates to UNKNOWN',
      'The database coerces NULL to 18 automatically',
      'The insert succeeds only under READ UNCOMMITTED'
    ],
    correctAnswer: 'The insert succeeds because CHECK constraints reject only FALSE, whereas NULL >= 18 evaluates to UNKNOWN',
    explanation: 'Unlike WHERE (which accepts only TRUE), a SQL CHECK constraint fails only when its predicate evaluates to FALSE. An UNKNOWN result from NULL passes unless NOT NULL is also declared.'
  },
  {
    id: 26,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'MVCC Mechanics',
    question: 'In a Multi-Version Concurrency Control (MVCC) storage engine like PostgreSQL, how do concurrent readers and writers interact on the same table?',
    options: [
      'Writers acquire table-level exclusive locks that block all SELECT queries until COMMIT',
      'Readers acquire shared row locks that force writers to wait until SELECT finishes',
      'Readers see a consistent transaction snapshot of row versions without blocking writers, and writers create new tuple versions without blocking readers',
      'Old row versions are overwritten in place immediately on UPDATE and reconstructed from the undo log only for SERIALIZABLE transactions'
    ],
    correctAnswer: 'Readers see a consistent transaction snapshot of row versions without blocking writers, and writers create new tuple versions without blocking readers',
    explanation: 'MVCC maintains multiple row versions (with transaction visibility metadata or undo chains) so snapshot readers never block concurrent writers and vice versa, shifting cleanup work to vacuum/purge processes.'
  },
  {
    id: 27,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Recursive CTEs & Cycles',
    question: 'When traversing a graph table with a WITH RECURSIVE CTE, how does replacing UNION ALL with UNION in the recursive query affect execution on a cyclic graph?',
    options: [
      'UNION deduplicates newly generated rows against previously seen rows, stopping traversal on repeated nodes (whereas UNION ALL loops infinitely without a cycle guard)',
      'UNION throws an error immediately upon detecting any cycle',
      'UNION ALL automatically tracks visited node IDs in a hidden hash set',
      'Both behave identically because recursive CTEs cap depth at 10'
    ],
    correctAnswer: 'UNION deduplicates newly generated rows against previously seen rows, stopping traversal on repeated nodes (whereas UNION ALL loops infinitely without a cycle guard)',
    explanation: 'A recursive CTE stops when the working table produces zero new rows. UNION discards duplicate rows already emitted in prior iterations, naturally terminating cycles (provided the projected columns converge), while UNION ALL does not deduplicate.'
  },
  {
    id: 28,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Keyset vs Offset Pagination',
    question: 'Why does keyset pagination (WHERE (created_at, id) < (:last_ts, :last_id) ORDER BY created_at DESC, id DESC LIMIT 20) outperform OFFSET 100000 LIMIT 20 on large tables?',
    options: [
      'Keyset pagination works without any index on (created_at, id)',
      'OFFSET disables query caching across all connections',
      'Tuple comparisons bypass ACID durability checks',
      'OFFSET forces the engine to scan and discard 100,000 rows and can shift results when rows are inserted/deleted; keyset seeks directly into the B-tree index in O(log N)'
    ],
    correctAnswer: 'OFFSET forces the engine to scan and discard 100,000 rows and can shift results when rows are inserted/deleted; keyset seeks directly into the B-tree index in O(log N)',
    explanation: 'Large OFFSET values still traverse and count discarded rows before returning the slice and suffer page drift on concurrent mutations, whereas keyset pagination seeks straight to the cursor boundary using an index.'
  },
  {
    id: 29,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Query Optimization & Sargability',
    question: 'Assuming a standard B-tree index exists on created_at (and no expression index), why is WHERE created_at >= \'2026-01-01\' AND created_at < \'2027-01-01\' faster than WHERE EXTRACT(YEAR FROM created_at) = 2026?',
    options: [
      'EXTRACT returns a string, causing implicit type coercion on every row',
      'Applying EXTRACT() to the indexed column makes the predicate non-sargable, preventing a B-tree range scan and forcing a full scan',
      'EXTRACT() acquires an exclusive lock on the index metadata',
      'SQL optimizers cannot combine < and >= predicates on timestamps'
    ],
    correctAnswer: 'Applying EXTRACT() to the indexed column makes the predicate non-sargable, preventing a B-tree range scan and forcing a full scan',
    explanation: 'A B-tree stores raw created_at values, not EXTRACT(YEAR FROM created_at) outputs. Keeping the column bare on one side of a range comparison lets the planner perform a tight index range scan.'
  },
  {
    id: 30,
    sectionId: 'TIER-3',
    difficulty: 'hard',
    difficultyLabel: 'Extremely Hard',
    topic: 'Phantom Reads vs Non-Repeatable Reads',
    question: 'What precisely distinguishes a Phantom Read from a Non-Repeatable Read within a single transaction?',
    options: [
      'A non-repeatable read occurs when re-reading the same row yields modified values; a phantom read occurs when re-running a range query returns newly inserted or deleted rows matching the predicate',
      'A non-repeatable read sees uncommitted changes from a rolled-back transaction; a phantom read sees committed updates',
      'Phantom reads occur only in DELETE statements, never SELECT statements',
      'They are two terms for the exact same anomaly'
    ],
    correctAnswer: 'A non-repeatable read occurs when re-reading the same row yields modified values; a phantom read occurs when re-running a range query returns newly inserted or deleted rows matching the predicate',
    explanation: 'Row-level read locks prevent existing rows from changing (stopping non-repeatable reads), but without range/next-key locks or snapshot isolation, another transaction can insert new rows matching the WHERE predicate (phantoms).'
  }
];
