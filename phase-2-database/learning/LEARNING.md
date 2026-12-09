# Phase 2 — Database (v2) 🗄️

**What v2 adds:** notes stored in **PostgreSQL**, through **Prisma**. In v1 the notes lived
in a server variable and vanished on every restart. Now they survive restarts, crashes,
and deploys.

**What you'll SEE when v2 is built:** restart the server → your notes are still there ·
an edit button.

**New tools:** PostgreSQL · Prisma (with the raw `pg` driver underneath, so Prisma is never magic)

---

## 🔒 Gate: Two Pointers

Unlocks the **build** of note-app-v2 (you've done this phase's learning before; the drills
below are your refresher).

- **Study:** walking through sorted data with two indexes at once, so one pass is enough
  instead of a loop inside a loop (O(n) instead of O(n²)).
- **NeetCode:** *Valid Palindrome* (easy) · *Two Sum II* (medium) · *3Sum* (medium)
- **Where it's used here:** when a database combines two sorted results it walks both with
  two pointers (a "merge join"). Your drill merges two sorted note lists the same way.
- **Test (pass all 4):** explain it · build it from scratch in TS · solve one easy + one
  medium blank · connect it to this phase.

---

## The big picture

**Swap the array for a table.** Your controller shape stays identical; only the storage line changes:
```
v1:  notes.get(id)                          (a Map in memory)
v2:  prisma.note.findUnique({ where: { id } })   (a row in Postgres)
```

**Two layers — understand the bottom one, use the top one:**
```
ON TOP:      Prisma — typed queries from TypeScript      ← what you build with
UNDERNEATH:  SQL sent to Postgres (by Prisma or by pg)   ← what actually runs
```

**Three rules that never change:**
1. **`WHERE` is the most important word.** Forget it on UPDATE/DELETE and you hit every row.
2. **Never build SQL by gluing strings** — always parameters (`$1`), or Prisma (which does it
   for you). Otherwise: SQL injection.
3. **Secrets live in `.env`** (`DATABASE_URL`), which is gitignored.

The database is also your **last line of defense**: constraints (NOT NULL, CHECK, UNIQUE)
reject bad data even if your code has a bug.

---

## Modules

| Module | What you learn |
|---|---|
| `00-foundations/` | the gate in real code: merging two sorted note lists with two pointers |
| `01-sql-basics/` | CRUD in SQL · filtering, sorting, paging |
| `02-data-modeling/` | choosing column types & constraints · watching constraints reject bad data |
| `03-prisma/` | modeling the Note in Prisma · CRUD with Prisma (and what happens when a row is missing) |
| `04-wiring-the-app/` | raw `pg` vs Prisma (see the SQL Prisma writes) · async controllers with proper errors |

Each drill explains its concept in its header comment, then gives TODOs with hints.

## Setup (once, in this `learning/` folder)
1. Make sure PostgreSQL is running, then create a practice database:
   `psql -U postgres -c "CREATE DATABASE notes_learning;"`
2. Install:
   ```bash
   npm init -y && npm pkg set type=module
   npm i pg @prisma/client
   npm i -D typescript tsx prisma @types/node @types/pg
   npx prisma init --datasource-provider postgresql
   ```
3. Put your connection string in `.env` (never commit it):
   `DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/notes_learning"`
4. Prisma's setup details (config file, where the client is generated, driver adapters)
   change between versions — follow what `prisma init` prints and the official
   **Prisma + PostgreSQL quickstart**. Use the `tsconfig.json` from
   the Configuration section of [ROADMAP.md](../../ROADMAP.md).
5. Run SQL drills in psql (`\c notes_learning` then `\i path/to/file.sql`), TS drills with
   `npx tsx <file>`.

## Then: build note-app-v2
Pass the gate, write [`../note-app-v2-database/PROJECT.md`](../note-app-v2-database/PROJECT.md),
then move your v1 note store into Postgres. Syntax reference: the **Cheatsheet** section below.

---

## 📝 Cheatsheet

### SQL: the 4 operations = your CRUD, one layer down
```sql
INSERT INTO notes (title, body) VALUES ('milk', '2 liters') RETURNING *;   -- Create
SELECT * FROM notes ORDER BY created_at DESC;                                -- Read all
SELECT * FROM notes WHERE id = 1;                                            -- Read one
UPDATE notes SET body = '3 liters' WHERE id = 1 RETURNING *;                 -- Update
DELETE FROM notes WHERE id = 1 RETURNING *;                                  -- Delete
```
> `RETURNING *` hands back the affected row. **No `WHERE` on UPDATE/DELETE = every row.** 💀

### Filtering, sorting, paging
```sql
SELECT * FROM notes WHERE title ILIKE '%milk%';     -- case-insensitive contains
SELECT * FROM notes ORDER BY created_at DESC LIMIT 10 OFFSET 20;   -- page 3, 10 per page
SELECT COUNT(*) FROM notes;
```

### The notes table
```sql
CREATE TABLE notes (
  id         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 200),
  body       TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### psql
```
psql -U postgres        connect          \dt          list tables
\c notes_learning       switch database  \d notes     describe a table
\i path/to/file.sql     run a file       \q           quit
```

### The raw driver: pg
```ts
import pg from "pg";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const r = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);   // ✅ parameter
r.rows;       // all rows    r.rows[0]   // one row (or undefined)
// ❌ NEVER:  pool.query(`SELECT * FROM notes WHERE id = ${id}`)   → SQL injection
```

### Prisma: the schema
```prisma
model Note {
  id        Int      @id @default(autoincrement())
  title     String
  body      String   @default("")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```
```bash
npx prisma migrate dev --name init   # turn schema changes into SQL + apply them
npx prisma studio                    # browse your data in the browser
npx prisma generate                  # regenerate the typed client
```

### Prisma: the client
```ts
await prisma.note.create({ data: { title: "milk" } });
await prisma.note.findMany({ orderBy: { createdAt: "desc" }, take: 10, skip: 20 });
await prisma.note.findUnique({ where: { id } });                 // → note or null
await prisma.note.update({ where: { id }, data: { body: "3 l" } });
await prisma.note.delete({ where: { id } });
```
> `findUnique` returns **null** when nothing matches. `update` and `delete` **throw** instead —
> an error with `code === "P2025"` ("record not found"). Map it to a 404.

### Async controller shape
```ts
app.get("/notes/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "id must be a number" });
  const note = await prisma.note.findUnique({ where: { id } });
  if (!note) return res.status(404).json({ error: "not found" });
  res.json(note);
  // a thrown DB error goes to your error handler → generic 500 (Express 5 does this for async)
});
```

### Secrets
`.env` → `DATABASE_URL="postgresql://postgres:PASSWORD@localhost:5432/notes_learning"` ·
**gitignored** · never in code.
