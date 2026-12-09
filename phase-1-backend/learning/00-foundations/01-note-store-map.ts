// PHASE 1 · 00-FOUNDATIONS · DRILL 01 — Array vs Map (the Arrays & Hashing gate, in real code)
// Run:  npx tsx 00-foundations/01-note-store-map.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Your API constantly does "give me note #id". Where the notes live decides how fast that is.
//
//   ARRAY  [n1, n2, n3, ... n100000]   find id 99999 → check items one by one → O(n)
//   MAP    { 1→n1, 2→n2, ... }         find id 99999 → jump straight to the key → O(1)
//
// A Map is a hash map: it turns the key into a position, so lookup cost doesn't grow
// with the number of notes. A database index (v6) is the same idea at database scale.
// ---------------------------------------------------------------------------

type Note = { id: number; title: string };

const N = 100_000;
const LOOKUPS = 1_000;

// TODO 1: build `notesArray`: N notes with ids 1..N (title can be `note ${i}`).

// TODO 2: build `notesMap`: a Map<number, Note> holding the same notes, keyed by id.

// TODO 3: time LOOKUPS lookups of the LAST note (id N, the worst case for the array):
//   - array version: notesArray.find(n => n.id === N)
//   - map version:   notesMap.get(N)
//   HINT: const start = performance.now(); ...loop...; console.log(performance.now() - start)

// TODO 4: a tiny note store on top of the Map — these are exactly what your v1 API needs:
//   createNote(title) → assigns the next id, stores it, returns it
//   getNote(id)       → Note | undefined
//   deleteNote(id)    → boolean (true if something was deleted)
//   listNotes()       → Note[]   HINT: a Map remembers insertion order: [...map.values()]

// ---- tests (uncomment once built) ----
// console.log(getNote(5));            // { id: 5, title: "note 5" }
// const made = createNote("milk");
// console.log(made, getNote(made.id));
// console.log(deleteNote(made.id), deleteNote(made.id));   // true, false
// console.log(listNotes().length);    // N

// THINK (answer in a comment):
// - When is a plain array still the better choice? (hint: tiny data, or you always need
//   everything in order anyway)
// - Why does "same key → same position" break if two notes could share an id?
