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
      codeExamples: [
        {
          title: 'Schema Constraints & Safe NULL Handling',
          code: `CREATE TABLE candidates (
  candidate_id INT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  cohort_code VARCHAR(20) DEFAULT 'OPEN'
);

CREATE TABLE attempts (
  attempt_id INT PRIMARY KEY,
  candidate_id INT NOT NULL
    REFERENCES candidates(candidate_id) ON DELETE CASCADE,
  score INT NOT NULL CHECK (score BETWEEN 0 AND 30),
  remarks VARCHAR(255)
);

SELECT
  candidate_id,
  COALESCE(remarks, 'No remarks recorded') AS summary_note
FROM attempts
WHERE remarks IS NOT NULL;`,
          note: 'CHECK constraints enforce domain invariants at the storage boundary, preventing invalid scores regardless of which client writes to the table.',
        },
        {
          title: 'Grouping & Post-Aggregation Filtering',
          code: `SELECT
  c.cohort_code,
  COUNT(*) AS total_attempts,
  AVG(a.score) AS avg_score
FROM candidates c
JOIN attempts a ON a.candidate_id = c.candidate_id
WHERE a.score >= 10
GROUP BY c.cohort_code
HAVING COUNT(*) >= 5
ORDER BY avg_score DESC;`,
          note: 'Filtering out scores below 10 in WHERE shrinks the working set prior to grouping, while HAVING enforces the minimum group size of 5.',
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
      codeExamples: [
        {
          title: 'Safe Anti-Join with NOT EXISTS vs. LEFT JOIN',
          code: `-- Preferred: immune to NULL values in attempts.candidate_id
SELECT c.candidate_id, c.full_name
FROM candidates c
WHERE NOT EXISTS (
  SELECT 1
  FROM attempts a
  WHERE a.candidate_id = c.candidate_id
);

-- Equivalent outer anti-join pattern
SELECT c.candidate_id, c.full_name
FROM candidates c
LEFT JOIN attempts a ON a.candidate_id = c.candidate_id
WHERE a.attempt_id IS NULL;`,
          note: 'Always prefer NOT EXISTS over NOT IN when checking for missing relationships across nullable foreign-key columns.',
        },
        {
          title: 'Multi-Stage CTE with Conditional Aggregation',
          code: `WITH scored AS (
  SELECT
    candidate_id,
    score,
    CASE
      WHEN score >= 15 THEN 'QUALIFIED'
      ELSE 'NOT QUALIFIED'
    END AS status
  FROM attempts
)
SELECT
  status,
  COUNT(*) AS attempt_count
FROM scored
GROUP BY status;`,
          note: 'CASE expressions evaluate branches top-to-bottom and return on the first matching WHEN condition.',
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
      codeExamples: [
        {
          title: 'Top-N Per Group & Running Frame with Window Functions',
          code: `WITH ranked AS (
  SELECT
    subject_id,
    candidate_id,
    score,
    DENSE_RANK() OVER (
      PARTITION BY subject_id
      ORDER BY score DESC
    ) AS subject_rank,
    score - LAG(score) OVER (
      PARTITION BY subject_id
      ORDER BY attempt_id
    ) AS delta_from_prev
  FROM attempts
)
SELECT subject_id, candidate_id, score, delta_from_prev
FROM ranked
WHERE subject_rank <= 3;`,
          note: 'Because window functions evaluate after WHERE and GROUP BY, wrapping them in a CTE or derived table is required before filtering on window results.',
        },
        {
          title: 'Recursive Hierarchy & Sargable Date Range',
          code: `WITH RECURSIVE topic_tree AS (
  SELECT topic_id, parent_id, title, 0 AS depth
  FROM topics
  WHERE parent_id IS NULL
  UNION ALL
  SELECT t.topic_id, t.parent_id, t.title, tt.depth + 1
  FROM topics t
  JOIN topic_tree tt ON t.parent_id = tt.topic_id
)
SELECT * FROM topic_tree;

-- Index-friendly range filter (avoids YEAR(col) = 2026)
SELECT attempt_id, score
FROM attempts
WHERE submitted_at >= '2026-01-01'
  AND submitted_at < '2027-01-01';`,
          note: 'Expressing date filters as half-open intervals [start, next_period) preserves B-Tree range scans on submitted_at.',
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
      syntax: 'FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY',
      description: 'Logical evaluation order explaining alias visibility and filtering phases.',
    },
    {
      item: 'NULL check',
      syntax: 'WHERE col IS NULL / COALESCE(col, fallback)',
      description: 'Handles unknown values properly under three-valued SQL logic.',
    },
    {
      item: 'Anti-join',
      syntax: 'WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.k = a.k)',
      description: 'Finds unmatched rows safely even when nullable keys exist.',
    },
    {
      item: 'Set combine',
      syntax: 'SELECT ... UNION ALL SELECT ...',
      description: 'Concatenates compatible result sets without costly sort deduplication.',
    },
    {
      item: 'CTE',
      syntax: 'WITH cte AS (SELECT ...) SELECT * FROM cte;',
      description: 'Defines a readable named temporary result set for the query.',
    },
    {
      item: 'ROW_NUMBER()',
      syntax: 'ROW_NUMBER() OVER (PARTITION BY g ORDER BY v DESC)',
      description: 'Assigns strictly unique sequential integers 1, 2, 3 per partition.',
    },
    {
      item: 'DENSE_RANK()',
      syntax: 'DENSE_RANK() OVER (PARTITION BY g ORDER BY v DESC)',
      description: 'Assigns identical ranks to ties without leaving gaps.',
    },
    {
      item: 'LAG() / LEAD()',
      syntax: 'LAG(score, 1) OVER (ORDER BY id)',
      description: 'Reads previous or subsequent row values without a self-join.',
    },
    {
      item: 'Transaction control',
      syntax: 'BEGIN; ... COMMIT; / ROLLBACK;',
      description: 'Groups DML statements into an atomic all-or-nothing unit of work.',
    },
    {
      item: 'Composite index',
      syntax: 'CREATE INDEX idx ON tbl (a, b);',
      description: 'Speeds up filters matching leftmost prefix (a) or (a, b).',
    },
  ],
};
