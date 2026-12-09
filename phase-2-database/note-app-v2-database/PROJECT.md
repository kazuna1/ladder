# Note App v2 — Project (database)

> The ONE doc for this build. **Part A before you code** (the architect's step).
> **Part B while and after you build** (documentation of what you actually built).
> You write both; I review them like code.

## The goal (given)
- **Adds:** notes stored in PostgreSQL through Prisma, so they survive restarts
- **You'll SEE:** restart the server → the notes are still there; an edit button
- **New tools:** PostgreSQL, Prisma
- **Questions Part A must answer:**
  - Raw SQL with `pg`, or Prisma? Why?
  - What does the Note table look like? (columns, types, NOT NULL, defaults, primary key)
  - How do the database URL and password reach the app without being in git?
  - What should the API return when the database is down?
  - Which v1 files change, and which stay exactly the same?

---

## Part A — Design (before coding)

### 1. Problem
<!-- What's wrong or missing in v1 that this version fixes? 1–3 sentences. -->

### 2. Requirements
- Must:
- Must not:
- Numbers that matter (users, speed, limits):

### 3. Options considered
| Option | Pros | Cons |
|---|---|---|
| | | |

### 4. Decision & why

### 5. Trade-offs & risks
- What this choice costs me:
- What could go wrong:

### 6. Build plan
1.

---

## Part B — Implementation (while and after building)

### Folder structure
```
(paste your tree)
```

### How to run
```bash
```

### Environment variables
| Name | Purpose | Example |
|---|---|---|
| | | |

### API
| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| | | | | |

### Data model
<!-- Your Prisma model + anything Prisma generated that surprised you. -->

### Frontend
<!-- What changed on the tiny page (edit button). -->

### What changed from the design (and why)

### What I learned
