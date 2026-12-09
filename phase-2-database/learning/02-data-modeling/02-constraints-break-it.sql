-- PHASE 2 · MODULE 02 · DRILL 02 — Constraints: the database says no
-- Run in psql, ONE statement at a time (each bad insert is supposed to fail)
-- ---------------------------------------------------------------------------
-- THE CONCEPT
-- Your API should validate input (v4). But code has bugs, scripts skip the API, a teammate
-- writes a quick fix at 2 a.m. Constraints are the LAST LINE OF DEFENSE: whatever path the
-- data takes, the database refuses rows that break the rules.
-- Each error also has a code your backend can recognize, e.g.
--   23502 not_null_violation · 23514 check_violation · 23505 unique_violation
-- ---------------------------------------------------------------------------

-- (uses notes_v2 from drill 01 — run that first)

-- TODO 1: insert a note with title NULL. Read the error. Which constraint fired?

-- TODO 2: insert a note with title '' (empty). Does your CHECK catch it?

-- TODO 3: insert a note with a 300-character title.   HINT: repeat('x', 300)

-- TODO 4: insert a valid note leaving out body, is_pinned, created_at. SELECT it.
--   Which values did the defaults fill in?

-- TODO 5: add a rule that two notes can't share the same title:
--   ALTER TABLE notes_v2 ADD CONSTRAINT notes_title_unique UNIQUE (title);
--   Insert the same title twice. Note the error code — your v2 API will turn it into a 409.

-- THINK: if the API already checks "title is required", why still keep NOT NULL in the DB?
