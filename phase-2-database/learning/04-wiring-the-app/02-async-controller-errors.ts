// PHASE 2 · MODULE 04 · DRILL 02 — Async controllers with the right errors
// Run:  npx tsx --env-file=.env 04-wiring-the-app/02-async-controller-errors.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// With a database, every controller becomes ASYNC and every query can fail. Map each
// failure to the right answer:
//
//   bad id ("abc")                 → 400   (check BEFORE touching the DB)
//   findUnique returned null       → 404
//   update/delete threw P2025      → 404
//   duplicate unique value (P2002) → 409
//   anything else (DB down, bug)   → 500 with a GENERIC message, real error in your logs
//
// Express 5 sends errors thrown in async handlers to your error handler automatically,
// so you only catch the errors you want to turn into 4xx.
// ---------------------------------------------------------------------------
import express, { Request, Response, NextFunction } from "express";

const PORT = 3025;
const app = express();
app.use(express.json());

// TODO 0: create your Prisma client (same as drill 03-02).

// TODO 1: GET /notes/:id   → 400 · 404 · 200     (findUnique)
// TODO 2: PATCH /notes/:id → 400 · 404 (catch P2025) · 200   (update with only the fields sent)
// TODO 3: DELETE /notes/:id → 400 · 404 (catch P2025) · 204
// TODO 4: error handler (last): console.error(err); 500 { error: "something went wrong" }

// ---- test run (given) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  try {
    // console.log((await fetch(`${base}/notes/abc`)).status);                          // 400
    // console.log((await fetch(`${base}/notes/999999`)).status);                       // 404
    // console.log((await fetch(`${base}/notes/999999`, { method: "DELETE" })).status);  // 404
    // const patch = await fetch(`${base}/notes/1`, {
    //   method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body: "edited" }),
    // });
    // console.log(patch.status, await patch.json());                                  // 200 (if note 1 exists)
  } finally {
    server.close();
    // await prisma.$disconnect();
  }
});

// THINK: stop Postgres and call GET /notes/1. What status do you get, and what does the
// client see? Is anything secret leaking?
