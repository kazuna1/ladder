# 🪜 ROADMAP — The Note App Ladder

> **One project. 18 versions. Built by hand.**
> A tiny note API grows, one backend level at a time, into a real SaaS — my startup warm-up.

This is the **one master document**: the plan, the folder map, the stack, every rule, and the
shared configuration. Each phase has exactly two more docs: `LEARNING.md` and `PROJECT.md`.

---

## 🎯 The mission

Become the person who can **own the whole technical side of a startup** — architecture,
system design, security, infrastructure, deployment — well enough to build, ship, and scale
my own SaaS.

| Milestone | Version | Meaning |
|---|---|---|
| 🌐 First live URL | **v5** | the note app runs on the internet — portfolio project #1 |
| 🏁 Job-ready | **v10** | hireable mid-level backend dev → remote job by **Sep–Oct 2027** |
| 🚀 Real SaaS | **v18** | startup-CTO level: AI, scale, billing, teams |

---

## 📍 You are here

```
🟢 JUNIOR      [v1] ◀ YOU ARE HERE   v2    v3    v4    v5 🌐
🟡 MID          v6    v7    v8    v9    v10 🏁
🔵 SENIOR       v11   v12   v13   v14
🟣 ARCHITECT    v15   v16   v17   v18 🚀
```

- **Learning:** v1–v2 refreshers ready · v3 auth modules 01–03 done ✅, 04–06 behind the v3 gate
- **Building:** nothing built yet in the new ladder
- **➡️ Next step:** 🔒 **Gate 1 — Arrays & Hashing** → write `note-app-v1-backend/PROJECT.md` → build v1

---

## 🗺️ The ladder at a glance

```
                                                        🚀 v18  Productize ········ Stripe, workspaces, plans
                                                     v17  Distributed systems ····· service split, events, outbox
 🟣 ARCHITECT / CTO                               v16  Scale & reliability ········ load balancer, dashboards, k6
                                               v15  AI service ···················· FastAPI, embeddings, RAG
 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
                                            v14  API & monorepo ··················· Swagger, versioning, Turborepo
 🔵 SENIOR                               v13  Advanced security ··················· OAuth, roles, OWASP Top 10
                                      v12  Real-time ································ WebSockets, pub/sub
                                   v11  Files & integrations ························ object storage, webhooks
 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
                             🏁 v10  Background work ································ queues, jobs, email  ← JOB-READY
 🟡 MID-LEVEL                  v9   Performance ····································· Redis, caching, rate limits
                            v8   Architecture ······································· NestJS, DI, layers
                         v7   Concurrency ··········································· transactions, locks, races
                      v6   Advanced data ············································ JOINs, indexes, search
 ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
                🌐 v5   Ship it ····················································· Docker, CI/CD, deploy
 🟢 JUNIOR        v4   Quality ······················································ Zod, Vitest, Supertest
               v3   Auth & security ················································· bcrypt, JWT, middleware
            v2   Database ··························································· Postgres, Prisma
         v1   HTTP & REST API ······················································· Express + TypeScript
```

---

## 📁 Folder structure

Legend: ✅ exists now · 🔒 created when I reach it

```
ladder/
├── ROADMAP.md                              ← this file — the ONE master doc
│
├── dsa/                                    ← my DSA gate work (I create these as I go)
│   ├── 01-arrays-hashing/                  ·· structure.ts + one .ts per NeetCode problem
│   ├── 02-two-pointers/
│   └── …                                   ·· one folder per gate, up to 18
│
├── phase-1-backend/                        ✅ v1 · HTTP & REST API
│   ├── learning/
│   │   ├── LEARNING.md                     ← concepts + module map + cheatsheet
│   │   ├── 00-foundations/                 ← the gate, applied in real backend code
│   │   ├── 01-how-http-works/
│   │   ├── 02-typescript-express-setup/
│   │   ├── 03-routing-and-controllers/
│   │   └── 04-rest-and-status-codes/
│   └── note-app-v1-backend/
│       ├── PROJECT.md                      ← Part A design (before) + Part B implementation (after)
│       ├── backend/                        ← I build it by hand
│       └── frontend/                       ← tiny React + Vite page, AI-assisted
│
├── phase-2-database/                       ✅ v2 · Database
│   ├── learning/      LEARNING.md · 00-foundations · 01-sql-basics · 02-data-modeling · 03-prisma · 04-wiring-the-app
│   └── note-app-v2-database/      PROJECT.md · backend/ · frontend/
│
├── phase-3-auth/                           ✅ v3 · Auth & security
│   ├── learning/      LEARNING.md · 00-foundations · 01–06 modules · homework/
│   └── note-app-v3-auth/          PROJECT.md · backend/ · frontend/
│
│   ··· every phase below follows the exact same shape: learning/ + note-app-vN-*/ ···
│
├── phase-4-quality/                        🔒 v4 · validation, errors, tests
├── phase-5-ship-it/                        🔒 v5 · Docker, CI/CD, deploy               🌐
├── phase-6-advanced-data/                  🔒 v6 · JOINs, indexes, search
├── phase-7-concurrency/                    🔒 v7 · transactions, locks, races
├── phase-8-nestjs/                         🔒 v8 · migrate to NestJS
├── phase-9-performance/                    🔒 v9 · Redis, caching, rate limits
├── phase-10-background-jobs/               🔒 v10 · queues, jobs, email                 🏁
├── phase-11-files/                         🔒 v11 · object storage, webhooks
├── phase-12-realtime/                      🔒 v12 · WebSockets, pub/sub
├── phase-13-security/                      🔒 v13 · OAuth, roles, OWASP
├── phase-14-api-monorepo/                  🔒 v14 · Swagger, Turborepo  (note-app becomes apps/ + packages/)
├── phase-15-ai/                            🔒 v15 · FastAPI AI service
├── phase-16-scale/                         🔒 v16 · load balancing, observability
├── phase-17-distributed/                   🔒 v17 · service split, events
└── phase-18-saas/                          🔒 v18 · Stripe, workspaces                  🚀
```

---

## 🧱 The stack

```
v1 ─────────────── v7 │ v8 ──────────────────────────────────── v18
   Express + TS        │  NestJS  (Express still runs underneath)
                                          v15 ──────────────── v18
                                          + FastAPI (Python) — AI service
```

- 🥇 **Main:** TypeScript + Node — Express (v1–v7) → NestJS (v8–v18). I switch at v8 because by
  then I've built everything by hand (so Nest isn't magic) and the app is big enough to need structure.
- 🥈 **Secondary:** Python + FastAPI, joining at v15 for AI.
- **Data:** PostgreSQL + Prisma · **Frontend:** a tiny React + Vite + TS page per version.
- Every other tool enters only at the version that needs it (see the 18-version table).

---

## 🔁 The ritual — every version, in this order

```
🔒 pass the gate
   └─▶ 📚 learning drills          (LEARNING.md + modules)
        └─▶ 📐 PROJECT.md Part A   (design before coding: problem, options, decision, trade-offs)
             └─▶ 🛠 build the backend by hand
                  └─▶ 🖥 tiny frontend (AI-assisted, reviewed)
                       └─▶ 📝 PROJECT.md Part B   (structure, how to run, API, what I learned)
                            └─▶ 🚀 ship it   (from v5 on: update the live deployment)
```

---

## 📏 Rules

### Code
- **Backend: every line by hand.** Claude is navigator and reviewer — hints only, never my app code.
- **Frontend:** AI-generated, but I review it and can explain it.
- **Drills are TypeScript** (`npx tsx` to run, `npx tsc` to type-check). Phase-3 modules 01–03 stay JavaScript.
- After every drill or endpoint, I say **"review"**.

### Docs
- **One master doc:** `ROADMAP.md`.
- **Per phase, exactly two docs:**
  - `learning/LEARNING.md` — concepts, the gate, module map, setup, cheatsheet
  - `note-app-vN-*/PROJECT.md` — Part A design + Part B implementation docs
- **No other `.md` files.** Each drill explains its concept in its header comment.

### 🔒 DSA gates
- Every version is a locked door, opened by one DSA topic — the same topic that phase uses in its
  `00-foundations` module.
- **Gate test (pass all 4):**
  1. **Explain** it in my own words, with its time complexity
  2. **Build** it from scratch in TypeScript, no peeking
  3. **Solve** two NeetCode problems on it (one easy, one medium) from a blank file
  4. **Connect** it: where it shows up in this phase's backend
- Study the **next** gate while building the current version (truly parallel).
- **Anti-stall:** if a gate takes more than ~3 weeks → split it, or take a conditional pass.
- Pace: ~20–30 min a day, 3–5 problems a week. Work goes in `dsa/NN-topic/`.

### 🏠 Homework (office learns, home rebuilds)
- No dates — gated by understanding, not time.
- Only for modules already finished at the office.
- **Blank file, no peeking** — if I can only do it by copying, I haven't learned it yet.
- 2–3 small *variations* per concept, not copies of the drills.
- **Stuck = gold:** write `// STUCK: …`, move on, review it at the office.
- Unlock a module's homework by saying **"unlock homework NN"**.

### 🔌 "Standard plug" code habits (from v1)
- Config comes from environment variables, never hard-coded.
- Keep the app stateless — data in the database, not in server variables (v1 is the one exception).
- Logs go to the console (stdout). A `GET /health` route exists.
- Secrets live in `.env`, which is gitignored. Never commit them.

---

## 🚀 The 18 versions

| v | Phase | Backend concepts | New tools | 🔒 Gate | What I'll SEE |
|---|---|---|---|---|---|
| **🟢 JUNIOR** |||||
| 1 | HTTP & REST API | HTTP, REST, routing, status codes | Node, TS, Express, tsx | Arrays & Hashing | notes list, add, delete (gone on restart) |
| 2 | Database | SQL, data modeling, migrations | Postgres, Prisma | Two Pointers | notes survive restarts, edit |
| 3 | Auth & security | hashing, JWT, middleware, ownership | bcryptjs, jsonwebtoken | Sliding Window | register/login, own notes only, lockout |
| 4 | Quality | validation, error handling, tests | Zod, Vitest, Supertest | Stack | form errors, green test report |
| 5 | Ship it 🌐 | Git flow, containers, CI/CD, deploy | Docker, GitHub Actions, Railway/VPS, Sentry | Linked List | **live at a real URL** |
| **🟡 MID-LEVEL** |||||
| 6 | Advanced data | JOINs, indexes, pagination, full-text search | `EXPLAIN`, Postgres FTS | Binary Search + Trees | tags, folders, search |
| 7 | Concurrency | event loop, races, transactions, locks, idempotency | Prisma transactions | Graphs | "changed in another tab" warning |
| 8 | Architecture | NestJS, dependency injection, layers, patterns | **NestJS** | Tries | same app + trash & restore |
| 9 | Performance | caching, rate limiting, profiling | Redis | 1-D DP | "cached ⚡" badge, rate-limit message |
| 10 | Background work 🏁 | queues, jobs, scheduling, retries, email | BullMQ, email service | Heap | reminders, export job |
| **🔵 SENIOR** |||||
| 11 | Files & integrations | streams, object storage, webhooks | R2 / S3 | Intervals | attachments, Discord notifications |
| 12 | Real-time | WebSockets, pub/sub | Nest gateways, Redis pub/sub | 2-D DP | live sync across devices |
| 13 | Advanced security | refresh tokens, OAuth, roles, OWASP Top 10 | Google OAuth, Helmet | Backtracking | Google login, sharing roles |
| 14 | API & monorepo | API docs, versioning, monorepo | Swagger, pnpm, Turborepo | review + mock interview | `/docs` page |
| **🟣 ARCHITECT / CTO** |||||
| 15 | AI service | embeddings, semantic search, RAG | **Python, FastAPI**, pgvector | Math & Geometry | summarize, AI search, chat |
| 16 | Scale & reliability | horizontal scaling, load balancing, observability | load balancer, k6, dashboards | Greedy | live dashboard, 10× load test |
| 17 | Distributed systems | service split, message broker, outbox, sagas | RabbitMQ / Redis Streams | Advanced Graphs | status page, survives AI outage |
| 18 | Productize 🚀 | multi-tenancy, billing, feature flags | Stripe | Bit Manipulation | pricing page, workspaces, upgrade |

---

## 🔒 DSA gate tracker

| # | Topic | Unlocks | Used in the phase for | NeetCode practice | Status |
|---|---|---|---|---|---|
| 1 | Arrays & Hashing | v1 build | a `Map` note store (O(1) lookup) | Contains Duplicate · Two Sum · Group Anagrams | ⬜ ← next |
| 2 | Two Pointers | v2 build | merging sorted results (merge join) | Valid Palindrome · Two Sum II · 3Sum | ⬜ |
| 3 | Sliding Window | v3 | login-lockout window | Best Time to Buy and Sell Stock · Longest Substring Without Repeating Characters | ⬜ |
| 4 | Stack | v4 | validating nested input | Valid Parentheses · Min Stack · Daily Temperatures | ⬜ |
| 5 | Linked List | v5 | Git history as a chain of commits | Reverse Linked List · Merge Two Sorted Lists · Linked List Cycle | ⬜ |
| 6 | Binary Search + Trees | v6 | how a B-tree index finds a row | Binary Search · Invert Binary Tree · Validate Binary Search Tree | ⬜ |
| 7 | Graphs | v7 | deadlock = a cycle in a wait-for graph | Number of Islands · Course Schedule | ⬜ |
| 8 | Tries | v8 | URL routers as prefix trees | Implement Trie · Design Add and Search Words | ⬜ |
| 9 | 1-D Dynamic Programming | v9 | memoization = caching; LRU cache | Climbing Stairs · House Robber · Coin Change | ⬜ |
| 10 | Heap / Priority Queue | v10 | scheduler picks the earliest-due job | Kth Largest Element in a Stream · K Closest Points to Origin | ⬜ |
| 11 | Intervals | v11 | byte ranges for file streaming | Merge Intervals · Insert Interval | ⬜ |
| 12 | 2-D Dynamic Programming | v12 | text diff for live sync | Unique Paths · Longest Common Subsequence | ⬜ |
| 13 | Backtracking | v13 | why a bad regex can freeze a server (ReDoS) | Subsets · Combination Sum | ⬜ |
| 14 | Review + mock interview | v14 | topological sort for build order | Course Schedule II + a mixed set | ⬜ |
| 15 | Math & Geometry | v15 | cosine similarity for AI search | Rotate Image · Pow(x, n) | ⬜ |
| 16 | Greedy | v16 | load balancer picking a server | Maximum Subarray · Jump Game | ⬜ |
| 17 | Advanced Graphs | v17 | service graphs, union-find | Network Delay Time · Min Cost to Connect All Points | ⬜ |
| 18 | Bit Manipulation | v18 | permissions as bitmasks | Single Number · Counting Bits | ⬜ |

By gate 10 (job-ready) this covers the core topics most interviews draw from.

---

## ⚙️ Configuration

### Runtime
- **Node 20+** (needed for `--env-file`). Apps listen on port **3001**; drills use 3010–3025.

### Shared `tsconfig.json` — for every TypeScript drill folder and app
Write it by hand; don't use `tsc --init` (its newer defaults are stricter than this ladder expects).
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"],
    "noEmit": true
  }
}
```

### Setup pattern for a `learning/` folder
```bash
npm init -y && npm pkg set type=module
npm i <runtime packages for the phase>
npm i -D typescript tsx @types/node <@types for the phase>
# + the tsconfig.json above
npx tsx <module>/<drill>.ts      # run a drill
npx tsc                          # type-check
```
Each phase's `LEARNING.md` lists its exact packages.

### App scripts pattern (`package.json`)
```json
"scripts": {
  "dev": "tsx watch --env-file=.env src/server.ts",
  "typecheck": "tsc"
}
```

### Secrets
- `.env` holds `DATABASE_URL`, `JWT_SECRET`, … — **gitignored**, never committed.
- `.gitignore` (repo root) already ignores `node_modules/` and `.env*` (except `.env.example`).

---

## 📅 Timeline

```
Oct–Dec 2026   Gates 1–3 · build v1, v2, v3
Jan–Feb 2027   v4, v5  → 🌐 first live URL
Mar–Jul 2027   v6 → v10  → 🏁 job-ready        (start applying from ~May)
Aug–Oct 2027   interviews → 💼 remote job (goal: $3000+/month)
after          v11 → v18 while working  → 🚀 startup-CTO level
```
