# Phase 1 — HTTP & REST API (v1) 🔌

**What v1 adds:** the very first note app — a backend API in **Express + TypeScript**.
Notes live in server memory (the database comes in v2).

**What you'll SEE when v1 is built:** a tiny page listing your notes, with add and delete.
Restart the server → the notes are gone. (Remember that feeling — it's why v2 exists.)

**New tools:** Node · TypeScript · Express · `tsx` (runs TypeScript directly)

---

## 🔒 Gate: Arrays & Hashing — your first gate

This gate unlocks the **build** of note-app-v1 (you've done this phase's learning before;
the drills below are your refresher, now in TypeScript).

- **Study:** why finding something in an array means checking every item (O(n)), while a
  hash map (`Map`, object) jumps straight to it by key (O(1)).
- **NeetCode:** *Contains Duplicate* (easy) · *Two Sum* (easy) · *Group Anagrams* (medium)
- **Where it's used here:** your note store. Looking up note #9,421 in an array scans
  9,421 notes; in a `Map` it's one step.
- **Test (pass all 4):** explain it · build a tiny hash map from scratch in TS · solve one
  easy + one medium blank · connect it to the note store.

---

## The big picture

**HTTP is just text messages between two programs:**
```
REQUEST  (client → server)          RESPONSE (server → client)
  method   GET / POST / ...           status   200, 404, ...
  path     /notes/3                   headers  Content-Type: application/json
  headers  Authorization, ...         body     {"id":3,"title":"..."}
  body     JSON (for POST/PUT)
```

**An API is a set of endpoints over some data.** REST maps actions onto HTTP methods:
```
GET    /notes       list all notes        200
GET    /notes/:id   one note              200 · 404
POST   /notes       create a note         201 · 400
PUT    /notes/:id   update a note         200 · 400 · 404
DELETE /notes/:id   delete a note         200/204 · 404
```

**Express** wraps Node's built-in `http` module so you don't hand-write routing and body
parsing (module 01 shows you that pain first). **TypeScript** adds types that catch mistakes
*before* the code runs — but types are only a promise: data from the outside world (a request
body) is never checked by TypeScript at runtime. That's what validation is for (v4).

**The controller skeleton you'll use everywhere:** `find → bail (404) → act → respond`.

---

## Modules

| Module | What you learn |
|---|---|
| `00-foundations/` | the gate in real code: an in-memory note store, array vs `Map` |
| `01-how-http-works/` | a raw `node:http` server (feel the pain) · `fetch` and what it does on a 404 |
| `02-typescript-express-setup/` | a typed Express app · typing params and bodies |
| `03-routing-and-controllers/` | `Router` + mounting prefixes · controllers as plain, testable logic |
| `04-rest-and-status-codes/` | designing routes · the right status code for each situation |

Each drill explains its concept in its header comment, then gives TODOs with hints.
Say **"review"** after a drill and I'll check it.

## Setup (once, in this `learning/` folder)
```bash
npm init -y && npm pkg set type=module
npm i express
npm i -D typescript tsx @types/node @types/express
```
Copy the shared `tsconfig.json` from the **Configuration** section of
[ROADMAP.md](../../ROADMAP.md) (don't use `tsc --init` — its newer defaults are stricter).
```bash
npx tsx 00-foundations/01-note-store-map.ts    # run any drill like this
npx tsc                                        # type-check everything (tsx doesn't!)
```

## Then: build note-app-v1
Pass the gate, write [`../note-app-v1-backend/PROJECT.md`](../note-app-v1-backend/PROJECT.md),
then build the API by hand. Once it works, generate a tiny React + Vite page to click through
it (AI-assisted — you review it). Syntax reference: the **Cheatsheet** section below.

---

## 📝 Cheatsheet

### Setup & running
```bash
npm init -y && npm pkg set type=module
npm i express cors
npm i -D typescript tsx @types/node @types/express @types/cors
```
`tsconfig.json` → the shared one in [ROADMAP.md](../../ROADMAP.md) (Configuration).
```json
"scripts": {
  "dev": "tsx watch src/server.ts",
  "typecheck": "tsc"
}
```
> `tsx` runs TypeScript fast but does **not** type-check. Run `npm run typecheck` to catch type errors.

### Minimal typed server
```ts
import express from "express";
import cors from "cors";
import notesRouter from "./routes/notes.js";   // .js even for .ts files when "type": "module"

const app = express();
app.use(cors());            // let the browser frontend call this API
app.use(express.json());    // parse JSON bodies into req.body
app.use("/notes", notesRouter);
app.listen(3001, () => console.log("API on http://localhost:3001"));
```

### Router & mounting
```ts
import { Router } from "express";
const router = Router();
router.get("/", listNotes);
router.get("/:id", getNote);
router.post("/", createNote);
router.delete("/:id", deleteNote);
export default router;
```
> `app.use("/notes", router)` **strips** the prefix: inside the router, paths are `/` and `/:id`.

### Typing requests
```ts
import { Request, Response, NextFunction } from "express";

type Note = { id: number; title: string; body: string };

//                        Request<Params,          ResBody, ReqBody>
function getNote(req: Request<{ id: string }>, res: Response) {
  const id = Number(req.params.id);          // params are ALWAYS strings
  if (Number.isNaN(id)) return res.status(400).json({ error: "id must be a number" });
  ...
}

function createNote(req: Request<{}, {}, { title?: string; body?: string }>, res: Response) {
  const { title } = req.body;                // the type is a promise, NOT a runtime check
  if (!title) return res.status(400).json({ error: "title is required" });
  ...
}
```

### Where request data comes from
```ts
req.params.id     // /notes/:id
req.query.q       // /notes?q=milk
req.body          // JSON body (needs express.json())
req.headers.authorization
```

### Status codes
| Code | When |
|---|---|
| 200 OK | read / update succeeded |
| 201 Created | POST created something (return it) |
| 204 No Content | success, nothing to send back — `res.status(204).end()` |
| 400 Bad Request | the client sent bad input |
| 401 / 403 | not logged in / not allowed (v3) |
| 404 Not Found | no such resource, or no such route |
| 409 Conflict | clashes with existing data (e.g. duplicate) |
| 500 Internal Server Error | your bug — never show the details to the client |

### 404 catch-all & error handler (put these LAST)
```ts
app.use((req, res) => res.status(404).json({ error: "route not found" }));

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);                                  // full detail → your logs
  res.status(500).json({ error: "something went wrong" });  // generic → the client
});
```
> Express 5: errors thrown inside `async` handlers are passed to this error handler automatically.

### fetch (client side)
```ts
const res = await fetch("http://localhost:3001/notes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "milk" }),
});
res.status;      // 201
res.ok;          // true for 200–299 — fetch does NOT throw on 404/500!
await res.json();
```

### CORS in one line
Browsers block a page on one origin (e.g. `localhost:5173`) from calling an API on another
(`localhost:3001`). `app.use(cors())` allows it. In production, allow only your real frontend.
