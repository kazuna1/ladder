// PHASE 1 · MODULE 03 · DRILL 01 — Router and mounting (where the prefix goes)
// Run:  npx tsx 03-routing-and-controllers/01-router-and-mounting.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// A Router is a mini-app holding a group of routes. You MOUNT it under a prefix:
//
//     app.use("/notes", notesRouter)
//
// Mounting STRIPS the prefix before the router sees the request:
//     request: GET /notes/42   →   inside the router: req.path = "/42", req.baseUrl = "/notes"
//
// That's why routes inside the router are written "/" and "/:id", not "/notes/:id".
// Bonus: the same router can be mounted at TWO prefixes — which is how APIs keep an old
// version alive ("/api/v1/notes") while adding a new one.
// ---------------------------------------------------------------------------
import express, { Router, Request, Response } from "express";

const PORT = 3023;
const app = express();

// TODO 1: create `notesRouter` with two routes:
//   GET /     → { route: "list",   baseUrl: req.baseUrl, path: req.path }
//   GET /:id  → { route: "one",    id: req.params.id, baseUrl: req.baseUrl, path: req.path }

// TODO 2: mount it TWICE:  at "/notes"  and at "/api/v1/notes"

// ---- test run (given) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  try {
    // console.log(await (await fetch(`${base}/notes`)).json());
    // console.log(await (await fetch(`${base}/notes/42`)).json());
    // console.log(await (await fetch(`${base}/api/v1/notes/42`)).json());
    // console.log((await fetch(`${base}/notesXYZ`)).status);   // 404 — why? (prefixes match whole path segments)
  } finally {
    server.close();
  }
});

// WHAT TO NOTICE: look at baseUrl vs path in the output. One router, two addresses,
// zero duplicated code.
