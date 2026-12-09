// PHASE 2 · MODULE 03 · DRILL 02 — CRUD with Prisma (and what "not found" looks like)
// Run:  npx tsx 03-prisma/02-prisma-crud.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Same 4 operations as SQL, now as typed function calls:
//   prisma.note.create / findMany / findUnique / update / delete
//
// The trap everyone hits once:
//   findUnique  → returns null when nothing matches          (you check for null → 404)
//   update/delete → THROW when nothing matches (error.code "P2025")  (you catch it → 404)
// Same situation, two different behaviors. Know which is which.
// ---------------------------------------------------------------------------

// TODO 0: create the client the way your Prisma version's setup says
//   (import path + constructor depend on the version — see LEARNING.md, Setup step 4).
//   Something like:  import { PrismaClient } from "<your generated client>";
//                    const prisma = new PrismaClient(/* maybe an adapter */);

// TODO 1: create two notes. Print what comes back — notice id and dates are filled in.

// TODO 2: findMany, newest first. Then only 1 note, skipping 1 (paging, like LIMIT/OFFSET).

// TODO 3: findUnique for an id that exists, then for 999999. Print both results.

// TODO 4: update one note's body. Then try update on id 999999 inside try/catch and print
//   err.code. (Expect "P2025".)

// TODO 5: delete one note, then delete it AGAIN inside try/catch. Same error code?

// TODO 6: at the very end: await prisma.$disconnect()   (otherwise the script may hang)

// WHAT TO NOTICE: you never wrote SQL here — but SQL still ran. Drill 04-01 makes Prisma
// print the SQL it generates, so you can see the layer underneath.
