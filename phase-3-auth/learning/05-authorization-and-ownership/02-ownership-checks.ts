// PHASE 3 · MODULE 05 · DRILL 02 — "Only your own notes"
// Run:  npx tsx 05-authorization-and-ownership/02-ownership-checks.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Every note gets an owner. The owner ALWAYS comes from the token (req.user.userId),
// NEVER from the request body. If you trusted the body, an attacker could send
// { "ownerId": 8 } and create or edit notes as Bob. That bug has a name:
// "mass assignment" — copying client fields straight into your data.
//
// These functions are the logic your v3 controllers will call. `userId` stands for
// req.user.userId (already verified by requireAuth).
// ---------------------------------------------------------------------------

type Note = { id: number; ownerId: number; text: string };
type Result = { status: number; body: unknown };

let notes: Note[] = [
  { id: 1, ownerId: 7, text: "alice: groceries" },
  { id: 2, ownerId: 8, text: "bob: secret plans" },
  { id: 3, ownerId: 7, text: "alice: gym" },
];
let nextId = 4;

// TODO 1: listMyNotes(userId) → { status: 200, body: only that user's notes }

// TODO 2: createNote(userId, input: { text?: string; ownerId?: number })
//   - missing text → 400
//   - IGNORE input.ownerId completely; the owner is userId
//   - → 201 with the new note

// TODO 3: deleteNote(userId, noteId)
//   - no such note → 404 · someone else's → 403 · yours → delete it, 200

// ---- tests (uncomment once built) ----
// console.log(listMyNotes(7));                                   // notes 1 and 3 only
// console.log(createNote(7, { text: "sneaky", ownerId: 8 }));    // owner must be 7, not 8!
// console.log(deleteNote(7, 2));                                 // 403 — bob's note
// console.log(deleteNote(7, 99));                                // 404
// console.log(deleteNote(7, 1));                                 // 200
// console.log(listMyNotes(8));                                   // bob still has his note

// WHAT TO NOTICE: in v2 the database version of "only my notes" is just a WHERE clause:
//   prisma.note.findMany({ where: { ownerId: userId } })
// Forgetting that one condition = every user sees every note. Highest-impact line in v3.
