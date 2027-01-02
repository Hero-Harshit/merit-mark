export const sqlStudyGuide = {
  subjectId: 'sql',
  subjectName: 'SQL',
  title: 'SQL & Query Tuning',
  subtitle:
    'Tables, NULL rules, joins, CTEs, window functions, transactions, and indexes.',
  estimatedReadMinutes: 20,
  overview:
    'SQL lets you describe the data you want and let the database figure out how to fetch it. Learn clause order (FROM before WHERE before SELECT), how NULL affects filters, how window functions rank rows, and how indexes keep queries fast.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Relational Constraints, Three-Valued NULL Logic & Aggregation',
      summary:
        'Design normalized tables with integrity constraints, filter accurately around NULLs, and understand logical query execution order.',
      keyConcepts: [
        {
          term: 'DDL, DML, DCL & TCL',
          description:
            'DDL (CREATE, ALTER, DROP) defines schemas; DML (SELECT, INSERT, UPDATE, DELETE) manipulates rows; DCL (GRANT, REVOKE) manages permissions; TCL (BEGIN, COMMIT, ROLLBACK) controls transactions.',
        },
        {
          term: 'Logical Execution Order',
          description:
            'Although written SELECT -> FROM -> WHERE, engines logically evaluate FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT. This explains why column aliases from SELECT cannot be referenced in WHERE.',
        },
        {
          term: 'Three-Valued Logic & NULL Semantics',
          description:
            'NULL represents missing or unknown data. Comparing NULL = NULL or NULL <> 5 evaluates to UNKNOWN (falsy in WHERE). Always test with IS NULL / IS NOT NULL and substitute defaults with COALESCE(a, b).',
        },
        {
          term: 'COUNT(*) vs. COUNT(column)',
          description:
            'COUNT(*) counts all rows including NULLs, whereas COUNT(column) skips rows where that column is NULL. COUNT(DISTINCT column) counts unique non-NULL values.',
        },
        {
          term: 'WHERE vs. HAVING',
          description:
            'WHERE filters individual rows before grouping occurs; HAVING filters aggregated groups after GROUP BY has been computed.',
        },
      ],
      bestPractices: [
        'Qualify non-aggregated columns consistently: every non-aggregated expression in SELECT must appear in GROUP BY.',
        'Prefer explicit column lists over SELECT * in production queries to avoid breaking callers on schema evolution.',
        'Use NULLIF(denominator, 0) inside division expressions (total / NULLIF(count, 0)) to return NULL safely instead of raising divide-by-zero errors.',
        'Verify LIKE wildcards: "%" matches zero or more characters and "_" matches exactly one character.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Joins, Anti-Joins, Set Operators & Common Table Expressions',
      summary:
        'Combine datasets accurately across multiple tables without falling into Cartesian explosions, filter-placement bugs, or NOT IN NULL traps.',
      keyConcepts: [
        {
          term: 'INNER vs. OUTER Joins & Predicate Placement',
          description:
            'In a LEFT JOIN, placing a filter on the right table inside WHERE converts the outer join into an effective INNER JOIN by discarding NULL-extended rows. Put right-table conditions in the ON clause when unmatched left rows must remain.',
        },
        {
          term: 'The NOT IN NULL Trap',
          description:
            'If a subquery inside "WHERE id NOT IN (SELECT ref_id FROM ...)" returns even a single NULL, the entire NOT IN expression evaluates to UNKNOWN and returns zero rows. Use NOT EXISTS or a LEFT JOIN ... WHERE right.id IS NULL anti-join instead.',
        },
        {
          term: 'UNION vs. UNION ALL',
          description:
            'UNION sorts or hashes results to deduplicate rows across queries. UNION ALL preserves all rows directly in O(N) without deduplication overhead and is faster when duplicates are impossible or desired.',
        },
        {
          term: 'Common Table Expressions (WITH)',
          description:
            'CTEs break complex multi-stage transformations into named, readable temporary result sets scoped to a single statement.',
        },
        {
          term: 'Correlated vs. Non-Correlated Subqueries',
          description:
            'A non-correlated subquery runs once independently, whereas a correlated subquery references columns from the outer row, making EXISTS/NOT EXISTS a clean choice for semi-join checks.',
        },
      ],
      bestPractices: [
        'Use EXISTS instead of IN when testing existence against large subqueries, as EXISTS short-circuits on the first matching row.',
        'Default to UNION ALL unless deduplication is explicitly required.',
        'Watch for fan-out joins: joining two 1-to-many child tables to the same parent multiplies row counts before aggregation.',
        'Always verify join predicates exist on every table in a multi-join query to avoid accidental CROSS JOIN Cartesian products.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Window Functions, Recursive CTEs, Isolation & Index Tuning',
      summary:
        'Write analytical queries without collapsing detail rows, navigate hierarchical trees, prevent concurrency anomalies, and design sargable indexed queries.',
      keyConcepts: [
        {
          term: 'Window Functions (OVER)',
          description:
            'Window functions compute rankings (ROW_NUMBER, RANK, DENSE_RANK), offsets (LAG, LEAD), and running aggregates across partitions without collapsing rows like GROUP BY. Window frames distinguish ROWS (physical rows) from RANGE (logical peer values).',
        },
        {
          term: 'RANK vs. DENSE_RANK vs. ROW_NUMBER',
          description:
            'For tied values [95, 95, 90]: ROW_NUMBER gives 1, 2, 3; RANK gives 1, 1, 3 (leaves gaps); DENSE_RANK gives 1, 1, 2 (no gaps).',
        },
        {
          term: 'Recursive CTEs (WITH RECURSIVE)',
          description:
            'Consists of an anchor member combined via UNION ALL with a recursive member referencing the CTE itself, enabling traversal of org charts, category trees, and dependency graphs.',
        },
        {
          term: 'ACID Isolation Levels & Anomalies',
          description:
            'READ COMMITTED prevents dirty reads; REPEATABLE READ prevents non-repeatable reads; SERIALIZABLE prevents phantom reads and guarantees equivalence to serial execution.',
        },
        {
          term: 'B-Tree Composite Indexes & Sargability',
          description:
            'A composite index on (col_a, col_b) satisfies lookups on (col_a) or (col_a, col_b) via the leftmost prefix rule, but cannot efficiently serve predicates on (col_b) alone. Wrapping an indexed column in a function (e.g., YEAR(created_at) = 2026) makes the predicate non-sargable and forces a full scan.',
        },
      ],
      bestPractices: [
        'Inspect query plans with EXPLAIN ANALYZE to compare estimated vs. actual row counts and spot unexpected Sequential Scans.',
        'Order composite index columns by equality predicates first and range predicates last.',
        'Use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW when deterministic running totals are needed even on duplicate ORDER BY keys.',
        'Keep transactions as short as possible to minimize lock contention and deadlock probability.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'Execution order',
      description: 'Logical evaluation order explaining alias visibility and filtering phases.',
    },
    {
      item: 'NULL check',
      description: 'Handles unknown values properly under three-valued SQL logic.',
    },
    {
      item: 'Anti-join',
      description: 'Finds unmatched rows safely even when nullable keys exist.',
    },
    {
      item: 'Set combine',
      description: 'Concatenates compatible result sets without costly sort deduplication.',
    },
    {
      item: 'CTE',
      description: 'Defines a readable named temporary result set for the query.',
    },
    {
      item: 'ROW_NUMBER()',
      description: 'Assigns strictly unique sequential integers 1, 2, 3 per partition.',
    },
    {
      item: 'DENSE_RANK()',
      description: 'Assigns identical ranks to ties without leaving gaps.',
    },
    {
      item: 'LAG() / LEAD()',
      description: 'Reads previous or subsequent row values without a self-join.',
    },
    {
      item: 'Transaction control',
      description: 'Groups DML statements into an atomic all-or-nothing unit of work.',
    },
    {
      item: 'Composite index',
      description: 'Speeds up filters matching leftmost prefix (a) or (a, b).',
    },
  ],
};
