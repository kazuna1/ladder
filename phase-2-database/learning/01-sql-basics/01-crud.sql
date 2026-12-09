-- PHASE 2 · MODULE 01 · DRILL 01 — CRUD in SQL
-- Run in psql:  \c notes_learning   then   \i 01-sql-basics/01-crud.sql
-- ---------------------------------------------------------------------------
-- THE CONCEPT
-- Your 4 API operations, one layer down:
--   POST   → INSERT      GET → SELECT      PUT/PATCH → UPDATE      DELETE → DELETE
-- RETURNING * hands the touched row back — exactly what your API responds with.
-- ---------------------------------------------------------------------------

DROP TABLE IF EXISTS notes;
CREATE TABLE notes (
  id         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT NOT NULL,
  body       TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- TODO 1: INSERT three notes (one with a body, two without). Use RETURNING *.
--   What value did body get when you left it out? Why?


-- TODO 2: SELECT all notes, newest first.


-- TODO 3: SELECT only the note with id 2.


-- TODO 4: UPDATE note 2's body. RETURNING *.   (Say the WHERE out loud before running it.)


-- TODO 5: DELETE note 3. RETURNING *.


-- TODO 6: run TODO 5 again. What comes back? That empty result is your API's 404.

-- WHAT TO NOTICE: id and created_at were filled in by the DATABASE, not by you.
-- In v1 your code invented ids (nextId++). Now the database owns that job.
