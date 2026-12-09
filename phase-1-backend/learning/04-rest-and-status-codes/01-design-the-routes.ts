// PHASE 1 · MODULE 04 · DRILL 01 — Design the routes (an architect's warm-up)
// Run:  npx tsx 04-rest-and-status-codes/01-design-the-routes.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// REST = RESOURCES (nouns, in the path) + METHODS (verbs, the HTTP method).
//
//   ✅ POST   /notes            "create a note"     — the verb is the method
//   ❌ POST   /createNote       the verb leaked into the path
//   ❌ GET    /notes/delete/3   a GET that changes data — crawlers and prefetchers will delete things!
//
// Designing routes BEFORE coding is real architecture work: once clients depend on your
// routes, changing them is expensive.
// ---------------------------------------------------------------------------

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Route = { action: string; method: Method; path: string; success: number; failures: number[] };

// TODO: fill this table for the note app. One row per action:
//   1. list all notes                 5. delete a note
//   2. get one note                   6. search notes by text
//   3. create a note                  7. list the notes that have a given tag
//   4. change a note's title only     8. archive a note
// For 6 and 7, decide: query string (?q=...) or a nested path? Write your reasoning in a comment.
// For 8, decide: PATCH /notes/:id { archived: true }  or  POST /notes/:id/archive ? Why?
const routes: Route[] = [
  // { action: "list all notes", method: "GET", path: "/notes", success: 200, failures: [] },
];

// ---- self-check (given — checks the RULES, not your exact answers) ----
const VERBS = ["get", "create", "update", "delete", "add", "remove", "fetch"];
for (const r of routes) {
  const problems: string[] = [];
  if (!r.path.startsWith("/")) problems.push("path should start with /");
  const segments = r.path.toLowerCase().split(/[/?]/);
  if (segments.some((s) => VERBS.some((v) => s.startsWith(v)))) problems.push("verb in the path");
  if (r.method === "POST" && r.action.includes("create") && r.success !== 201) problems.push("create should be 201");
  if (r.method === "GET" && r.failures.includes(201)) problems.push("GET never creates");
  if (r.path.includes(":id") && !r.failures.includes(404)) problems.push("an :id route can 404");
  console.log(problems.length ? "❌" : "✅", r.method.padEnd(6), r.path.padEnd(28), problems.join("; "));
}
if (routes.length < 8) console.log(`… ${8 - routes.length} actions still to design`);
