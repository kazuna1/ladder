// PHASE 3 · MODULE 06 · DRILL 01 — Secrets from the environment, fail fast
// Run:  npx tsx 06-security-hardening/01-secrets-from-env.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// JWT_SECRET is the club's UV lamp: whoever has it can mint a token for ANY user.
// So it never lives in code or git. It lives in an environment variable (.env locally,
// the hosting platform's settings in production).
//
// "Fail fast": read and check all config ONCE at startup. If the secret is missing or
// weak, crash immediately with a clear message — far better than a server that starts
// fine and then fails (or signs tokens with "undefined") on the first login.
//
// Testing trick: loadConfig takes the env as a PARAMETER, so you can test bad configs
// without touching your real environment. In the real app you'd call loadConfig(process.env).
// ---------------------------------------------------------------------------

type Env = Record<string, string | undefined>;
type Config = { jwtSecret: string; port: number };

// TODO: loadConfig(env: Env): Config
//   - JWT_SECRET missing                 → throw Error("JWT_SECRET is not set")
//   - JWT_SECRET shorter than 32 chars   → throw Error("JWT_SECRET is too short")
//   - PORT: default 3001 when missing; if present but not a number → throw
//   - return { jwtSecret, port }

// ---- tests (uncomment once built) ----
// function tryLoad(label: string, env: Env) {
//   try { console.log("✅", label, loadConfig(env)); }
//   catch (err) { console.log("💥", label, (err as Error).message); }
// }
// const strong = "x".repeat(48);
// tryLoad("missing secret", {});                                  // 💥 not set
// tryLoad("weak secret   ", { JWT_SECRET: "secret123" });         // 💥 too short
// tryLoad("bad port      ", { JWT_SECRET: strong, PORT: "abc" }); // 💥
// tryLoad("defaults      ", { JWT_SECRET: strong });              // ✅ port 3001
// tryLoad("custom port   ", { JWT_SECRET: strong, PORT: "8080" });// ✅ port 8080

// MAKE A REAL SECRET (run in your terminal, paste the output into .env):
//   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
