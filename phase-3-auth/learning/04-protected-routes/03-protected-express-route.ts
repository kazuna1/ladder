// PHASE 3 · MODULE 04 · DRILL 03 — A real protected route in Express
// Run:  npx tsx 04-protected-routes/03-protected-express-route.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Now plug your middleware into a real server. Middleware order is LEFT TO RIGHT:
//
//     app.get("/me", requireAuth, meController)
//                    └── runs first; only if it calls next() does meController run
//
// TYPESCRIPT NOTE: Express's Request type has no `user` field. The block below
// ("declaration merging") teaches TypeScript that every Request may carry a `user`.
// You write this once per project — it's typing, not logic, so it's given.
// ---------------------------------------------------------------------------
import express, { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

const SECRET = "dev_secret_do_not_use_in_real_life";
const PORT = 3010;
const app = express();
app.use(express.json());

// TODO 1: paste getBearerToken + requireAuth from drill 02, retyped for Express:
//   function requireAuth(req: Request, res: Response, next: NextFunction) { ... }
//   (jwt.verify returns string | JwtPayload — store it only if it's an object.)

// TODO 2: routes
//   GET  /health → { ok: true }                     (public — no middleware)
//   POST /login  → { token }  signed for { userId: 7 }   (fake login, just to get a token)
//   GET  /me     → requireAuth, then respond with { userId: req.user?.userId }

// ---- test run (given: starts the server, calls it, shuts down) ----
const server = app.listen(PORT, async () => {
  const base = `http://localhost:${PORT}`;
  try {
    // const { token } = await (await fetch(`${base}/login`, { method: "POST" })).json();
    // const noToken = await fetch(`${base}/me`);
    // const withToken = await fetch(`${base}/me`, { headers: { Authorization: `Bearer ${token}` } });
    // console.log("health   →", (await fetch(`${base}/health`)).status);   // 200
    // console.log("no token →", noToken.status);                            // 401
    // console.log("token    →", withToken.status, await withToken.json());  // 200 { userId: 7 }
  } finally {
    server.close();
  }
});

// WHAT TO NOTICE: /health stays public, /me is protected — protection is per route,
// decided by whether requireAuth sits in front of the controller.
