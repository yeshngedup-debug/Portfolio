# Architecture

<!-- Generated: 2026-10-10 | Files scanned: 216 | Token estimate: ~324 -->

## Project Type
Single Next.js 16 (App Router) application + Supabase backend.
Rebuilt from a recovered static export (`reference/`, `public/_oldnext`); original source lost.

## System Diagram
```
Browser ── HTTP ──► Next.js App (src/app)
   │                    ├─ (site)/  → public portfolio (static, hardcoded)
   │                    ├─ admin/   → CMS (server actions → Supabase)
   │                    └─ login/   → auth (server actions → Supabase Auth)
   ▼
Supabase (Postgres + Auth + Storage, RLS-enforced)
   │
   ▼
SMTP (nodemailer) ── contact messages
```

## Boundaries
- **Public site** — read-only, content hardcoded from the recovered chunk. Does NOT read the DB at runtime (content readers exist but are unwired).
- **Admin CMS** — server-action CRUD → Supabase; protected by `requireAdmin` guard + RLS; session refreshed by `src/proxy.ts` middleware.
- **Contact** — server action → rate limit → nodemailer SMTP + RLS-guarded insert.
- **Media** — server action → Supabase Storage (admin-only).

## Styling Pipeline (generated, not hand-written)
```
reference/index.html  +  public/_oldnext/static/css/main-styles.css
   └► scripts/build-legacy-css.mjs  (verbatim concat + deliberate overrides)
        └► src/app/globals.css   ← GENERATED — edit the generator, not this
```
Deliberate deviations appended by the generator: intro-curtain fail-safe, hero/closer backdrop images.

## Key Flows
- public visit: `(site)/layout.tsx` metadata → `HomePage` (client) → gsap/framer-motion animations.
- admin edit: form → `useActionState` server action → Supabase write → revalidate/redirect.
- session: `src/proxy.ts` (matcher `/admin/:path*`, `/login`) refreshes cookies pre-render; `getClaims()` validates JWT.

## Verification
- `npm run verify` = typecheck + lint + vitest + build.
- Fidelity gate: `npm run test:visual` (Playwright screenshots vs `tests/visual/baseline`, pixelmatch ≤1%).