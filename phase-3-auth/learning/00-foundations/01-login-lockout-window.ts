// PHASE 3 · 00-FOUNDATIONS · DRILL 01 — Login lockout (the Sliding Window gate, in real code)
// Run:  npx tsx 00-foundations/01-login-lockout-window.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// Brute force = an attacker trying thousands of passwords on one account. Defense:
// "if an email has 5 failed logins inside the last 15 minutes, lock it."
//
// That rule is a SLIDING WINDOW over time:
//
//   time ──────────────────────────────────────────▶
//        x    x  x       x   x  x         (x = failed attempt)
//                   [ ←── last 15 min ──→ ]   ← the window slides forward with "now"
//
// Attempts that fall out the back of the window stop counting. You only count what's
// inside. Same pattern as the NeetCode problems, just with timestamps.
//
// TESTING TRICK: functions take `now` as a parameter instead of calling Date.now().
// That lets you test "16 minutes later" instantly, without waiting. (This is called
// injecting time — real test suites do this.)
// ---------------------------------------------------------------------------

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60_000; // 15 minutes
const MIN = 60_000;

// failed-attempt timestamps per email, oldest first
const failures = new Map<string, number[]>();

// TODO 1: recordFailure(email: string, now: number): void
//   Add `now` to that email's list (create the list if it doesn't exist yet).

// TODO 2: isLocked(email: string, now: number): boolean
//   a) Drop timestamps that fell out of the window (older than now - WINDOW_MS).
//      They're sorted oldest → newest, so you only ever drop from the FRONT.
//   b) Locked if what's left is >= MAX_FAILS.

// TODO 3: recordSuccess(email: string): void
//   A correct login clears that email's history.

// ---- tests (uncomment once built) ----
// const e = "alice@example.com";
// for (let i = 0; i < 5; i++) recordFailure(e, 0 + i * MIN);   // fails at 0,1,2,3,4 min
// console.log(isLocked(e, 5 * MIN));    // true   — 5 fails within 15 min
// console.log(isLocked(e, 16 * MIN));   // false  — the fail at minute 0 slid out (only 4 left)
// console.log(isLocked(e, 20 * MIN));   // false  — all slid out
// recordFailure(e, 21 * MIN); recordSuccess(e);
// console.log(isLocked(e, 21 * MIN));   // false  — success cleared it

// THINK (answer in a comment):
// - Dropping from the front of an array with .shift() is O(n) per call. How could a moving
//   "start index" (two pointers — your v2 gate!) avoid that?
// - The Map lives in server memory. What breaks if you run 2 servers? (You'll fix this
//   properly with Redis in v9.)
