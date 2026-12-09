// PHASE 3 · MODULE 04 · DRILL 01 — Reading the Bearer header
// Run:  npx tsx 04-protected-routes/01-read-bearer-header.ts
// ---------------------------------------------------------------------------
// THE CONCEPT
// After login the client keeps the token and sends it on every request in a header:
//
//     Authorization: Bearer eyJhbGciOi...
//                    └─┬──┘ └────┬────┘
//                   scheme     the token
//
// "Bearer" means "whoever holds this gets in" (like a ticket). Before you can verify a
// token you must pull it out of that header safely. Headers come from the outside world,
// so expect garbage: missing header, wrong scheme, no token, extra spaces.
// Note: the scheme word is case-insensitive by the HTTP spec, so "bearer" is valid too.
// ---------------------------------------------------------------------------

// TODO: getBearerToken(header: string | undefined): string | null
//   Return the token if the header is exactly "<Bearer> <token>", otherwise null.
//   Cases to handle:
//     undefined                  → null   (no header at all)
//     "Bearer abc.def.ghi"       → "abc.def.ghi"
//     "bearer abc.def.ghi"       → "abc.def.ghi"   (scheme is case-insensitive)
//     "Basic dXNlcjpwYXNz"       → null   (different scheme)
//     "Bearer"                   → null   (scheme but no token)
//     "Bearer a b"               → null   (too many parts)
//   HINT: header.trim().split(/\s+/) splits on any amount of whitespace.

// ---- tests (uncomment once built) ----
// const cases: [string | undefined, string | null][] = [
//   [undefined, null],
//   ["Bearer abc.def.ghi", "abc.def.ghi"],
//   ["bearer abc.def.ghi", "abc.def.ghi"],
//   ["Basic dXNlcjpwYXNz", null],
//   ["Bearer", null],
//   ["Bearer a b", null],
// ];
// for (const [input, expected] of cases) {
//   const got = getBearerToken(input);
//   console.log(got === expected ? "✅" : "❌", JSON.stringify(input), "→", got);
// }

// WHAT TO NOTICE: the middleware in drill 02 starts with exactly this step. Every
// "missing / malformed" case becomes a 401 there.
