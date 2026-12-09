-- PHASE 2 · MODULE 01 · DRILL 02 — Filtering, sorting, paging
-- Run in psql:  \i 01-sql-basics/02-filter-sort-page.sql   (after drill 01 created the table)
-- ---------------------------------------------------------------------------
-- THE CONCEPT
-- A real note list is never "give me everything". It's "notes containing 'milk', newest
-- first, 10 per page". That's WHERE + ORDER BY + LIMIT/OFFSET.
--   LIMIT 10 OFFSET 20  = skip 20 rows, then take 10 = page 3.
-- ---------------------------------------------------------------------------

TRUNCATE notes RESTART IDENTITY;
INSERT INTO notes (title, body)
SELECT 'note ' || n, CASE WHEN n % 3 = 0 THEN 'buy milk' ELSE 'other stuff' END
FROM generate_series(1, 35) AS n;     -- 35 practice notes in one statement

-- TODO 1: count all notes.


-- TODO 2: notes whose body contains "milk", case-insensitive.   HINT: ILIKE '%milk%'


-- TODO 3: newest 10 notes (page 1).


-- TODO 4: page 2 and page 4 of the same list. How many rows does page 4 have? Why?


-- TODO 5: only the id and title columns (not *) of page 1.
--   Why might an API prefer to select only the columns it needs?

-- THINK: with OFFSET 100000, Postgres still has to walk past 100,000 rows to throw them
-- away. That's why big apps use "cursor" paging instead — you'll build it in v6.
