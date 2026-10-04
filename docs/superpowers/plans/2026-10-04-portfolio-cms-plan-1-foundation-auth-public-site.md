# Portfolio CMS Rebuild — Plan 1: Foundation, Auth & Public Site

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static-export build output with a real Next.js application — database schema, seeded content, working admin login, and every public section rebuilt to match the current design — behind a screenshot-diff fidelity gate.

**Architecture:** Next.js 16 App Router with Cache Components. All content lives in SQLite via Drizzle (one driver, `@libsql/client`, serves both a local `file:` DB and Turso remote). Public pages read through a typed, cache-tagged content layer; admin mutations write then call `revalidateTag`. Custom auth uses argon2id hashes and DB-backed sessions storing only a SHA-256 of the token. Presentational components receive plain data as props and never import Drizzle.

**Tech Stack:** Next.js 16.3.8 · React 19.3.0 · TypeScript 5.9.3 · Tailwind CSS 4.3.3 · Drizzle ORM 0.45.3 + drizzle-kit 0.31.11 · `@libsql/client` 0.18.0 · `@node-rs/argon2` 2.2.1 · Zod 4.6.5 · sharp 0.35.5 · Framer Motion 14.0.0 · GSAP 3.15.0 · Vitest 5.0.3 · Playwright 1.63.0 · npm

**Spec:** `docs/superpowers/specs/2026-10-04-portfolio-cms-design.md` — read it before starting; this plan implements its §3, §4, §5, §6, §9, §10, §11 and Milestones 1–3.

---

## Global Constraints

These apply to every task. Values are pinned exactly — do not substitute "latest".

**Package manager:** `npm`. Neither `pnpm` nor `corepack` is installed on this machine; do not introduce them. Node is v26.7.0.

**Pinned versions** (verified against the registry on 2026-10-04):

```
next@16.3.8            react@19.3.0            react-dom@19.3.0
typescript@5.9.3       tailwindcss@4.3.3       @tailwindcss/postcss@4.3.3
drizzle-orm@0.45.3     drizzle-kit@0.31.11     @libsql/client@0.18.0
@node-rs/argon2@2.2.1  zod@4.6.5               sharp@0.35.5
framer-motion@14.0.0   gsap@3.15.0             vitest@5.0.3
@playwright/test@1.63.0                        eslint@9.39.5
eslint-config-next@16.3.8   tsx@4.23.15
```

Two pins were corrected during Task 1 implementation, after the registry check proved the originals unusable:

**`eslint@9.39.5`, not `10.12.0`.** `eslint-config-next@16.3.8` crashes at runtime on ESLint 10 via two independent failures — `scopeManager.addGlobals is not a function` (its bundled babel parser ships a pre-9 eslint-scope) and `contextOrFilename.getFilename is not a function` (`eslint-plugin-react@7.37.5` uses an API ESLint 10 removed). The pin satisfies `eslint-config-next`'s declared peer range, so the incompatibility is silent at install time and loud at lint time. Revisit when `eslint-config-next` declares `eslint: ">=10"`.

**`tsx@4.23.15` added.** The `db:seed` script is `tsx src/server/db/seed.ts`, so the binary is a hard requirement the original pin table omitted.

`@types/react@19.3.0` and `@types/react-dom@19.3.0` are also required: `react@19.3.0` ships no type declarations, and `tsc --noEmit` cannot type JSX without them.

TypeScript is pinned to **5.9.3, not 7.x**. TS 7 is the native port and is `latest` on npm, but its compatibility with the Next 16 type pipeline, `drizzle-kit` and `eslint-config-next` is unverified. Upgrading TS is a separate task after the whole app builds green.

**Next.js 16 uses Cache Components.** `unstable_cache` is the legacy model and must not be used. The caching primitive is:

```ts
export async function getThing() {
  'use cache'
  cacheTag('things')
  cacheLife('hours')
  return /* ... */
}
```

Enable it with `cacheComponents: true` in `next.config.ts`. `revalidateTag('things')` after a write gives ~1s updates; `cacheLife('hours')` is the deliberate safety net so a missed revalidation degrades to hourly-fresh rather than permanently stale.

**Design tokens are recovered verbatim from `reference/_next/static/css/main-styles.css` and must not be "improved".** The palette is Guardsman Red `#a50113`, Madder `#c10206`, Aesthetic White `#fffbf2`, Pale Powder `#dfe2db`, Aurora Black `#2E2E30`, Rich Black `#000000`. Fonts are self-hosted from `public/fonts/`. An earlier commit reverted a change because the site "looks horrible without custom fonts" — font fidelity is not optional.

**Canonical domain is `https://yesheyngedup.com/`**, not the Render URL. Use it in metadata, sitemap and robots.

**`public/index.html` and `reference/_next/static/css/main-styles.css` are the design reference and the content source of truth.** Do not delete or edit them during Plan 1 — Task 19's fidelity gate and Task 4's seed-verification test both read them. The compiled build output was moved from `public/_next/` to `reference/_next/` during the Task 1 review fixes: `next build` hard-errors (E394, `public-next-folder-conflict`) on any `_next` folder inside `public/`, and Next hardcodes `publicDir` to `<root>/public` with no config escape hatch. The move was a `git mv` — every file is byte-identical to the original. `public/index.html` stays in `public/`; it does not conflict with the app router (the E270 public/page check only covers pages-router pages, and this app has none).

**Server-only code.** Anything under `src/server/**` must begin with `import 'server-only'` or be reachable only from server code. No component under `src/components/**` may import from `src/server/db/**`.

**No bare `catch {}` anywhere.** Every catch must bind an error, log it with a request id, and return or rethrow. Enforce with an ESLint rule (Task 1).

**No `dangerouslySetInnerHTML`** anywhere in the codebase.

---

## Review Focus

Five input classes or failure modes the spec implies that no task's happy-path test exercises. Most likely to bite first. Each line names the test that pins it, and that test is written as part of the task named in its bracket.

1. **Empty or un-seeded database** — a fresh clone with no seed run must not render blank sections or crash. A reasonable person expects `npm run setup` then `npm run dev` to produce the full current site. [Task 4: `tests/integration/seed.test.ts` — asserts row counts per table and asserts every seeded string is present in `public/index.html`]
2. **Draft project leaking to the public site** — a project whose `published_at` is `null` must be absent from `/`, `/work`, `/work/[slug]` and `sitemap.xml`, and present in the admin and in `?preview=1`. [Task 13: `tests/integration/content-visibility.test.ts`]
3. **Slug collision returns a crash** — the current site has two placeholder projects titled `Project 03` and `Project 04`; renaming one onto an existing title hits the unique constraint. A reasonable person expects a field-level error on the slug input, not a 500. [Task 14: `tests/integration/project-slug.test.ts`]
4. **Missing `og-image.webp`** — the current `index.html` declares `og:image` and `twitter:image` as `/assets/images/og-image.webp`, but **that file does not exist** in `public/assets/images/`. Social previews are already broken. The rebuild must not inherit the 404; it must fall back to an image that exists. [Task 18: `tests/integration/metadata.test.ts` — asserts every absolute image URL in the generated metadata resolves to a file that exists on disk]
5. **`prefers-reduced-motion` ignored** — the compiled CSS already hides the hero particle canvas under `@media (prefers-reduced-motion: reduce)`. The `RisingLines` port must keep that, and the GSAP/Framer Motion reveals must not run. [Task 9: `tests/unit/reduced-motion.test.ts`]

---

## File Structure

Locked before task definition. Each file has one responsibility.

```
package.json  tsconfig.json  next.config.ts  postcss.config.mjs
eslint.config.mjs  vitest.config.ts  playwright.config.ts
.env.example  .gitignore

public/fonts/{geist-sans-variable,geist-mono-variable,montreal-variable,montreal-mono-400,montreal-mono-500}.woff2

src/
├─ app/
│  ├─ layout.tsx                    root layout, fonts, metadata base
│  ├─ globals.css                   @theme tokens, @font-face, base, keyframes
│  ├─ (public)/
│  │  ├─ page.tsx                   home — composes all sections
│  │  ├─ work/page.tsx              project index
│  │  └─ work/[slug]/page.tsx       project detail
│  ├─ admin/
│  │  ├─ layout.tsx                 admin chrome (dynamic)
│  │  ├─ page.tsx                   dashboard placeholder
│  │  └─ login/page.tsx             login form
│  ├─ sitemap.ts  robots.ts         generated from published projects
│  ├─ error.tsx  global-error.tsx  not-found.tsx
├─ components/
│  ├─ site/     Section.tsx Services.tsx WorkGrid.tsx Skills.tsx About.tsx Contact.tsx
│  │            Header.tsx Footer.tsx Hero.tsx MobileNav.tsx ProjectCard.tsx
│  ├─ motion/   Reveal.tsx SplitText.tsx Marquee.tsx reduced-motion.ts
│  ├─ fx/       RisingLines.tsx
│  └─ admin/    (Plan 2 — not created in Plan 1)
├─ lib/         action-result.ts  slug.ts
├─ server/
│  ├─ db/       schema.ts  client.ts  ids.ts  seed.ts  migrations/
│  ├─ auth/     password.ts  session.ts  guard.ts
│  ├─ content/  settings.ts  services.ts  projects.ts  skills.ts  socials.ts
│  └─ validation/  login.ts  project.ts  service.ts
├─ middleware.ts
└─ styles/      reference/ (extracted CSS notes — non-authoritative)
```

---

### Task 1: Scaffold, lint rules, and design tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.env.example`, `.gitignore`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- Create: `public/fonts/` (copy 5 `.woff2` from `reference/_next/static/media/`)
- Test: `tests/unit/design-tokens.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: a bootable Next app whose root layout renders `bg-background text-foreground` in the recovered fonts. Exports CSS custom properties `--color-background`, `--color-foreground`, `--color-primary`, `--color-primary-strong`, `--color-secondary-50`, `--color-secondary-400`, `--color-accent-600`; font vars `--font-geist-sans`, `--font-geist-mono`, `--font-montreal`, `--font-montreal-mono`; keyframes `pulse-subtle`, `dot`, `pulse`, `revealFromTop`. Later tasks rely on these token names.

- [ ] **Step 1: Copy the font files**

```powershell
New-Item -ItemType Directory -Force public/fonts | Out-Null
Copy-Item reference/_next/static/media/geist-sans-variable.woff2  public/fonts/
Copy-Item reference/_next/static/media/geist-mono-variable.woff2  public/fonts/
Copy-Item reference/_next/static/media/montreal-variable.woff2     public/fonts/
Copy-Item reference/_next/static/media/montreal-mono-400.woff2    public/fonts/
Copy-Item reference/_next/static/media/montreal-mono-500.woff2    public/fonts/
```

`inter-variable.woff2` is deliberately **not** copied — the live page never uses it.

- [ ] **Step 2: Write the failing token test**

`tests/unit/design-tokens.test.ts` reads `src/app/globals.css` as text and asserts each recovered value is present. Assert the six palette hexes with their exact casing as they appear in the source stylesheet, plus `85.83%`, `131.49%`, `revealFromTop`, and all four `@keyframes` names.

- [ ] **Step 3: Run the test to verify it fails**

Run: `npm test -- tests/unit/design-tokens.test.ts`
Expected: FAIL — `globals.css` does not exist.

- [ ] **Step 4: Create `package.json` and install**

Scripts: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `test` (`vitest run`), `test:watch` (`vitest`), `typecheck` (`tsc --noEmit`), `lint` (`eslint .`), `verify` (`npm run typecheck && npm run lint && npm test && npm run build`), `db:generate` (`drizzle-kit generate`), `db:migrate` (`drizzle-kit migrate`), `db:seed` (`tsx src/server/db/seed.ts`), `setup` (`npm run db:migrate && npm run db:seed`).

`verify` must include `build`. `cacheComponents: true` and the Tailwind v4 PostCSS wiring fail at build time only — `tsc` and ESLint cannot see either, so a scaffold that typechecks, lints and tests clean but does not build would poison all 19 downstream tasks.

Run `npm install` with the exact versions in Global Constraints. Add `tsx` as a dev dependency for running the seed script.

- [ ] **Step 5: Create `tsconfig.json`**

`strict: true`, `noUncheckedIndexedAccess: true`, `target: "ES2022"`, `module: "esnext"`, `moduleResolution: "bundler"`, path alias `@/*` → `./src/*`, `plugins: [{ name: "next" }]`.

**Do not set `jsx` by hand.** Next 16 lists `jsx` in its *required* configuration (`next/dist/lib/typescript/writeConfigurationDefaults.js`, `reason: "next.js uses the React automatic runtime"`) and rewrites it to `"react-jsx"` on every `next build` and `next dev`. Writing `"preserve"` guarantees tree churn on the first build. `allowJs` and the `.next/dev/types` include are Next-managed too — leave both alone.

- [ ] **Step 6: Create `next.config.ts`**

```ts
import type { NextConfig } from 'next'
const nextConfig: NextConfig = { cacheComponents: true }
export default nextConfig
```

- [ ] **Step 7: Create `postcss.config.mjs` and `eslint.config.mjs`**

PostCSS: `{ plugins: { '@tailwindcss/postcss': {} } }`. ESLint: flat config extending `eslint-config-next`, plus two rules enforcing the Global Constraints:

- `no-empty` with `allowEmptyCatch: false` — disallows bare `catch {}`.
- `'react/no-danger': 'error'` — disallows `dangerouslySetInnerHTML`. It resolves because `eslint-config-next` registers the `react` plugin; verify it actually fires rather than assuming.

`reference/` must be in `ignores`: it is 22 files of minified third-party output. Note this narrows the "no bare `catch {}` anywhere" constraint for that directory — the constraint targets code we own.

- [ ] **Step 8: Write `src/app/globals.css`**

Declare the recovered tokens in a Tailwind v4 `@theme` block, then the `@font-face` rules. The exact font faces, verbatim from the compiled stylesheet:

| Family | Source | Weight | Fallback |
|---|---|---|---|
| `GeistSans` | `geist-sans-variable.woff2` | `100 900` | `GeistSans Fallback` = `local("Arial")`, ascent `85.83%`, descent `20.53%`, line-gap `9.33%`, size-adjust `107.19%` |
| `GeistMono` | `geist-mono-variable.woff2` | `100 900` | none |
| `montreal` | `montreal-variable.woff2` | `200 900` | `montreal Fallback` = `local("Arial")`, ascent `72.86%`, descent `18.4%`, line-gap `0%`, size-adjust `131.49%` |
| `montrealMono` | `montreal-mono-400.woff2` + `montreal-mono-500.woff2` | `400` + `500` | `montrealMono Fallback`, same metrics as montreal |

All four use `font-display: swap`. Point every `src` at `/fonts/<filename>`.

Then the base layer, transcribed from the hand-written overrides at the tail of the compiled stylesheet: the focus-visible ring (`outline: 2px solid #dfe2db; outline-offset: 3px; box-shadow: 0 0 0 2px #2E2E30`), the `.skip-link` block, the four `@keyframes`, and the three section background overrides.

- [ ] **Step 9: Create `src/app/layout.tsx` and a placeholder `src/app/page.tsx`**

Root layout sets `<html lang="en">`, applies the `bg-background text-foreground` classes and the font variable class, renders `{children}`. The page is a stub for now.

- [ ] **Step 10: Write `.env.example` and update `.gitignore`**

`.env.example` lists every key from spec §8 with empty values. `.gitignore` must ignore `.env`, `.env.local`, `.env*.local`, `node_modules`, `.next`, `dev.db`, `public/uploads`, `test-results`, `playwright-report`.

- [ ] **Step 11: Run the test to verify it passes**

Run: `npm test -- tests/unit/design-tokens.test.ts` → PASS. Then `npm run typecheck` → clean.

- [ ] **Step 12: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs \
  eslint.config.mjs .env.example .gitignore vitest.config.ts public/fonts src/app tests/unit/design-tokens.test.ts
git commit -m "feat: scaffold Next 16 app with recovered design tokens and fonts"
```

---

### Task 2: Drizzle schema — 11 tables

**Files:**
- Create: `src/server/db/schema.ts`, `src/server/db/ids.ts`, `src/lib/action-result.ts`
- Test: `tests/unit/schema.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: table exports `users`, `sessions`, `siteSettings`, `services`, `projects`, `skillGroups`, `skills`, `socialLinks`, `media`, `contactMessages`, `rateLimits`. Also `createId(prefix: string): string` from `ids.ts`, and from `src/lib/action-result.ts`: `type ActionResult<T>`, `ok<T>(data: T): ActionResult<T>`, `fail(fieldErrors, formError?): ActionResult<never>`. Every `text` id column is `primaryKey()`; every timestamp is `integer(..., { mode: 'timestamp_ms' })`.

- [ ] **Step 1: Write the failing schema test**

`tests/unit/schema.test.ts` imports the schema and asserts, per table, that the expected column keys exist. Assert `projects` has exactly: `id`, `slug`, `title`, `category`, `year`, `status`, `summary`, `body`, `coverImageId`, `galleryImageIds`, `stack`, `links`, `featured`, `sortOrder`, `publishedAt`, `seoTitle`, `seoDescription`, `ogImageId`, `createdAt`, `updatedAt`. Assert `projects.slug` is `unique`, `skills.groupId` references `skillGroups.id` with `onDelete: 'cascade'`, and `media.parentId` self-references `media.id`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- tests/unit/schema.test.ts` → FAIL, module not found.

- [ ] **Step 3: Implement `src/server/db/ids.ts`**

```ts
import { randomUUID } from 'node:crypto'
export function createId(prefix: string): string {
  return `${prefix}_${randomUUID().replace(/-/g, '')}`
}
```

- [ ] **Step 4: Implement `src/lib/action-result.ts`**

The discriminated union exactly as written in spec §9, with the two helper constructors.

- [ ] **Step 5: Implement `src/server/db/schema.ts`**

Use `sqliteTable` from `drizzle-orm/sqlite-core`. Column shapes per spec §4. Two decisions the spec pins explicitly:

- `projects.publishedAt` (`integer` timestamp, nullable) is the **only** visibility control; `projects.status` is `'live' | 'coming_soon'` and is purely a display badge.
- `media.parentId` is nullable and self-referencing: `null` on a parent asset, set on each generated variant.
- JSON columns (`aboutBlocks`, `tags`, `stack`, `links`, `galleryImageIds`) are `text(..., { mode: 'json' })`, typed with `.$type<T>()`.

- [ ] **Step 6: Run it to verify it passes**

Run: `npm test -- tests/unit/schema.test.ts` → PASS.

- [ ] **Step 7: Generate the initial migration**

Run: `npm run db:generate` → writes `src/server/db/migrations/`. Commit the generated SQL.

- [ ] **Step 8: Commit**

```bash
git add src/server/db src/lib/action-result.ts tests/unit/schema.test.ts
git commit -m "feat: add Drizzle schema for all 11 tables"
```

---

### Task 3: Database client

**Files:**
- Create: `src/server/db/client.ts`, `drizzle.config.ts`
- Test: `tests/integration/db-client.test.ts`

**Interfaces:**
- Consumes: the schema from Task 2.
- Produces: `createDb(url: string): LibSQLDatabase<typeof schema>` from `src/server/db/client.ts`, plus a lazily-memoised `db` singleton reading `process.env.DATABASE_URL` (default `file:./dev.db`). Later tasks import `db` for reads and `createDb` for isolated test databases.

- [ ] **Step 1: Write the failing integration test**

`tests/integration/db-client.test.ts` creates a DB at a unique temp path, inserts a row via `createDb(url)`, reads it back, and asserts the foreign-key cascade works: deleting a `skillGroups` row removes its `skills` rows. Clean up the temp file in `afterAll`.

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- tests/integration/db-client.test.ts` → FAIL, module not found.

- [ ] **Step 3: Create `vitest.config.ts`**

Vitest with `environment: 'node'`, `globals: true`, and `setupFiles` pointing at a setup file that sets `DATABASE_URL` to a per-run temp file and `AUTH_SECRET` to a fixed test value.

- [ ] **Step 4: Implement `src/server/db/client.ts`**

One driver covers both environments — `@libsql/client` accepts `file:` and `libsql://` URLs, so local dev and Turso share this code path with no branch:

```ts
import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from './schema'

export function createDb(url: string) {
  return drizzle(createClient({ url }), { schema })
}

let _db: ReturnType<typeof createDb> | undefined
export function getDb() {
  _db ??= createDb(process.env.DATABASE_URL ?? 'file:./dev.db')
  return _db
}
```

Export `db` as a const bound to `getDb()` for call-site readability.

- [ ] **Step 5: Create `drizzle.config.ts`**

`dialect: 'turso'`, `schema: './src/server/db/schema.ts'`, `out: './src/server/db/migrations'`, `dbCredentials: { url: process.env.DATABASE_URL ?? 'file:./dev.db' }`.

- [ ] **Step 6: Run it to verify it passes**

Run: `npm test -- tests/integration/db-client.test.ts` → PASS.

- [ ] **Step 7: Commit**

```bash
git add src/server/db/client.ts drizzle.config.ts vitest.config.ts tests/integration/db-client.test.ts
git commit -m "feat: add libSQL database client and vitest config"
```

---

### Task 4: Seed script with content transcribed from the live build

**Files:**
- Create: `src/server/db/seed.ts`
- Test: `tests/integration/seed.test.ts`

**Interfaces:**
- Consumes: `createDb` (Task 3), schema (Task 2).
- Produces: `seed(db: LibSQLDatabase<typeof schema>): Promise<void>` — idempotent, safe to re-run, clearing content tables before inserting. Consumes nothing from later tasks; later tasks read what it writes.

- [ ] **Step 1: Write the failing seed test**

`tests/integration/seed.test.ts` runs `seed()` against a fresh temp DB, then asserts:

- row counts: `siteSettings` 1, `services` 3, `projects` 5, `skillGroups` 3, `skills` 15, `socialLinks` 3
- **every seeded string is present in `public/index.html`** — this is the transcription guard. Build the expected list from the seeded rows (project titles, service titles, skill names, social platforms, hero name, philosophy quote) and assert each is found in the HTML after HTML-entity decoding (`&amp;` → `&`, `&#x27;` → `'`).
- `projects` contains exactly two with `status: 'live'` (`LHAKGAY`, `RIGPEL`) and three with `status: 'coming_soon'` (`Project 03`, `Project 04`, `Project 05`)
- running `seed()` twice leaves the same row counts

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- tests/integration/seed.test.ts` → FAIL, module not found.

- [ ] **Step 3: Implement `src/server/db/seed.ts`**

Transcribe the content by reading `public/index.html` directly — do not work from memory of it. The verified content is:

**`siteSettings`** (one row, `id: 'main'`): `siteTitle` "Yeshey Ngedup - Backend & Database Developer"; `seoDescription` "Portfolio website of Yeshey Ngedup showcasing projects, skills, and contact information."; `heroName` "YESHEY NGEDUP"; `heroRoleLines` `["Computer Science student", "focused on", "backend architecture, database design, and 2D asset creation & animation."]`; `heroBio` the two sentences beginning "I build reliable backends…" and "I work with businesses and startups…"; `heroCtaLabel` "CONTACT >"; `availabilityLabel` "Available for work"; `availabilityHref` "Feb '26"; `philosophyQuote` "Build the thing, make it work, make it feel good."; `contactHeading` "Let's Make It Happen"; `localTimeZone` from the footer's "Local time" clock — read the actual zone from the page or the built chunk, do not guess.

**`services`** — indexLabel `01`/`02`/`03`, titles "Backend Development", "Database Design", "2D Asset Creation & Animation", with the three tag groups each already contains.

**`projects`** — `LHAKGAY` and `RIGPEL`, category "Web Platform", year 2025, `status: 'live'`; `Project 03`/`04`/`05`, `status: 'coming_soon'`. Cover images reference the existing files in `public/assets/images/` (`homepage.webp`, `heritage.webp`, `logo.webp`) via seeded `media` rows — Plan 2 replaces these with R2 uploads.

**`skillGroups` / `skills`** — Languages: Golang, JavaScript, Python, Node.js, SQL. Databases: PostgreSQL, MySQL, MongoDB, Firebase. Tools & Other: Nest.js, Supabase, Docker, Git, Cisco Packet Tracer.

**`socialLinks`** — Linkedin, Instagram, Github, each with `visible: true`.

**Step 4: Run it to verify it passes**

Run: `npm test -- tests/integration/seed.test.ts` → PASS. If the HTML-presence assertion fails, a string was mistranscribed — fix the seed, not the assertion.

- [ ] **Step 5: Verify the real setup path works**

Run: `npm run setup` then `npm test`. Expected: migrations apply and seed completes against `dev.db` with no error.

- [ ] **Step 6: Commit**

```bash
git add src/server/db/seed.ts tests/integration/seed.test.ts
git commit -m "feat: add idempotent seed transcribing live site content"
```

---

### Task 5: Content layer with cache tags

**Files:**
- Create: `src/server/content/settings.ts`, `services.ts`, `projects.ts`, `skills.ts`, `socials.ts`
- Test: `tests/integration/content-visibility.test.ts`

**Interfaces:**
- Consumes: `db` (Task 3), schema (Task 2), seed (Task 4).
- Produces — every function is `async`, opens with `'use cache'`, and carries the stated tag and `cacheLife('hours')`:

```ts
// src/server/content/settings.ts
export async function getSiteSettings(): Promise<SiteSettings>            // tag 'settings'
// src/server/content/services.ts
export async function getVisibleServices(): Promise<Service[]>           // tag 'services'
// src/server/content/projects.ts
export async function getPublishedProjects(): Promise<Project[]>         // tag 'projects'
export async function getProjectBySlug(slug: string): Promise<Project | null>  // tag 'projects'
export async function getAllProjects(): Promise<Project[]>               // tag 'projects', admin use
export async function getSitemapProjects(): Promise<Project[]>           // tag 'projects', sitemap-only projection
// src/server/content/skills.ts
export async function getSkillGroups(): Promise<SkillGroup[]>            // tag 'skills'
// src/server/content/socials.ts
export async function getVisibleSocialLinks(): Promise<SocialLink[]>     // tag 'socials'
```

`SiteSettings`, `Service`, `Project`, `SkillGroup`, `SocialLink` are Drizzle `$inferSelect` types re-exported from the respective modules.

- [ ] **Step 1: Write the failing visibility test** *(this is Review Focus #2)*

`tests/integration/content-visibility.test.ts`: seed, then set `projects.publishedAt` to `null` on `LHAKGAY`. Assert `getPublishedProjects()` omits it; `getProjectBySlug('lhakgay')` returns `null`; `getAllProjects()` still includes it (admin path). Restore `publishedAt` afterwards.

- [ ] **Step 2: Run it to verify it fails**

Run: `npm test -- tests/integration/content-visibility.test.ts` → FAIL, module not found.

- [ ] **Step 3: Implement the five modules**

Each function filters on its visibility column in the query, never in JS: `publishedAt is not null` for public project reads, `visible = true` for services and socials. Sort by `sortOrder` ascending in SQL.

- [ ] **Step 4: Run it to verify it passes**

Run: `npm test -- tests/integration/content-visibility.test.ts` → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/server/content tests/integration/content-visibility.test.ts
git commit -m "feat: add cache-tagged content layer with draft filtering"
```

---

### Task 6: Password hashing and sessions

**Files:**
- Create: `src/server/auth/password.ts`, `src/server/auth/session.ts`, `src/lib/slug.ts`
- Test: `tests/unit/password.test.ts`, `tests/integration/session.test.ts`

**Interfaces:**
- Consumes: `db` (Task 3), schema (Task 2).
- Produces:

```ts
// src/server/auth/password.ts
export function hashPassword(plain: string): Promise<string>
export function verifyPassword(hash: string, plain: string): Promise<boolean>

// src/server/auth/session.ts
export const SESSION_COOKIE = 'sid'
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000
export type SessionUser = { id: string; email: string; name: string; role: 'owner' | 'editor' }
export function generateSessionToken(): string      // 32 random bytes, base64url
export function hashToken(token: string): string    // sha256 hex
export async function createSession(userId: string, meta: { userAgent?: string; ip?: string }): Promise<string>
export async function getSessionUser(): Promise<SessionUser | null>
export async function destroySession(): Promise<void>
export async function pruneExpiredSessions(): Promise<void>

// src/lib/slug.ts
export function slugify(input: string): string     // lowercase, non-alphanumeric → '-', collapse, trim '-'
```

- [ ] **Step 1: Write the failing password tests**

`tests/unit/password.test.ts`: a hash verifies against its own plaintext, fails against a wrong plaintext, and two hashes of the same plaintext differ (salted). Assert the hash string carries the argon2id marker.

- [ ] **Step 2: Write the failing session tests**

`tests/integration/session.test.ts`: insert a user, `createSession`, assert `sessions.tokenHash` is a 64-char hex string and is **not** equal to the raw token; `getSessionUser()` resolves that user; `destroySession()` then makes it `null`; a row with `expiresAt` in the past resolves to `null`.

- [ ] **Step 3: Write the failing slug tests**

`tests/unit/slug.test.ts`: `slugify('2D Asset Creation & Animation')` → `'2d-asset-creation-animation'`; `slugify('  Hello   World!! ')` → `'hello-world'`; `slugify('LHAKGAY')` → `'lhakgay'`; `slugify('---')` → `''`.

- [ ] **Step 4: Run them to verify they fail**

Run: `npm test -- tests/unit/password.test.ts tests/integration/session.test.ts tests/unit/slug.test.ts` → all FAIL, modules not found.

- [ ] **Step 5: Implement `password.ts`**

`@node-rs/argon2`'s `hash` and `verify`. Use `algorithm: 2` (argon2id). Chosen over `bcrypt`/`argon2` npm because it ships prebuilt binaries — no `node-gyp` step on Vercel.

- [ ] **Step 6: Implement `session.ts`**

`generateSessionToken` uses `randomBytes(32).toString('base64url')`. `hashToken` uses `createHash('sha256').update(token).digest('hex')`. `createSession` inserts a row with `expiresAt = now + SESSION_TTL_MS` and returns the **raw** token for the caller to set as a cookie. `getSessionUser` reads the cookie, hashes it, joins `sessions` → `users`, and returns `null` on any miss or on `expiresAt < now`.

`getSessionUser` touches `cookies()`, so it may only be called from a Server Component, a Server Action, or a Route Handler — never from a client component.

- [ ] **Step 7: Implement `slug.ts`**

```ts
export function slugify(input: string): string {
  return input.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}
```

- [ ] **Step 8: Run them to verify they pass**

Run: `npm test -- tests/unit/password.test.ts tests/integration/session.test.ts tests/unit/slug.test.ts` → all PASS.

- [ ] **Step 9: Commit**

```bash
git add src/server/auth src/lib/slug.ts tests/unit/password.test.ts tests/unit/slug.test.ts tests/integration/session.test.ts
git commit -m "feat: add argon2 password hashing and DB-backed sessions"
```

---

### Task 7: Rate limiting

**Files:**
- Create: `src/server/rate-limit.ts`
- Test: `tests/integration/rate-limit.test.ts`

**Interfaces:**
- Consumes: `db`, schema `rateLimits`.
- Produces:

```ts
export async function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ allowed: boolean; remaining: number; retryAfterMs: number }>
export async function resetRateLimit(key: string): Promise<void>
```

Limits the spec pins: login **5 / 15min** keyed `` `login:${email}:${ip}` ``, contact **3 / hour** keyed `` `contact:${ip}` ``, media upload **50 / hour** keyed `` `media:${userId}` ``.

- [ ] **Step 1: Write the failing test**

Assert: 4 calls with `limit: 5` all return `allowed: true`; the 5th returns `false` with `remaining: 0` and `retryAfterMs > 0`; a call after `resetRateLimit` returns `allowed: true` again. Assert `resetRateLimit` on a successful login clears the login bucket so a legitimate user who mistyped twice is not locked out.

- [ ] **Step 2: Run it to verify it fails** → FAIL, module not found.

- [ ] **Step 3: Implement `consumeRateLimit`**

Upsert on `key`. When `now - windowStart >= windowMs`, reset `count` to 1 and `windowStart` to `now` before evaluating. Compute `retryAfterMs = windowStart + windowMs - now` when blocked. Wrap the write in a transaction so concurrent requests cannot both read `count: 4` and both be admitted.

- [ ] **Step 4: Run it to verify it passes** → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/server/rate-limit.ts tests/integration/rate-limit.test.ts
git commit -m "feat: add shared transactional rate limiter"
```

---

### Task 8: Login and logout actions

**Files:**
- Create: `src/server/validation/login.ts`, `src/app/admin/login/actions.ts`
- Test: `tests/integration/login-actions.test.ts`

**Interfaces:**
- Consumes: `verifyPassword` / `hashPassword` (Task 6), `consumeRateLimit` (Task 7), `ActionResult` (Task 2), `createSession` / `destroySession` (Task 6).
- Produces:

```ts
// src/server/validation/login.ts
export const LoginSchema: z.ZodObject<{ email: z.ZodString; password: z.ZodString }>
// src/app/admin/login/actions.ts
export async function loginAction(prev: ActionResult<void>, formData: FormData): Promise<ActionResult<void>>
export async function logoutAction(): Promise<void>
```

- [ ] **Step 1: Write the failing tests**

- Valid credentials insert a `sessions` row and return `{ ok: true }`.
- Wrong password returns `{ ok: false, fieldErrors: { password: [...] } }` and inserts **no** session.
- Unknown email returns the **same** error shape as a wrong password — no user enumeration.
- The 6th attempt within 15 minutes returns `formError` containing "too many" and does not call `verifyPassword` at all.
- A successful login clears the rate-limit bucket.

- [ ] **Step 2: Run to verify they fail** → FAIL, modules not found.

- [ ] **Step 3: Implement `LoginSchema`**

Zod 4: `z.email()` and `z.string().min(1)`. Trim and lowercase the email before comparison.

- [ ] **Step 4: Implement the actions**

`loginAction` order matters: parse → rate-limit check → lookup → `verifyPassword` → `createSession` → set cookie → reset bucket → `revalidatePath('/admin')`. On any failure return `fail(...)` and never throw raw errors to the client.

Set the cookie `httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: SESSION_TTL_MS / 1000`.

- [ ] **Step 5: Run to verify they pass** → PASS.

- [ ] **Step 6: Commit**

```bash
git add src/server/validation/login.ts src/app/admin/login/actions.ts tests/integration/login-actions.test.ts
git commit -m "feat: add login and logout server actions with throttling"
```

---

### Task 9: Motion primitives and `RisingLines`

**Files:**
- Create: `src/components/motion/reduced-motion.ts`, `Reveal.tsx`, `SplitText.tsx`, `Marquee.tsx`, `src/components/fx/RisingLines.tsx`
- Delete: `src/components/originkit/ui/risinglines.tsx`
- Test: `tests/unit/reduced-motion.test.ts`, `tests/unit/rising-lines.test.ts`

**Interfaces:**
- Consumes: the ported `risinglines.tsx` for its canvas algorithm.
- Produces:

```ts
// src/components/motion/reduced-motion.ts
export function usePrefersReducedMotion(): boolean
// src/components/motion/Reveal.tsx
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }): JSX.Element
// src/components/motion/SplitText.tsx
export function SplitText({ text, className, animate = true }: { text: string; className?: string; animate?: boolean }): JSX.Element
// src/components/motion/Marquee.tsx
export function Marquee({ children, speed = 30, repeat = 4 }: { children: ReactNode; speed?: number; repeat?: number }): JSX.Element
// src/components/fx/RisingLines.tsx (default export)
export type RisingLinesProps = {
  className?: string; particles?: number; color?: string; riseSpeed?: number
  opacity?: number; scale?: number; showHorizon?: boolean
  horizonColor?: string; horizonOpacity?: number
}
```

- [ ] **Step 1: Write the failing reduced-motion tests** *(this is Review Focus #5)*

- `usePrefersReducedMotion()` returns `true` when `matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`, `false` otherwise.
- `<SplitText text="ABC" animate />` under reduced motion emits **no** per-character spans — it renders plain text.
- `<Reveal>` under reduced motion renders children with no transform or opacity wrapper.
- `<RisingLines />` under reduced motion renders no `<canvas>`.

- [ ] **Step 2: Write the failing `RisingLines` tests**

Assert the default props resolve to the values in the source file: `particles: 500`, `color: '#DF44F8'`, `riseSpeed: 25`, `opacity: 100`, `scale: 7`, `showHorizon: true`, `horizonColor: '#C918F8'`, `horizonOpacity: 85`. Assert the ported file contains no reference to `RenderTarget` or `isStatic`.

- [ ] **Step 3: Run to verify they fail** → FAIL.

- [ ] **Step 4: Implement `reduced-motion.ts` and the three motion components**

`usePrefersReducedMotion` is a client hook wrapping `window.matchMedia` in a `useSyncExternalStore`. All three components branch on it and render the plain, unanimated form when reduced motion is on — never a CSS-only `motion-reduce:` override, because the canvas case needs the canvas itself gone.

`SplitText` wraps each character in a span, matching the current markup where the hero name renders as one span per letter.

- [ ] **Step 5: Implement `RisingLines.tsx`**

Port the canvas algorithm from `src/components/originkit/ui/risinglines.tsx` unchanged — the seeded Mulberry32 PRNG (`seed 0xC0FFEE`), the SoA particle buffers, the center-biased x sampling, the position-driven respawn. Remove the Framer-specific `RenderTarget` / `isStatic` branches and the static warm-up loop; the live site always animates. Preserve every default in `COMPONENT_DEFAULTS`.

The container keeps `background: '#000'` and the canvas keeps `position: absolute; inset: 0`.

- [ ] **Step 6: Run to verify they pass** → PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/motion src/components/fx tests/unit/reduced-motion.test.ts tests/unit/rising-lines.test.ts
git rm src/components/originkit/ui/risinglines.tsx
git commit -m "feat: port RisingLines and add reduced-motion-aware motion primitives"
```

---

### Task 10: Header, footer, mobile nav

**Files:**
- Create: `src/components/site/Header.tsx`, `Footer.tsx`, `MobileNav.tsx`
- Test: `tests/e2e/navigation.spec.ts`

**Interfaces:**
- Consumes: `getVisibleSocialLinks` (Task 5), `getSiteSettings` (Task 5), `Marquee` (Task 9).
- Produces: `<Header />`, `<Footer />`, `<MobileNav />` — all server components that fetch their own data. `Footer` renders the local-time clock from `siteSettings.localTimeZone` and must guard against an invalid zone.

- [ ] **Step 1: Write the failing E2E test**

`tests/e2e/navigation.spec.ts`: nav links `Services`, `Works`, `About`, `Contact` each exist and are keyboard-reachable; activating `Services` focuses or scrolls to `#Services`; the skip link is the first tab stop and becomes visible on focus; at 375px width the desktop `header nav` is hidden and `#mobile-nav` toggle is visible, and toggling it exposes `#close-nav`.

- [ ] **Step 2: Run to verify it fails** → FAIL, no header exists.

- [ ] **Step 3: Create `playwright.config.ts`**

`baseURL: 'http://127.0.0.1:3000'`, `webServer: { command: 'npm run dev', url: 'http://127.0.0.1:3000', reuseExistingServer: true }`, projects for `chromium` at desktop 1440×900 and mobile 375×812.

- [ ] **Step 4: Implement the three components**

Reproduce the recovered CSS exactly: `.skip-link` at `left: -999px` moving to `left: 0` on `:focus-visible`, `z-index: 99999`, `padding: 0.75rem 1rem`, `background: #fffbf2`, `color: #2E2E30`, `border-radius: 0 0 0.5rem 0`. Header nav hidden below 768px per the recovered `header nav { display: none !important }` rule.

- [ ] **Step 5: Run to verify it passes** → PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/site playwright.config.ts tests/e2e/navigation.spec.ts
git commit -m "feat: add header, footer and mobile navigation"
```

---

### Task 11: Hero section

**Files:**
- Create: `src/components/site/Hero.tsx`
- Test: `tests/e2e/hero.spec.ts`

**Interfaces:**
- Consumes: `getSiteSettings` (Task 5), `RisingLines` (Task 9), `SplitText` / `Reveal` (Task 9).
- Produces: `<Hero />`. Requires `siteSettings.heroName`, `heroRoleLines`, `heroBio`, `heroCtaLabel`, `availabilityLabel`, `availabilityHref`.

- [ ] **Step 1: Write the failing E2E test**

Assert the hero renders `YESHEY NGEDUP`, the availability badge text, the CTA, and a `<canvas>` from `RisingLines`. Assert `#rising-lines-wrap` has `pointer-events: none` and sits behind the content (`z-index: 0` against content at `z-index: 1`). Assert the CTA points at `#Contact`.

- [ ] **Step 2: Run to verify it fails** → FAIL.

- [ ] **Step 3: Implement `Hero.tsx`**

Match the recovered CSS: the section carries `margin-bottom: -100svh`, `background-image: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.8)), url("/assets/images/homepage.webp")`, `background-size: cover`, `background-position: center`, `background-color: #2E2E30`. `#rising-lines-wrap` is `position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none`. The content wrapper is `position: relative; z-index: 1`.

The hero name uses `SplitText` so it renders one span per character, matching the live markup. Under reduced motion, `#rising-lines-wrap` must be absent entirely.

- [ ] **Step 4: Run to verify it passes** → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/Hero.tsx tests/e2e/hero.spec.ts
git commit -m "feat: rebuild hero section with rising-lines effect"
```

---

### Task 12: Services section with sticky cards

**Files:**
- Create: `src/components/site/Section.tsx`, `Services.tsx`
- Test: `tests/e2e/services.spec.ts`

**Interfaces:**
- Consumes: `getVisibleServices` (Task 5), `Reveal` (Task 9).
- Produces: `<Section id eyebrow heading intro background>{children}</Section>` — the shared section shell carrying the recovered background override; and `<Services />`.

`Section` props: `{ id: string; eyebrow?: string; heading?: string; intro?: string; children: ReactNode }`. It renders the eyebrow and heading with the IDs the live page uses: `services-heading`, `works-heading`, `about-heading`, `contact-heading`.

- [ ] **Step 1: Write the failing E2E test**

Assert `#Services` exists with `#services-heading`; all three seeded services render with their `01`/`02`/`03` index labels and their tag groups; the sticky offsets match the recovered CSS — at 1440px wide, card 2's computed `top` resolves to `calc(20vh + 7em)` and card 3's to `calc(20vh + 17em)`; the `.h-[8em]` hold spacer renders between card 2 and card 3.

- [ ] **Step 2: Run to verify it fails** → FAIL.

- [ ] **Step 3: Implement `Section.tsx`**

Section background per the recovered override: `radial-gradient(1100px 420px at 50% 0%, rgba(0,0,0,0.045), transparent 62%)`, `background-color: #000000`, `border-top: 1px solid rgba(255,255,255,0.06)`. `#Works` and `#About` use `0.055` and `0.04` respectively.

- [ ] **Step 4: Implement `Services.tsx`**

Cards are `position: sticky` with the exact offsets above, plus `@media (min-width: 1024px) { margin-bottom: 7em }` on card 2.

- [ ] **Step 5: Run to verify it passes** → PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/site/Section.tsx src/components/site/Services.tsx tests/e2e/services.spec.ts
git commit -m "feat: rebuild services section with sticky card stack"
```

---

### Task 13: Works grid and `/work` index

**Files:**
- Create: `src/components/site/WorkGrid.tsx`, `ProjectCard.tsx`, `src/app/(public)/work/page.tsx`
- Test: `tests/integration/content-visibility.test.ts` *(extend — Review Focus #2)*, `tests/e2e/work.spec.ts`

**Interfaces:**
- Consumes: `getPublishedProjects` (Task 5), `getVisibleSocialLinks` (Task 5), `Section` (Task 12).
- Produces: `<WorkGrid projects={...} />`, `<ProjectCard project={...} />`, and the `/work` page.

- [ ] **Step 1: Extend the visibility test**

Add sitemap assertions to `tests/integration/content-visibility.test.ts`: with `LHAKGAY` unpublished, `getSitemapProjects()` — the query the sitemap route uses — omits it. This is the sitemap half of Review Focus #2.

- [ ] **Step 2: Write the failing E2E test**

`tests/e2e/work.spec.ts`: the home Works section shows five cards; `LHAKGAY` and `RIGPEL` show their year `2025`; `Project 03`–`05` show a "Coming Soon" pill; each card links to `/work/<slug>`; `/work` lists only the published projects.

- [ ] **Step 3: Run to verify they fail** → FAIL.

- [ ] **Step 4: Implement `ProjectCard.tsx` and `WorkGrid.tsx`**

The `status: 'coming_soon'` badge renders instead of the year — this is the display-badge behaviour Task 2 pinned. Cards link to `/work/${project.slug}`.

- [ ] **Step 5: Implement `/work/page.tsx`**

A plain index of every published project. No filtering, no search — spec §2 puts those out of scope.

- [ ] **Step 6: Run to verify they pass** → PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/site/WorkGrid.tsx src/components/site/ProjectCard.tsx "src/app/(public)/work/page.tsx" tests/e2e/work.spec.ts tests/integration/content-visibility.test.ts
git commit -m "feat: rebuild works grid and add project index page"
```

---

### Task 14: Project detail page

**Files:**
- Create: `src/app/(public)/work/[slug]/page.tsx`, `src/app/not-found.tsx`
- Test: `tests/integration/project-slug.test.ts` *(Review Focus #3)*, `tests/e2e/project-detail.spec.ts`

**Interfaces:**
- Consumes: `getProjectBySlug`, `getAllProjects` (Task 5), `slugify` (Task 6).
- Produces: `export async function generateStaticParams(): Promise<{ slug: string }[]>` returning the published slugs, and the default page component. `getUniqueSlug(base: string, excludeId: string): Promise<string>` in `src/server/content/projects.ts`, which appends `-2`, `-3`, … until unique.

- [ ] **Step 1: Write the failing slug-collision test** *(Review Focus #3)*

`tests/integration/project-slug.test.ts`: insert two projects both titled `Project 03`; assert `getUniqueSlug('project-03', excludeId)` returns `'project-03-2'` for the second. Assert the result never collides with an existing row. Assert the validation layer returns a `fieldErrors.slug` entry rather than throwing when a caller passes a duplicate slug explicitly.

- [ ] **Step 2: Write the failing E2E test**

`tests/e2e/project-detail.spec.ts`: `/work/lhakgay` renders the title, category, year and summary; the body renders as markdown; the back link returns to `/work`; `/work/does-not-exist` returns the not-found page with HTTP 404.

- [ ] **Step 3: Run to verify they fail** → FAIL.

- [ ] **Step 4: Implement `getUniqueSlug` and the page**

`generateStaticParams` returns only published slugs. The page body renders via `react-markdown` with `remark-gfm` and **no** `rehype-raw` — raw HTML in project bodies is not rendered, which is what keeps `dangerouslySetInnerHTML` out of the codebase entirely.

- [ ] **Step 5: Run to verify they pass** → PASS.

- [ ] **Step 6: Commit**

```bash
git add "src/app/(public)/work/[slug]/page.tsx" src/app/not-found.tsx src/server/content/projects.ts tests/integration/project-slug.test.ts tests/e2e/project-detail.spec.ts
git commit -m "feat: add project detail pages with collision-safe slugs"
```

---

### Task 15: Skills section

**Files:**
- Create: `src/components/site/Skills.tsx`
- Test: `tests/e2e/skills.spec.ts`

**Interfaces:**
- Consumes: `getSkillGroups` (Task 5), `Section` (Task 12), `Marquee` (Task 9).
- Produces: `<Skills />`. Renders three groups — Languages, Databases, Tools & Other — each with its items duplicated for the marquee loop.

- [ ] **Step 1: Write the failing E2E test**

Assert all three group titles render; every seeded skill name appears; Languages contains 5 items including `Cisco Packet Tracer`'s group-mates `Node.js` and `SQL`; an empty group renders its title with an explicit empty state rather than collapsing.

- [ ] **Step 2: Run to verify it fails** → FAIL.

- [ ] **Step 3: Implement `Skills.tsx`**

Use `Marquee` for the scrolling rows. Preserve the decorative `BACKEND` / `DATABASE CREATOR` labels that appear above the Skills heading in the live page — read their exact strings from `public/index.html` rather than paraphrasing.

- [ ] **Step 4: Run to verify it passes** → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/Skills.tsx tests/e2e/skills.spec.ts
git commit -m "feat: rebuild skills section with marquee rows"
```

---

### Task 16: About section

**Files:**
- Create: `src/components/site/About.tsx`
- Test: `tests/e2e/about.spec.ts`

**Interfaces:**
- Consumes: `getSiteSettings` (Task 5), `Section` (Task 12).
- Produces: `<About />`. Renders `aboutHeading`, the `aboutBlocks` JSON array as paragraphs, and `philosophyQuote`.

- [ ] **Step 1: Write the failing E2E test**

Assert `#About` and `#about-heading` exist; all four seeded `aboutBlocks` render as `<p>` in order; `philosophyQuote` renders with the text "Build the thing, make it work, make it feel good."; a `settings` row with an empty `aboutBlocks` array renders the heading and an explicit empty state, not a blank section.

- [ ] **Step 2: Run to verify it fails** → FAIL.

- [ ] **Step 3: Implement `About.tsx`**

Read the four paragraph bodies verbatim from `public/index.html`. They contain an em dash and a curly apostrophe — preserve both characters exactly.

- [ ] **Step 4: Run to verify it passes** → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/About.tsx tests/e2e/about.spec.ts
git commit -m "feat: rebuild about section"
```

---

### Task 17: Contact section

**Files:**
- Create: `src/components/site/Contact.tsx`
- Test: `tests/e2e/contact.spec.ts`

**Interfaces:**
- Consumes: `getSiteSettings` (Task 5), `Section` (Task 12).
- Produces: `<Contact />`. Renders the form with the exact element IDs the live page uses — `contact-form`, `contact-name`, `name-error`, `contact-email`, `email-error`, `contact-message`, `message-error`, `form-status` — so any existing anchors and analytics keep working.

The form posts to `POST /api/contact`, which **lands in Plan 3**. In Plan 1 the route handler returns `501 Not Implemented` and the form renders a disabled submit state saying submissions are not yet enabled. Do not leave the Formspree `mailto:` handoff in place — it is replaced in Plan 3 and the half-state must be explicit, not silent.

- [ ] **Step 1: Write the failing E2E test**

Assert the form and all eight IDs exist; client-side validation shows "Please enter a valid email address" for a malformed address in `#email-error`; `#form-status` announces the Plan 1 not-yet-enabled state; the section background matches the recovered `letshappen.webp` gradient.

- [ ] **Step 2: Run to verify they fails** → FAIL.

- [ ] **Step 3: Implement `Contact.tsx` and the `501` stub**

Section background: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.8)), url("/assets/images/letshappen.webp")`, `background-size: cover`, `background-position: center`.

- [ ] **Step 4: Run to verify it passes** → PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/site/Contact.tsx "src/app/api/contact/route.ts" tests/e2e/contact.spec.ts
git commit -m "feat: rebuild contact section with explicit Plan 3 stub"
```

---

### Task 18: Metadata, CSP headers, sitemap, robots, error boundaries

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/error.tsx`, `src/app/global-error.tsx`
- Modify: `src/app/layout.tsx`, `next.config.ts`
- Test: `tests/integration/metadata.test.ts` *(Review Focus #4)*

**Interfaces:**
- Consumes: `getSiteSettings`, `getSitemapProjects` (Task 5).
- Produces: `sitemap()` and `robots()` default exports; the metadata block on the root layout; a `headers()` export in `next.config.ts` carrying the CSP.

- [ ] **Step 1: Write the failing metadata test** *(this is Review Focus #4)*

Assert every absolute image URL the metadata resolves to a file that exists under `public/`. Specifically: the current build declares `og:image` and `twitter:image` as `/assets/images/og-image.webp`, and **that file does not exist**. The test must fail on the old value, forcing a decision: point at an image that exists (the seed already references `homepage.webp`) or ship a new `og-image.webp`. Assert the chosen path resolves.

Also assert the metadata preserves, verbatim:

| Key | Value |
|---|---|
| `title` | `Yeshey Ngedup - Backend & Database Developer` |
| `description` | `Portfolio website of Yeshey Ngedup showcasing projects, skills, and contact information.` |
| `keywords` | `Yeshey Ngedup,Backend Developer,Database Developer,Portfolio,Web Developer,Python,JavaScript,PostgreSQL` |
| `creator` | `Yeshey Ngedup` |
| `themeColor` | `#2E2E30` |
| `googleSiteVerification` | `ObXoMg7NtYgW5eGYPtUY_dcEyy62UW7Mj6yyjWhAzRw` |
| `twitterCreator` | `@yeshey_ngedup` |
| `metadataBase` | `https://yesheyngedup.com/` |

Dropping the Google verification token would silently de-index the site — it is asserted precisely because it is easy to lose.

Assert `sitemap()` lists `https://yesheyngedup.com/` plus one entry per published project, and omits unpublished ones.

- [ ] **Step 2: Run to verify it fails** → FAIL.

- [ ] **Step 3: Implement metadata on the root layout**

Add the `keywords` / `creator` / `googleSiteVerification` values. **Do not** add `keywords` as a Next.js `metadata` field — Next has no first-class slot for it, so render it as a `<meta name="keywords">` in the layout's `<head>`.

- [ ] **Step 4: Add the strict CSP in `next.config.ts`**

Export `headers()` returning the security headers on every route. The CSP is the one place where this rebuild is strictly tighter than the current build, and spec §8 requires it:

```
default-src 'self';
script-src 'self' 'nonce-{nonce}' 'strict-dynamic';
style-src 'self' 'unsafe-inline';
font-src 'self';
img-src 'self' data: blob:;
connect-src 'self';
frame-ancestors 'none';
base-uri 'self';
form-action 'self';
object-src 'none'
```

The current `server.js` ships `'unsafe-inline' 'unsafe-eval'` because a static build needs it — do not carry either forward. `style-src` keeps `'unsafe-inline'` only because Tailwind and Framer Motion both emit inline `style` attributes. Keep the existing `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` and `Permissions-Policy` values from `server.js` so nothing regresses.

- [ ] **Step 5: Implement `sitemap.ts` and `robots.ts`**

`sitemap()` returns `[{ url: 'https://yesheyngedup.com/', changeFrequency: 'monthly', priority: 1 }]` plus one entry per row from `getSitemapProjects()`. `robots.ts` returns `allow: '/'` with `sitemap: 'https://yesheyngedup.com/sitemap.xml'`. The existing `public/robots.txt` and `public/sitemap.xml` must be deleted in this task or they will shadow the generated routes.

- [ ] **Step 6: Implement the error boundaries**

`error.tsx` and `global-error.tsx` render a recoverable UI with a retry button. Neither may display a raw error message — surface a request id only. `global-error.tsx` must render its own `<html>` and `<body>`.

- [ ] **Step 7: Run to verify it passes** → PASS.

- [ ] **Step 8: Commit**

```bash
git add src/app/layout.tsx src/app/sitemap.ts src/app/robots.ts src/app/error.tsx src/app/global-error.tsx next.config.ts tests/integration/metadata.test.ts
git rm public/robots.txt public/sitemap.xml
git commit -m "feat: add metadata, strict CSP, dynamic sitemap and error boundaries"
```

---

### Task 19: Admin shell — middleware guard, login page, dashboard

**Files:**
- Create: `src/middleware.ts`, `src/app/admin/layout.tsx`, `src/app/admin/page.tsx`, `src/app/admin/login/page.tsx`
- Create: `src/components/admin/SubmitButton.tsx`, `src/components/admin/FormField.tsx`
- Test: `tests/e2e/admin-auth.spec.ts`

**Interfaces:**
- Consumes: `getSessionUser` / `destroySession` (Task 6), `loginAction` / `logoutAction` (Task 8).
- Produces: `export default function middleware(request: NextRequest): NextResponse` with `config.matcher = ['/admin/:path*']`; and two admin form primitives that Plan 2 reuses:

```tsx
// src/components/admin/FormField.tsx
export function FormField({ name, label, type = 'text', defaultValue, error, required = false, placeholder }: {
  name: string; label: string; type?: string; defaultValue?: string
  error?: string[]; required?: boolean; placeholder?: string
}): JSX.Element
// src/components/admin/SubmitButton.tsx
export function SubmitButton({ children, pending }: { children: ReactNode; pending: boolean }): JSX.Element
```

These live in `src/components/admin/`, **not** in `src/components/site/`. Per spec §3 the admin must never import public-page components or inherit public-page CSS.

- [ ] **Step 1: Write the failing E2E test**

`tests/e2e/admin-auth.spec.ts`:

- `/admin` with no session redirects to `/admin/login`
- `/admin/login` is reachable without a session
- submitting valid credentials lands on `/admin` and the session cookie is `httpOnly`
- submitting a wrong password shows the field error and stays on `/admin/login`
- with a valid session, a second visit to `/admin` does not redirect
- the logout control returns to `/admin/login` and a subsequent `/admin` visit redirects again
- **the login page does not load the public site stylesheet** — assert no element on `/admin/login` inherits the public section background

- [ ] **Step 2: Run to verify it fails** → FAIL, `/admin/login` returns 404.

- [ ] **Step 3: Implement `src/middleware.ts`**

Matcher `/admin/:path*`. If `pathname === '/admin/login'`, pass through. Otherwise read the `sid` cookie, hash it, look up a live session, and `NextResponse.redirect` to `/admin/login` on a miss. Return `NextResponse.next()` on a hit.

The middleware performs a **cheap existence check only** — it must not call `getSessionUser()`, which reads cookies and would fail inside the Edge runtime where `@node-rs/argon2` cannot load. Full user resolution happens in `src/app/admin/layout.tsx`.

- [ ] **Step 4: Implement the two form primitives**

`FormField` renders `label`, the input, and the error list in an element the page can target. It must associate the label with the input by `htmlFor`/`id` and set `aria-invalid` when an error is present, and `aria-describedby` pointing at the error list. Both components are `'use client'` because `useFormStatus` drives the pending state.

- [ ] **Step 5: Implement the login page**

`src/app/admin/login/page.tsx` is a Server Component that renders a client form calling `loginAction` via `useActionState`. On `{ ok: false }` it renders `fieldErrors` inline and `formError` as an alert. It must set `export const dynamic = 'force-dynamic'` since it reads the session cookie.

It must not import anything from `src/components/site/` and must not render the public `Header` or `Footer`.

- [ ] **Step 6: Implement the admin layout and dashboard**

`src/app/admin/layout.tsx` calls `getSessionUser()`, redirects to `/admin/login` on `null`, and renders a minimal shell: a nav with links to Dashboard, Settings, Services, Projects, Skills, Socials, Media, Messages (targets may 404 until Plan 2 — the nav is built now so Plan 2 only adds screens), plus a logout control calling `logoutAction`.

`src/app/admin/page.tsx` is a placeholder dashboard. Plan 2 replaces it with counts and recent messages; for now render the heading and an explicit "coming in Plan 2" empty state rather than a blank page.

- [ ] **Step 7: Run to verify it passes** → PASS.

- [ ] **Step 8: Run the full suite**

Run: `npm run verify` → typecheck, lint, all unit and integration tests green.

- [ ] **Step 9: Commit**

```bash
git add src/middleware.ts src/app/admin src/components/admin tests/e2e/admin-auth.spec.ts
git commit -m "feat: add admin shell with middleware guard and login page"
```

---

### Task 20: Fidelity gate

**Files:**
- Create: `tests/visual/fidelity.spec.ts`, `playwright.visual.config.ts`, `scripts/compare-fidelity.mjs`
- Test: itself

**Interfaces:**
- Consumes: every section component from Tasks 10–17, and the live site at `https://portfolio-vryd.onrender.com` (or `https://yesheyngedup.com` if it resolves).
- Produces: `npm run verify:visual`, which exits non-zero when any section drifts beyond the threshold.

- [ ] **Step 1: Write the comparison script**

`scripts/compare-fidelity.mjs` uses `pixelmatch` + `pngjs`. For each viewport in `[1440×900, 768×1024, 375×812]`, screenshot `#Services`, `#Works`, `#About`, `#Contact` and the hero from both the local build and the live site, then reports the percentage of differing pixels per region.

Use a per-region threshold of **2%** for structural regions and **10%** for the hero, where the animated canvas guarantees a large unavoidable diff. Treat a missing live reference as a skip, not a failure — the live site may be down.

- [ ] **Step 2: Write the Playwright visual spec**

`tests/visual/fidelity.spec.ts` captures the local screenshots. Add `playwright.visual.config.ts` with `webServer` running `npm run build && npm run start` — the comparison must run against a **production build**, because dev-mode CSS and hydration differ enough to produce false positives.

- [ ] **Step 3: Run it and read the report**

Run: `npm run verify:visual`
Expected: FAIL on first run — the rebuild will not match pixel-for-pixel.

- [ ] **Step 4: Close the drift, section by section**

Work the report highest-drift-first. For each region, diff against `reference/_next/static/css/main-styles.css` and correct the token or rule. **The compiled stylesheet wins every argument** — where the rebuild and the original disagree, the original is correct and the rebuild is wrong.

Two classes of difference are acceptable and should be documented in the script rather than chased: the rising-lines canvas (animated, non-deterministic) and font antialiasing subpixel differences.

- [ ] **Step 5: Re-run until every region is inside its threshold**

Run: `npm run verify:visual` → PASS.

- [ ] **Step 6: Run the full verification suite**

Run: `npm run verify` → typecheck, lint and all tests green. Then `npm run build` → succeeds with no prerender errors.

- [ ] **Step 7: Commit**

```bash
git add tests/visual scripts/compare-fidelity.mjs playwright.visual.config.ts package.json
git commit -m "test: add visual fidelity gate against the live site"
```

---

## Out of Scope for Plan 1

Explicitly deferred, so an implementer does not build it:

- Admin screens beyond `login` — all CRUD is **Plan 2**
- `POST /api/contact` implementation — **Plan 3** (Task 17 ships a `501` stub)
- R2 uploads, `StorageDriver`, image variants, media library — **Plan 3**
- Turso, Vercel deployment, domain cutover, deleting `server.js` and `start-site.cmd` — **Plan 3**