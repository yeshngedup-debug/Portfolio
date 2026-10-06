# Yeshey Ngedup — Portfolio CMS

Portfolio site rebuilt as a Next.js 16 App Router application around the
recovered static export. The public page is served by a route handler that
injects database content into the recovered `public/index.html`; the admin
surface is planned but not yet wired.

## Quick start

```bash
npm install
npm run setup        # db:migrate + db:seed (idempotent)
npm run dev          # http://localhost:3000
npm run verify       # typecheck + lint + test + build
```

## Scripts

| Script | Purpose |
|---|---|
| `dev` / `start` | Next.js dev / production server |
| `build` | Production build (Turbopack) |
| `test` / `test:watch` | Vitest unit + integration (178 tests) |
| `typecheck` / `lint` | `tsc --noEmit` / ESLint 9 flat config |
| `verify` | All four gates in order |
| `db:generate` / `db:migrate` / `db:seed` | Drizzle migrations and seed |

## Architecture

- **`src/app/route.ts`** — `GET /`. Reads `public/index.html`, rewrites
  `/_next/` → `/_oldnext/`, then replaces seed strings with DB values using
  segment-aware injection: markup segments get HTML-escaped values, script
  segments (RSC flight payload + JSON-LD) keep raw values with `</`
  neutralised. Explicit `orderBy(sortOrder)` on every query so rows
  correlate with the seed arrays by index.
- **`src/server/db/`** — Drizzle schema (users, sessions, siteSettings,
  services, projects, skillGroups, skills, socialLinks, media,
  contactMessages, rateLimits, testimonials), libSQL/SQLite client with
  `PRAGMA foreign_keys = ON`, idempotent seed transcribed from the live site.
- **`src/server/content/`** — cached readers (`cacheTag` + `cacheLife('hours')`)
  for settings, services, projects, skills, socials.
- **`src/server/auth/`** — Argon2id password hashing (pinned parameters,
  `$argon2id$`-only verification) and SHA-256-hashed session tokens
  (32-byte CSPRNG, 30-day TTL, SQL-enforced expiry). Cookie setting,
  login/logout actions and `/admin` middleware are the next phase.
- **`src/server/rate-limit.ts`** — atomic single-statement fixed-window
  limiter (`ON CONFLICT DO UPDATE`), safe under the libSQL single-connection
  file mode where transactions would fail.
- **`src/instrumentation.ts`** — prunes expired sessions at server boot.
- **`src/app/_page-cms.backup.tsx`** — React-rendered version of the page,
  staged for the phase that retires string replacement (see caveat).
- **`next.config.ts`** — security headers (CSP, HSTS in production,
  X-Frame-Options, Referrer-Policy, Permissions-Policy).

## Caveat: transitional home route

The string-replacement route is a stopgap. Of the 67 seed strings, 47 appear
verbatim in the template; 20 (hero name/bio, section headings, about blocks,
some tags) do not — the compiled export splits them into per-character spans
and `<!-- -->` text nodes, so those replacements silently no-op and the page
keeps the template's baked-in text. Retiring the route in favour of the
React-rendered page (`_page-cms.backup.tsx`) is planned behind a
screenshot-diff fidelity gate against the live site.

## Tests

Vitest covers password hashing, slug generation, schema, seed idempotency,
content visibility, session lifecycle, the rate limiter (including concurrent
bursts), and design-token fidelity (`tests/unit/design-tokens.test.ts` pins
every recovered token name and value). Playwright E2E is planned.

## Stack

Next.js 16 · React 19 · TypeScript 5.9 (strict) · Drizzle + libSQL ·
Tailwind CSS v4 · Argon2id · Vitest 5
