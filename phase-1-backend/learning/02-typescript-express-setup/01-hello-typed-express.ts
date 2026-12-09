// PHASE 1 · MODULE 02 · DRILL 01 — A typed Express app (and watching TypeScript catch a bug)
// Run:        npx tsx 02-typescript-express-setup/01-hello-typed-express.ts
// Type-check: npx tsc        (uses the tsconfig.json from ROADMAP.md (Configuration) — it has "noEmit": true)
// ---------------------------------------------------------------------------
// THE CONCEPT
// TypeScript = JavaScript + types that are checked BEFORE the code runs.
//   - `tsx` runs your .ts files directly and fast, but it does NOT check types.
//   - `tsc` checks types (our tsconfig says noEmit, so it outputs nothing). Run it to find type errors.
// In real projects: tsx while developing, tsc in CI so type errors never get deployed.
// ---------------------------------------------------------------------------
import express, { Request, Response } from "express";

const PORT = 3021;
const app = express();
app.use(express.json());

// TODO 1: define a type `Note` with id (number), title (string), body (string).

// TODO 2: a typed in-memory list:  const notes: Note[] = [ ...two notes... ]

// TODO 3: routes, with typed handlers (req: Request, res: Response):
//   GET /        → { message: "notes API v1" }
//   GET /health  → { ok: true }
//   GET /notes   → the notes array

// TODO 4 (the important one): break it on purpose. Add a note with title: 123 (a number).
//   - Run with tsx  → what happens?
//   - Run tsc       → what happens?
//   Write in a comment which tool caught it and why that matters. Then fix it.

// ---- test run (given) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  try {
    // console.log(await (await fetch(`${base}/`)).json());
    // console.log(await (await fetch(`${base}/health`)).json());
    // console.log(await (await fetch(`${base}/notes`)).json());
  } finally {
    server.close();
  }
});
