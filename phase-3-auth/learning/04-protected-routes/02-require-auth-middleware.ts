// PHASE 3 · MODULE 04 · DRILL 02 — The requireAuth middleware (tested without Express)
// Run:  npx tsx 04-protected-routes/02-require-auth-middleware.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// A middleware is just a function (req, res, next) that runs BEFORE the controller.
// It does exactly one of two things:
//   - call next()        → "go on, the controller may run"
//   - end the response   → "stop here" (e.g. res.status(401).json(...)) and RETURN
//
//   request ──▶ requireAuth ──next()──▶ controller ──▶ response
//                    │
//                    └── 401, stop  (controller never runs)
//
// It also ATTACHES what it learned to req (req.user = payload), the same way
// express.json() attaches req.body. Controllers then read req.user.userId.
//
// Below, req/res/next are tiny FAKES, so you can test the logic without a server.
// Express's real objects have the same shape for what we use.
// ---------------------------------------------------------------------------
import jwt from "jsonwebtoken";

const SECRET = "dev_secret_do_not_use_in_real_life";

type Req = { headers: { authorization?: string }; user?: unknown };
type Res = { status(code: number): Res; json(body: unknown): void };
type Next = () => void;

// TODO 1: paste your getBearerToken from drill 01 here.

// TODO 2: requireAuth(req: Req, res: Res, next: Next): void
//   1. token = getBearerToken(req.headers.authorization)
//   2. no token → res.status(401).json({ error: "missing token" }) and RETURN
//   3. try { req.user = jwt.verify(token, SECRET); next(); }
//      catch → res.status(401).json({ error: "invalid or expired token" })
//   (Why must step 2 `return`? What would happen to next() if it didn't?)

// ---- test harness (given — this just records what your middleware did) ----
function run(label: string, authorization?: string) {
  const req: Req = { headers: { authorization } };
  let status = 200;
  let body: unknown;
  let nextCalled = false;
  const res: Res = {
    status(code) { status = code; return res; },
    json(b) { body = b; },
  };
  // requireAuth(req, res, () => { nextCalled = true; });   // ← uncomment once built
  console.log(label, "→", { status, nextCalled, user: req.user, body });
}

// ---- tests (uncomment once built) ----
// const good = jwt.sign({ userId: 7 }, SECRET, { expiresIn: "1h" });
// const expired = jwt.sign({ userId: 7 }, SECRET, { expiresIn: -10 });   // already expired
// run("no header     ", undefined);            // 401, next NOT called
// run("garbage       ", "Bearer not.a.jwt");    // 401
// run("expired       ", `Bearer ${expired}`);   // 401
// run("valid         ", `Bearer ${good}`);      // next called, user.userId === 7

// WHAT TO NOTICE: written once, this function guards EVERY route you put it in front of.
