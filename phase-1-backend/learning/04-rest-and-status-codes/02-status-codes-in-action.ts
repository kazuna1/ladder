// PHASE 1 · MODULE 04 · DRILL 02 — The right status code for every situation
// Run:  npx tsx 04-rest-and-status-codes/02-status-codes-in-action.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Status codes are the API's first word to the client — before the body is even read.
//   2xx = it worked · 4xx = YOU (the client) did something wrong · 5xx = WE (the server) broke
//
// Two pieces every Express app needs, registered LAST:
//   - a 404 catch-all     → for any route that didn't match
//   - an error handler    → 4 parameters (err, req, res, next). Express 5 also sends errors
//                           thrown inside async handlers here automatically.
// Rule for 500s: log the real error for yourself, send a GENERIC message to the client
// (stack traces leak file paths and library versions to attackers).
// ---------------------------------------------------------------------------
import express, { Request, Response, NextFunction } from "express";

const PORT = 3024;
const app = express();
app.use(express.json());
const titles = new Set<string>(["milk"]);

// TODO 1: POST /notes      → 400 if no title · 409 if the title already exists · else 201
// TODO 2: DELETE /notes/:t → 404 if not in the set · else delete it and send 204 (no body!)
//                             HINT: res.status(204).end()
// TODO 3: GET /boom        → throw new Error("database password is hunter2") inside an async handler
// TODO 4: the 404 catch-all (after all routes)
// TODO 5: the error handler (very last): console.error the error, respond 500 { error: "something went wrong" }

// ---- test run (given) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  const post = (body: unknown) =>
    fetch(`${base}/notes`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  try {
    // console.log("no title   →", (await post({})).status);                                   // 400
    // console.log("duplicate  →", (await post({ title: "milk" })).status);                    // 409
    // console.log("created    →", (await post({ title: "eggs" })).status);                    // 201
    // console.log("delete     →", (await fetch(`${base}/notes/eggs`, { method: "DELETE" })).status); // 204
    // console.log("delete 404 →", (await fetch(`${base}/notes/eggs`, { method: "DELETE" })).status); // 404
    // const boom = await fetch(`${base}/boom`);
    // console.log("boom       →", boom.status, await boom.json());   // 500, and NO password in the body!
    // console.log("no route   →", (await fetch(`${base}/nope`)).status);                     // 404
  } finally {
    server.close();
  }
});
