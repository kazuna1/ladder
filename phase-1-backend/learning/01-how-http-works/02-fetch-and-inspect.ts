// PHASE 1 · MODULE 01 · DRILL 02 — fetch: what a client actually gets back
// Run:  npx tsx 01-how-http-works/02-fetch-and-inspect.ts      (needs internet)
// ---------------------------------------------------------------------------
// THE CONCEPT
// Your frontend talks to your API with fetch. Knowing exactly what fetch returns prevents a
// whole class of bugs. The big one:
//
//   fetch does NOT throw on 404 or 500. It only throws if the network itself fails.
//   A 404 is a perfectly "successful" fetch that carries a 404 status. You must check res.ok.
//
// We use jsonplaceholder.typicode.com, a free fake REST API, as the server.
// ---------------------------------------------------------------------------

const BASE = "https://jsonplaceholder.typicode.com";

// TODO 1: GET `${BASE}/todos/1` and print:
//   res.status, res.ok, res.headers.get("content-type"), and the JSON body.

// TODO 2: GET `${BASE}/todos/999999` (doesn't exist). Print res.status and res.ok.
//   Wrap it in try/catch and log inside the catch too — does the catch ever run?

// TODO 3: POST `${BASE}/posts` with a JSON body { title: "hi", body: "there", userId: 1 }.
//   Don't forget the header: { "Content-Type": "application/json" }
//   Print the status (expect 201) and the body (the server echoes it back with a new id).

// TODO 4: write a small helper you'll reuse in every frontend from now on:
//   async function getJson<T>(url: string): Promise<T>
//   → fetch; if !res.ok, THROW an Error(`HTTP ${res.status}`); otherwise return res.json().
//   Test it on /todos/1 (works) and /todos/999999 (throws).

// WHAT TO NOTICE: your API's status codes are a CONTRACT with the frontend. If you return
// 200 with { error } instead of a proper 404, every client like getJson gets fooled.
