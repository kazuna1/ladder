// PHASE 2 · MODULE 04 · DRILL 01 — Raw pg vs Prisma (and why $1 matters)
// Run:  npx tsx --env-file=.env 04-wiring-the-app/01-raw-pg-vs-prisma.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Prisma is a layer on top of SQL. To trust a layer, look underneath it once:
//   - do the same query with the raw `pg` driver (you write the SQL)
//   - do it with Prisma and turn on query logging (Prisma shows you the SQL it wrote)
//
// And the most important security habit in all of backend: PARAMETERS.
//   pool.query("... WHERE id = $1", [id])     the value travels SEPARATELY from the SQL ✅
//   pool.query(`... WHERE id = ${id}`)         the value BECOMES part of the SQL ❌
// If id is the text "1 OR 1=1", the second version turns "find note 1" into "find EVERY note".
// ---------------------------------------------------------------------------
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// TODO 1 (raw pg): getNoteRaw(id: number) — parameterized SELECT, return rows[0] ?? null.

// TODO 2 (the attack, safely, on your practice DB):
//   const evil = "1 OR 1=1";
//   a) UNSAFE: pool.query(`SELECT id, title FROM notes WHERE id = ${evil}`) → how many rows?
//   b) SAFE:   pool.query("SELECT id, title FROM notes WHERE id = $1", [evil]) → what happens?
//   Write in a comment why (b) can't be tricked.

// TODO 3 (Prisma): create a client with logging ON (add  log: ["query"]  to the constructor
//   options your setup uses), run prisma.note.findUnique({ where: { id: 1 } }), and read the
//   SQL it prints. Is it parameterized too?

// ---- cleanup (given) ----
await pool.end();

// WHAT TO NOTICE: Prisma writes the same parameterized SQL you'd write by hand. The layer
// isn't magic — it's your skill, automated.
