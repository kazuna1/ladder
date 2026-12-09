# Phase 3 — Auth & Security (v3) 🔐

**What v3 adds:** users. Until now anyone who knew the URL could read or delete any note.
Now people register, log in, and each user only ever touches **their own** notes.

**What you'll SEE when v3 is built:** register + login screens · each user sees only their
own notes · 5 wrong passwords → "too many attempts, try again in 15 minutes".

**New tools:** `bcryptjs` (password hashing) · `jsonwebtoken` (JWT tokens)

---

## 🔒 Gate: Sliding Window

You reach this phase after **note-app-v2** is built. Modules 01–03 are already done; the
gate unlocks `00-foundations`, modules 04–06, and the v3 build.

- **Study:** the sliding-window pattern — keep a "window" over a sequence, move its edges,
  drop what falls out the back.
- **NeetCode:** *Best Time to Buy and Sell Stock* (easy) · *Longest Substring Without
  Repeating Characters* (medium)
- **Where it's used here:** login lockout — "5 failed logins inside the last 15 minutes"
  is literally a time window sliding forward.
- **Test (pass all 4):** explain it · build it from scratch in TS · solve the 2 problems
  blank · connect it to this phase.

---

## The big picture

**Two words, kept separate:**
```
Authentication = WHO are you?        (login)          → fails with 401
Authorization  = WHAT may you do?    (permissions)    → fails with 403
```

**The problem:** HTTP has no memory. Every request is a stranger. So how does the server
know request #2 comes from the user who logged in at request #1?

**The answer we use — a token:** at login the server hands you a signed token, like a
**club wristband**. You show it on every request. The server checks it's genuine and reads
who you are from it. **The server stores nothing about you.** (Sessions are the older way:
the server keeps a list of who's logged in. Tokens fit APIs and scale more simply.)

### Auth happens in 3 moments
```
① REGISTER (once)       password → bcrypt.hash → store the HASH (never the password)
② LOGIN (each session)  find user → bcrypt.compare → match? → jwt.sign → hand back { token }
③ EVERY REQUEST AFTER   Authorization: Bearer <token> → jwt.verify → req.user → that user's data
```

---

## Half 1 — the password (bcrypt)

- **Hashing is a one-way door.** `"qwerty123"` → a 60-char fingerprint. You can't turn it
  back. So a leaked database doesn't leak real passwords.
- **Salt** = a random value mixed in before hashing, so the same password hashes
  differently every time. That kills "rainbow tables" (precomputed hash lookups).
  The salt is stored **inside** the 60-char hash. It doesn't need to be secret — its job is
  uniqueness, not secrecy.
- **Never hash-then-`===`.** Two hashes of the same password differ (salt!), so
  `===` is always false. `bcrypt.compare(plainGuess, storedHash)` reads the salt out of the
  stored hash and re-hashes your guess with it. **Plain password first, hash second.**
- **Cost factor** (`10`) = `2^10` rounds, slow on purpose. One login: invisible.
  An attacker's billions of guesses: brutally expensive.

## Half 2 — the token (JWT)

```
eyJhbGciOi... . eyJ1c2VySWQiOjd9... . dQw4w9WgXcQ...
   HEADER          PAYLOAD (data)        SIGNATURE (the seal)
```
- **The payload is readable by anyone** (it's only Base64). Put a `userId`, never a password.
- **The signature** = a fingerprint of header + payload made with `JWT_SECRET`. Change one
  character and the signature no longer matches → rejected.
- **`JWT_SECRET` is the club's UV lamp:** it lives only on the server (in `.env`), never in
  the token, never sent to the user. The same secret signs (login) and verifies (every request).
- **`verify` vs `decode`:** `decode` just reads; `verify` reads **and proves** it's genuine
  and not expired. For auth, always `verify`.
- **Bearer token** = "whoever holds it gets in." So:
  forging a token → impossible without the secret ✅ ·
  stealing a real one → possible → defended by HTTPS + short expiry + safe storage.

---

## Modules

| Module | What you learn | Status |
|---|---|---|
| `00-foundations/` | the gate in real code: a login-lockout window | 🔒 behind the gate |
| `01-password-hashing/` | hash, compare, cost factor | ✅ done (JS) |
| `02-jwt-tokens/` | sign, verify, decode, expiry, tampering | ✅ done (JS) |
| `03-register-and-login/` | register / login / authenticate as plain functions | ✅ done (JS) |
| `04-protected-routes/` | the Bearer header + `requireAuth` middleware | 🔒 |
| `05-authorization-and-ownership/` | 401 vs 403, "only your own notes" | 🔒 |
| `06-security-hardening/` | secrets from env, generic errors, timing-safe login | 🔒 |

Each drill explains its concept in its header comment, then gives TODOs with hints.
Say **"review"** after a drill and I'll check it.

## Setup (once, in this `learning/` folder, for the TypeScript drills)
```bash
npm init -y && npm pkg set type=module
npm i express jsonwebtoken bcryptjs
npm i -D typescript tsx @types/node @types/express @types/jsonwebtoken
npx tsx 04-protected-routes/01-read-bearer-header.ts      # run any drill like this
```
Copy the `tsconfig.json` from the Configuration section of [ROADMAP.md](../../ROADMAP.md) to
type-check with `npx tsc`. (Modules 01–03 are JavaScript and keep their own setup.)

## Then: build note-app-v3
When the modules are done, write [`../note-app-v3-auth/PROJECT.md`](../note-app-v3-auth/PROJECT.md)
first, then add auth to your note app. Syntax reference: the **Cheatsheet** section below.

## 🏠 Homework

Rebuild from a blank file at home (rules in [ROADMAP.md](../../ROADMAP.md)). Setup once in
`homework/01-password-hashing/`: `npm init -y && npm pkg set type=module && npm i bcryptjs`.

| Module | Status |
|---|---|
| 01 · password hashing | ✅ ready — files below |
| 02 · JWT tokens | office module done → say **"unlock homework 02"** |
| 03 · register & login | office module done → say **"unlock homework 03"** |
| 04–06 | after each office module |

**Homework 01** (`homework/01-password-hashing/`):

| File | Challenge |
|---|---|
| `homework1.js` | Hash a whole list of passwords (`bcrypt.hash` + `await` in a loop) |
| `homework2.js` | Mini register + login with a fake-DB array (`hash` + `compare` together) |
| `homework3.js` | Prove the salt: same password → 3 different hashes → all verify `true` |

---

## 📝 Cheatsheet

The syntax reference. Concepts live in the other docs — this is the "how do I call it".

### Install

```bash
npm install express pg bcryptjs jsonwebtoken
# bcryptjs = pure JS (no build tools). jsonwebtoken = JWT sign/verify.
```

### bcryptjs — password hashing

```js
import bcrypt from "bcryptjs";

// Hash (on REGISTER). saltRounds = cost factor (10–12 typical). Salt is automatic.
const hash = await bcrypt.hash(plainPassword, 10);   // → "$2a$10$....." (60 chars). Store THIS.

// Compare (on LOGIN). Reads the salt out of the stored hash for you.
const ok = await bcrypt.compare(plainPassword, storedHash);  // → true | false
```

- Store the 60-char hash in the DB. Never the plain password.
- `compare` returns a boolean. `true` = correct password.

### jsonwebtoken — signing & verifying tokens

```js
import jwt from "jsonwebtoken";

// SIGN (on successful LOGIN). Payload = non-secret identity. Never put a password in it.
const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

// VERIFY (on every PROTECTED request). Throws if invalid/expired/tampered.
const payload = jwt.verify(token, process.env.JWT_SECRET);  // → { userId: 7, iat, exp }

// DECODE without verifying (rarely used — does NOT check the signature; don't trust it):
const unsafe = jwt.decode(token);
```

Common `expiresIn` values: `"15m"`, `"1h"`, `"7d"`. Errors thrown by `verify`:
`TokenExpiredError`, `JsonWebTokenError` (bad signature/malformed).

### The Authorization header (how the client sends the token)

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjd9.abc123
               └─scheme─┘ └──────────────────── the token ────────────────────┘
```

Read it in Express:
```js
const header = req.headers.authorization;      // "Bearer eyJ..."
const token  = header?.split(" ")[1];           // → "eyJ..."   (grab the part after "Bearer ")
```

### Auth middleware skeleton (the gate)

```js
// The SHAPE only — you write the logic in module 04.
export function requireAuth(req, res, next) {
  // 1. read the Authorization header
  // 2. no header / wrong format → 401
  // 3. jwt.verify(token, secret)  inside try/catch → catch = 401
  // 4. attach the payload:  req.user = payload
  // 5. next()
}

// Use it to protect a route:
app.get("/notes", requireAuth, getNotes);   // middleware runs BEFORE the controller
```

### Status codes for auth

| Code | Meaning | When |
|---|---|---|
| `200` | OK | login success, protected read works |
| `201` | Created | register success |
| `400` | Bad Request | missing email/password in the body |
| `401` | Unauthorized | *WHO?* — no token, bad token, wrong password |
| `403` | Forbidden | *NOT ALLOWED* — valid user, but not *their* resource |
| `409` | Conflict | register with an email that already exists |

**401 vs 403:** 401 = "I don't know you" (authentication). 403 = "I know you, but no"
(authorization).

### users table (Postgres)

```sql
CREATE TABLE users (
  id            INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,      -- UNIQUE stops duplicate accounts
  password_hash TEXT NOT NULL,             -- the bcrypt hash, NOT the password
  created_at    TIMESTAMPTZ DEFAULT now()
);
```

### .env (never commit this)

```
PGPASSWORD=your_db_password
JWT_SECRET=some_long_random_string_change_me
```

Run with: `node --env-file=.env server.js`

### The whole flow in 6 lines

```
register: hash password        → INSERT user            → 201
login:    bcrypt.compare        → jwt.sign({userId})     → { token }
request:  Authorization: Bearer → jwt.verify → req.user  → return that user's data
```
