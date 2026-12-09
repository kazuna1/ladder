# Note App v3 — Project (auth)

> The ONE doc for this build. **Part A before you code** (the architect's step).
> **Part B while and after you build** (documentation of what you actually built).
> You write both; I review them like code.

## The goal (given)
- **Adds:** users — register, login, protected routes, each user owns their notes
- **You'll SEE:** register + login screens · only your own notes · 5 wrong passwords →
  "too many attempts, try again in 15 minutes"
- **New tools:** bcryptjs, jsonwebtoken
- **Questions Part A must answer:**
  - Sessions or JWT? Why for this app?
  - Where does the frontend keep the token — `localStorage` or an httpOnly cookie? What attack does each risk?
  - How long does a token live? What happens when it expires?
  - Someone asks for another user's note: 403 or 404?
  - Where does the login-lockout data live (memory or database)? What breaks with 2 servers?
  - How does the User model relate to the Note model?

---

## Part A — Design (before coding)

### 1. Problem
<!-- What's wrong or missing in v2 that this version fixes? 1–3 sentences. -->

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
| Method | Path | Auth? | Body | Success | Errors |
|---|---|---|---|---|---|
| | | | | | |

### Data model
<!-- User and Note models, and how they relate. -->

### Frontend
<!-- Register/login screens, where the token is kept, how it's sent. -->

### What changed from the design (and why)

### What I learned
