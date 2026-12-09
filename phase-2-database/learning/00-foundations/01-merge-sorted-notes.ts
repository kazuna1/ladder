// PHASE 2 · 00-FOUNDATIONS · DRILL 01 — Merge two sorted lists (the Two Pointers gate, in real code)
// Run:  npx tsx 00-foundations/01-merge-sorted-notes.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Two lists, both already sorted. You want one sorted list. The slow way: glue them and
// call .sort() → O((n+m) log(n+m)). The two-pointer way: one finger on each list, always
// take the smaller of the two fingers, move that finger forward → one pass, O(n+m).
//
//   A: [1, 4, 9]        i →
//   B: [2, 3, 10]       j →
//   out: 1 2 3 4 9 10
//
// Databases do exactly this when they combine two sorted results ("merge join").
// ---------------------------------------------------------------------------

type Note = { id: number; title: string; createdAt: number }; // createdAt = minutes, for easy reading

const fromServer: Note[] = [
  { id: 1, title: "a", createdAt: 1 },
  { id: 4, title: "d", createdAt: 4 },
  { id: 9, title: "i", createdAt: 9 },
];
const fromCache: Note[] = [
  { id: 2, title: "b", createdAt: 2 },
  { id: 3, title: "c", createdAt: 3 },
  { id: 10, title: "j", createdAt: 10 },
];

// TODO 1: mergeByCreatedAt(a: Note[], b: Note[]): Note[]
//   Two indexes i and j. While both have items, push the one with the smaller createdAt
//   and advance only that index. Then copy whatever is left of the other list.
//   No .sort() allowed.

// TODO 2: dedupeSortedIds(ids: number[]): number[]
//   ids are sorted, may repeat: [1,1,2,3,3,3,4] → [1,2,3,4].
//   Two pointers: a "write" index and a "read" index. Only one pass.

// ---- tests (uncomment once built) ----
// console.log(mergeByCreatedAt(fromServer, fromCache).map(n => n.createdAt)); // [1,2,3,4,9,10]
// console.log(mergeByCreatedAt([], fromCache).map(n => n.id));                 // [2,3,10]
// console.log(dedupeSortedIds([1, 1, 2, 3, 3, 3, 4]));                         // [1,2,3,4]

// THINK: both tricks only work because the input is SORTED. In SQL, what gives you sorted
// results? (and in v6: what kind of index keeps data sorted so this stays fast?)
