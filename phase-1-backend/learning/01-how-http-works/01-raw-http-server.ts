// PHASE 1 · MODULE 01 · DRILL 01 — A server WITHOUT Express (feel the pain first)
// Run:  npx tsx 01-how-http-works/01-raw-http-server.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Express is a layer on top of Node's built-in `http` module. Underneath, every request is
// just: a method, a URL, headers, and maybe a body arriving in chunks. Your handler must
// set the status, the headers, and write the body itself.
//
// Do this once by hand and you'll know exactly what Express gives you for free:
// routing, URL params, JSON body parsing, res.json(), status helpers.
// ---------------------------------------------------------------------------
import http from "node:http";

const PORT = 3020;
const notes = [{ id: 1, title: "first note" }];

const server = http.createServer((req, res) => {
  // TODO 1: log what arrived: req.method, req.url, req.headers["content-type"]

  // TODO 2: "routing" by hand:
  //   GET /notes → status 200, header Content-Type: application/json, body = JSON of notes
  //   HINT: res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(notes));
  //   anything else → 404 with { error: "not found" }

  // TODO 3: POST /notes — read the body BY HAND. It arrives in chunks:
  //   let raw = ""; req.on("data", chunk => raw += chunk);
  //   req.on("end", () => { const data = JSON.parse(raw); ...push a note...; respond 201 });
  //   (What happens if the client sends invalid JSON? Try it — then guess what
  //    express.json() does for you.)
});

// ---- test run (given) ----
server.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  try {
    // console.log((await fetch(`${base}/notes`)).status);                  // 200
    // console.log((await fetch(`${base}/nope`)).status);                   // 404
    // const created = await fetch(`${base}/notes`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ title: "from fetch" }),
    // });
    // console.log(created.status, await created.json());                   // 201 { ... }
  } finally {
    server.close();
  }
});

// WHAT TO NOTICE: count how many lines "routing" took for just 2 routes. Express turns all of
// TODO 2 + TODO 3 into: app.use(express.json()); app.get(...); app.post(...).
