// PHASE 3 · MODULE 06 · DRILL 02 — Don't leak who has an account (messages AND timing)
// Run:  npx tsx 06-security-hardening/02-generic-errors-and-timing.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// You already return the same message for "no such email" and "wrong password".
// But there's a second leak: TIME.
//
//   email exists, wrong password → bcrypt.compare runs → ~80 ms
//   email doesn't exist          → you return instantly → ~0 ms
//
// An attacker measuring response times can still learn which emails are registered
// ("user enumeration"), then target those accounts.
// Fix: when the user isn't found, STILL run bcrypt.compare against a dummy hash, so
// both paths take about the same time.
// ---------------------------------------------------------------------------
import bcrypt from "bcryptjs";

const users = [{ email: "alice@example.com", passwordHash: await bcrypt.hash("cats123", 10) }];
const DUMMY_HASH = await bcrypt.hash("dummy-password-never-matches", 10);
const FAIL = { error: "invalid email or password" };

// TODO 1: loginNaive(email, password)
//   find user → not found? return FAIL immediately → else compare → FAIL or { ok: true }

// TODO 2: loginSafe(email, password)
//   Same results, but when the user is NOT found, still await bcrypt.compare(password, DUMMY_HASH)
//   before returning FAIL.

// ---- timing harness (given) ----
async function timeIt(label: string, fn: () => Promise<unknown>) {
  const start = performance.now();
  const result = await fn();
  console.log(label.padEnd(34), Math.round(performance.now() - start), "ms", result);
}

// ---- tests (uncomment once built) ----
// await timeIt("naive: real email, wrong password", () => loginNaive("alice@example.com", "nope"));
// await timeIt("naive: unknown email",             () => loginNaive("ghost@example.com", "nope"));
// await timeIt("safe:  real email, wrong password", () => loginSafe("alice@example.com", "nope"));
// await timeIt("safe:  unknown email",             () => loginSafe("ghost@example.com", "nope"));
// Expect: naive times differ a lot; safe times are close.

// WHAT TO NOTICE: security isn't only about what you SAY — it's also what an attacker can
// MEASURE. This is the kind of detail interviewers love to hear you mention.
