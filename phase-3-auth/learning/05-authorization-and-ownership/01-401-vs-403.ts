// PHASE 3 · MODULE 05 · DRILL 01 — 401 vs 403 vs 404
// Run:  npx tsx 05-authorization-and-ownership/01-401-vs-403.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Three different "no"s, and clients rely on you using the right one:
//
//   401 Unauthorized → "I don't know WHO you are"        (no / bad / expired token)
//   403 Forbidden    → "I know you, but you may NOT"     (it's someone else's note)
//   404 Not Found    → "that thing doesn't exist"
//
// The ORDER of the checks matters: first who are you, then does it exist, then is it yours.
// ---------------------------------------------------------------------------

type Note = { id: number; ownerId: number; text: string };

const notes: Note[] = [
  { id: 1, ownerId: 7, text: "alice's note" },
  { id: 2, ownerId: 8, text: "bob's note" },
];

// TODO: decide(requesterId: number | null, noteId: number): 200 | 401 | 403 | 404
//   requesterId is null when there was no valid token.
//   Check in this order: identity → existence → ownership.

// ---- tests (uncomment once built) ----
// console.log(decide(null, 1));   // 401 — nobody logged in
// console.log(decide(7, 99));     // 404 — no such note
// console.log(decide(7, 2));      // 403 — bob's note, alice asking
// console.log(decide(7, 1));      // 200 — alice's own note

// THINK (answer in a comment): some APIs return 404 instead of 403 for someone else's
// resource, so an attacker can't even learn that note #2 exists. When would you prefer
// that? What do you lose? (There's no single right answer — this is an architect's
// trade-off. Note it in your v3 PROJECT.md.)
