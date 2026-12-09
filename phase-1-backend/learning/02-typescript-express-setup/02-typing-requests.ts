// PHASE 1 · MODULE 02 · DRILL 02 — Typing params and bodies (and the limit of types)
// Run:  npx tsx 02-typescript-express-setup/02-typing-requests.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Express's Request has type slots:   Request<Params, ResBody, ReqBody, Query>
//
//   Request<{ id: string }>                         → req.params.id is a string
//   Request<{}, {}, { title?: string }>             → req.body.title is string | undefined
//
// TWO TRUTHS TO REMEMBER:
//   1. URL params are ALWAYS strings. "/notes/42" gives "42", not 42. Convert + check.
//   2. A body type is only a PROMISE to TypeScript, not a check. The client can send anything
//      ({ title: 123 }, nothing at all...). TypeScript can't see runtime data — you must check
//      it yourself (by hand now; with Zod in v4).
// ---------------------------------------------------------------------------
import express, { Request, Response } from "express";

type Note = { id: number; title: string };
const PORT = 3022;
const app = express();
app.use(express.json());
const notes: Note[] = [{ id: 1, title: "first note" }];

// TODO 1: GET /notes/:id   typed as Request<{ id: string }>
//   - Number(req.params.id); if it's NaN → 400 { error: "id must be a number" }
//   - not found → 404 · found → 200 with the note

// TODO 2: POST /notes   typed as Request<{}, {}, { title?: unknown }>
//   - title missing, or not a string, or empty after trim → 400
//   - otherwise push a new note and return 201 with it
//   (Why `unknown` and not `string`? Because that's the honest type of client data.)

// ---- test run (given) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  const post = (body: unknown) =>
    fetch(`${base}/notes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  try {
    // console.log((await fetch(`${base}/notes/1`)).status);      // 200
    // console.log((await fetch(`${base}/notes/abc`)).status);    // 400
    // console.log((await fetch(`${base}/notes/99`)).status);     // 404
    // console.log((await post({ title: "milk" })).status);       // 201
    // console.log((await post({ title: 123 })).status);          // 400 — types didn't save you, your check did
    // console.log((await post({})).status);                      // 400
  } finally {
    server.close();
  }
});
