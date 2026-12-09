// PHASE 1 · MODULE 03 · DRILL 02 — Note logic as plain, testable functions
// Run:  npx tsx 03-routing-and-controllers/02-note-controllers.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Keep the LOGIC separate from Express. Each operation is a plain function that returns
// { status, body }. Then the Express controller becomes one boring line:
//
//     const r = getNote(Number(req.params.id));
//     res.status(r.status).json(r.body);
//
// Why bother? Plain functions are easy to test (no server needed), and when you swap the
// storage for a database in v2, only these functions change — routes and server stay put.
// This is your first taste of LAYERS (route → controller → logic), the core of v8's architecture.
// ---------------------------------------------------------------------------

type Note = { id: number; title: string; body: string };
type Result = { status: number; body: unknown };

const notes = new Map<number, Note>([[1, { id: 1, title: "first", body: "" }]]); // your gate, in use
let nextId = 2;

// TODO: write these 5. Use the skeleton  find → bail (404/400) → act → respond.
//   listNotes(): Result                                       → 200, all notes
//   getNote(id: number): Result                               → 200 · 404
//   createNote(input: { title?: string; body?: string }): Result
//                                                             → 201 · 400 if no title
//   updateNote(id: number, input: { title?: string; body?: string }): Result
//                                                             → 200 · 404 · 400 if title is ""
//                                                               (only change fields that were sent!)
//   deleteNote(id: number): Result                            → 200 · 404

// ---- tests (uncomment once built) ----
// console.log(listNotes());
// console.log(createNote({ title: "milk" }));            // 201, id 2, body ""
// console.log(createNote({}));                           // 400
// console.log(updateNote(2, { body: "2 liters" }));      // 200, title still "milk"
// console.log(updateNote(99, { title: "x" }));           // 404
// console.log(deleteNote(1));                            // 200
// console.log(getNote(1));                               // 404 now

// WHAT TO NOTICE: updateNote's "only change fields that were sent" is called a PARTIAL
// update — the difference between PUT (replace) and PATCH (change some fields).
