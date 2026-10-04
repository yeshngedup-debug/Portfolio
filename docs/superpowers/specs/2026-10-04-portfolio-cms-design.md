# Portfolio → Web Application with Custom CMS Backend

**Date:** 2026-10-04
**Status:** Design approved in conversation. Awaiting written-spec review.
**Repo:** `Y:\Personal\Serious\Portfolio` → `github.com/yeshngedup-debug/Portfolio`
**Live:** `https://portfolio-vryd.onrender.com`

---

## 1. Problem statement

The repository contains **only the build output** of a Next.js static export. No
source has ever existed in git history — there is no `package.json`, no
`next.config`, no `app/` directory. The sole surviving source file is
`src/components/originkit/ui/risinglines.tsx`.

A CMS needs to render content from data. Here, all content is baked into a
minified React chunk (`_next/static/chunks/app/home-page.js`, 48KB) that
re-renders the DOM on hydration. Both `index.html` and `main-styles.css` carry
explicit warnings:

> "Editing this file: the page chunk re-renders the DOM on hydration, so any
> markup edit here must be mirrored in `_next/static/chunks/app/page-*.js` or it
> will be reverted."

> "CSS-only changes are safe (the DOM is rebuilt by JS on hydration, but styles
> persist). Changes to markup must also be made in index.html AND the page chunk."

There is therefore **no safe seam to inject CMS content into the current
build**. This is not "add a CMS" — it is **rebuild the site as a real
application**, using the existing export as the authoritative design reference.

### Current content inventory (all hardcoded in compiled JS)

| Section | Content |
|---|---|
| Hero | Name `YESHEY NGEDUP`, 3 role lines, bio, CTA, availability badge, hero image |
| Services | 3 cards — index labels `01`/`02`/`03`, title, description, 3 tags each |
| Works | 5 project cards — title, category, year, live/coming-soon status, image |
| Skills | 3 groups (Languages, Databases, Tools & Other) with nested items |
| About | Heading, 4 paragraphs, philosophy quote |
| Contact | Eyebrow, heading, subheading, Formspree form (`mailto:` handoff) |
| Footer | 3 social links, local-time clock, copyright |

---

## 2. Decisions

Every fork was put to the user; these are the settled answers.

| Decision | Choice | Rationale |
|---|---|---|
| Source code | Gone — rebuild from scratch | Confirmed by user; no recovery path exists |
| CMS scope | Marketing content **+ project detail pages** | Makes it an app, not a page |
| CMS approach | **Custom admin, built in-repo** | Full ownership, no vendor |
| Database | **SQLite via libSQL / Turso** + Drizzle ORM | One-person, low-traffic, near-zero ops |
| Admin auth | Email + password, **argon2id**, DB-backed sessions | Real accounts, revocable |
| Media storage | **Cloudflare R2** + sharp, behind a `StorageDriver` interface | Render's ephemeral FS would lose uploads |
| Design fidelity | **Faithful rebuild, clean internals** | 56KB compiled CSS is an intact design description |
| Rendering | **ISR + cache-tag revalidation** | Edge-cached, survives a Turso outage |
| Deployment | **Vercel** | First-class Next.js, preview deploys, ISR bandwidth |
| Contact form | **Move to in-app API + admin inbox** | Drops Formspree dependency; submissions can't be lost |

**Explicitly out of scope (YAGNI):** blog, multi-author roles beyond a single
`role` column, comments, search, i18n, analytics, A/B testing, a public search
index.

**In scope but explicitly thin:** `/work` is a plain index listing every
published project. Facet filtering, search, and tag browsing are out of scope —
the index exists to give `sitemap.xml` more than one target and to make detail
pages reachable without deep-linking from home.

---

## 3. Architecture

```
portfolio/
├─ src/
│  ├─ app/
│  │  ├─ (public)/               home, work, work/[slug]
│  │  ├─ admin/                  login + CRUD screens
│  │  ├─ api/                    auth, media, contact
│  │  ├─ layout.tsx  globals.css  error.tsx  global-error.tsx  not-found.tsx
│  ├─ components/
│  │  ├─ site/                   Hero, Services, WorkGrid, Skills, About, Contact
│  │  ├─ motion/                 SplitText, Reveal, Marquee, PageTransition
│  │  ├─ admin/                  form fields, list tables, uploader, editor
│  │  └─ fx/RisingLines.tsx      ← ported from src/components/originkit/ui/
│  ├─ server/                    ← server-only; never imported by client code
│  │  ├─ db/                     drizzle schema, client, migrations
│  │  ├─ auth/                   session, argon2, guards
│  │  ├─ storage/                StorageDriver: r2 | local
│  │  ├─ content/                typed, tag-annotated query layer
│  │  └─ validation/             zod schemas
│  ├─ middleware.ts
│  └─ lib/                       shared pure helpers
├─ public/fonts/                 Geist + Montreal Mono .woff2 (copied)
├─ drizzle/                      generated migrations
└─ tests/{unit,integration,e2e}
```

**Stack:** Next.js 15 (App Router) · TypeScript `strict` · Tailwind v4 · Drizzle
ORM + `@libsql/client` · `@node-rs/argon2` · GSAP + Framer Motion · sharp · Zod ·
Vitest · Playwright.

### Boundaries

| Boundary | Interface | Swappable by |
|---|---|---|
| Database | `src/server/db` Drizzle schema | nothing — this is the contract |
| Media | `StorageDriver` | `R2Driver` / `LocalDriver` via `STORAGE_DRIVER` |
| Content reads | `content/*.ts` → typed, tag-annotated | cache policy only |
| Auth | `requireUser()` / `getSession()` | session store swap |

Two deliberate consequences:

1. **Local dev never needs cloud credentials.** `DATABASE_URL=file:./dev.db` and
   `STORAGE_DRIVER=local` are first-class. Turso and R2 are touched only at
   deploy time. This removes the largest setup-friction risk.
2. **The admin never imports from `site/`.** Shared form primitives live in
   `components/admin/`, otherwise the admin inherits public-page CSS and breaks.

### Design fidelity

The compiled `main-styles.css` (56KB) is a complete description of the current
design — every colour, spacing step, breakpoint and `@keyframes` is intact. It is
extracted into an explicit Tailwind v4 `@theme` token block, then rendered pages
are diffed against the live site to catch drift.

Brand palette (recovered from the stylesheet banner): `#000000` background,
`#2E2E30` body text. Fonts are copied from `_next/static/media/` into
`public/fonts/` and stay `@font-face`-declared — per an earlier reverted commit,
this is not optional.

---

## 4. Data model

Drizzle ORM on SQLite. 11 tables. Every list table carries `sortOrder` so the
admin owns ordering by drag rather than by editing JSON.

| Table | Purpose | Notable fields |
|---|---|---|
| `users` | admin accounts | `email` unique, `passwordHash` (argon2id), `role` owner\|editor |
| `sessions` | revocable sessions | stores **sha256** of token, `expiresAt`, `userAgent`, `ip` |
| `site_settings` | singleton, `id='main'` | all section copy: hero, section eyebrows/headings, `aboutBlocks` JSON, philosophy quote, contact copy, SEO, `localTimeZone`, footer note |
| `services` | the 3 service cards | `indexLabel` (01/02/03), `title`, `description`, `tags` JSON, `imageId`, `sortOrder`, `visible` |
| `projects` | work grid + detail pages | `slug` unique, `summary`, `body` markdown, `coverImageId`, `galleryImageIds` JSON, `stack` JSON, `links` JSON, `status` live\|coming_soon, `featured`, `sortOrder`, `publishedAt`, per-project SEO |
| `skill_groups` | Languages / Databases / Tools | `title`, `sortOrder` |
| `skills` | nested items | `groupId` FK cascade, `name`, `sortOrder` |
| `social_links` | footer socials | `platform`, `label`, `url`, `iconKey`, `sortOrder`, `visible` |
| `media` | R2 library | `key`, `url`, `mime`, `width`, `height`, `bytes`, `alt`, `blurDataUrl`, `parentId`, `uploadedBy` |
| `contact_messages` | form inbox | `name`, `email`, `message`, `status` new\|read\|archived, `readAt` |
| `rate_limits` | shared throttling | `key`, `count`, `windowStart` |

`rate_limits` is deliberately generic so the login and contact-form limiters
share one implementation rather than duplicating it.

Foreign keys cascade from `skill_groups` → `skills` and `media` → `media`
(variants).

**Two distinct visibility mechanisms on `projects`, deliberately separated:**

- `publishedAt` — controls whether the project appears on the public site at
  all. `null` means draft (visible only in `?preview=1`).
- `status` — purely a display badge on an already-published project. `live`
  shows the year; `coming_soon` shows the "Coming Soon" pill, matching the
  current site's treatment of Project 03–05.

These are independent: a project can be published as `coming_soon`, and a
draft can carry either status.

---

## 5. Admin

### Screens (9, all under `/admin`)

`login` · `dashboard` (counts, recent messages) · `settings` · `services` ·
`projects` · `skills` (groups + nested items) · `socials` · `media` · `messages`

### Auth mechanics

- `@node-rs/argon2` — prebuilt binary, no node-gyp, no Vercel build step
- 32-byte random token; **only its sha256** is stored, so a DB leak yields no
  usable sessions
- Cookie `sid`: `httpOnly`, `sameSite=lax`, `secure` in prod, 30-day expiry,
  sliding renewal past 15 days
- `requireUser()` guard at the top of every mutating server action
- `src/middleware.ts` redirects unauthenticated `/admin/*` → `/admin/login`,
  allowing only the login route and its assets
- First owner seeded from `ADMIN_EMAIL` / `ADMIN_PASSWORD` by `pnpm db:seed`

### Write path

All CRUD goes through **Server Actions** — typed end to end, no REST surface to
maintain. Each action validates with Zod, writes, then calls
`revalidateTag(<collection>)` for the affected collection.

---

## 6. Public site

| Route | Rendering | Source |
|---|---|---|
| `/` | static, tag `settings` | hero, services, projects, skills, about, contact |
| `/work` | static, tag `projects` | full project index |
| `/work/[slug]` | static + `generateStaticParams`, tag `projects` | project detail |
| `/sitemap.xml` · `/robots.txt` | dynamic route handlers | generated from published projects |
| `/admin/*` | dynamic, session-guarded | §5 |

Nav **Works** keeps today's behaviour (scrolls to the home section); each card
links to `/work/[slug]`.

### Caching contract

`src/server/content/*.ts` wraps every read in `unstable_cache` with an explicit
tag:

```ts
export const getPublishedProjects = unstable_cache(
  () => db.select().from(projects).where(isPublished),
  ['published-projects'],
  { tags: ['projects'], revalidate: 3600 },
)
```

Two layers, deliberately: `revalidateTag` gives ~1s updates on every admin save,
and `revalidate: 3600` is a **safety net** so a missed call degrades to
hourly-fresh rather than permanently stale.

Publishing a *new* project also calls `revalidatePath('/work/[slug]', 'page')`,
because a brand-new path has no static params to regenerate.

**Draft preview** — `draftMode()` gives logged-in users a `?preview=1` view that
bypasses cache and renders unpublished projects (~15 lines).

**Data flow is strictly one-way:** pages call `src/server/content/*` → receive
plain typed data → pass to presentational components. No component imports
Drizzle.

---

## 7. Media pipeline

```
drop file → POST /api/media (session-guarded)
  → validate: MIME allowlist, ≤10MB, real dimensions decoded by sharp
  → variants: thumb 400w · card 800w · full 1600w  (webp + avif, q80)
  → 24px blur placeholder → base64 data URL
  → upload to R2: media/{yyyy}/{mm}/{id}/{name}-{variant}.{ext}
  → one media row per variant, parent-linked
  → return the `full` URL
```

```ts
interface StorageDriver {
  put(key: string, body: Buffer, mime: string): Promise<void>
  delete(key: string): Promise<void>
  url(key: string): string
}
```

`R2Driver` (S3 SDK against R2's endpoint) and `LocalDriver` (writes to
`public/uploads`) implement it; `STORAGE_DRIVER` selects one.

**No image is ever hot-linked from an unvalidated URL** — every `img src`
resolves through a `media` row, so dead object storage surfaces a fallback
rather than becoming an open proxy.

The media library reverse-scans referencing columns and displays **"used by N
projects"**, preventing orphaned images that a live project depends on.

---

## 8. Security

- `rate_limits`: login **5 / 15min** by email+IP · contact **3 / hour** per IP ·
  media upload **50 / hour**
- Zod validation at **every** boundary — server actions, route handlers, login,
  contact, upload
- Project bodies render via `react-markdown` + `remark-gfm` with **raw HTML
  disabled**. No `dangerouslySetInnerHTML` anywhere; `javascript:` URLs stripped
- Drizzle parameterizes all queries; no interpolated raw SQL
- **Uploads trust nothing:** MIME allowlist, **magic-byte sniffing** (never the
  declared `Content-Type`), size enforced by a streaming byte counter, then
  sharp re-encodes — stripping EXIF and any embedded payload
- **CSP tightens.** The current `server.js` ships `'unsafe-inline'
  'unsafe-eval'` because a static build requires it. The real app uses a
  nonce-based strict policy: `script-src 'self' 'nonce-…' 'strict-dynamic'`
- `.env.example` committed, `.env*` gitignored, no secret reaches the client
  bundle

### Environment variables

```
DATABASE_URL          libsql://... or file:./dev.db
AUTH_SECRET           session/cookie signing secret
ADMIN_EMAIL           first-owner seed
ADMIN_PASSWORD        first-owner seed
STORAGE_DRIVER        r2 | local
R2_ACCOUNT_ID
R2_ACCESS_KEY_ID
R2_SECRET_ACCESS_KEY
R2_BUCKET
R2_PUBLIC_URL
NEXT_PUBLIC_SITE_URL
```

---

## 9. Error handling

- `error.tsx` per segment + `global-error.tsx` + `not-found.tsx`
- Server actions return a discriminated union:
  `ActionResult<T> = { ok: true; data: T } | { ok: false; fieldErrors: Record<string, string[]>; formError?: string }`,
  rendered inline via `useActionState`
- Raw driver errors never reach the client; they are logged server-side with a
  request id
- **No bare `catch {}`** — enforced by lint. No silent failures
- Every admin screen ships an explicit empty state ("No projects yet")
- Partial media uploads are swept: variant rows with no surviving parent are
  collected

---

## 10. Testing

TDD, 80%+ coverage. `pnpm verify` = typecheck + lint + test + build.

| Layer | Covers |
|---|---|
| Unit | slug generation, Zod schemas, markdown→safe HTML, variant size math, `consumeRateLimit` |
| Integration | auth lifecycle against a temp SQLite file; every server action CRUD round-trip; **asserts `revalidateTag` fires on publish**; media pipeline via `LocalDriver` with R2 mocked |
| E2E (Playwright) | log in → create project with image → publish → see it live · edit → verify update · reorder services · submit contact form → find it in the inbox · log out |

Screenshot-diffing against the live site is a **one-time fidelity gate**, not a
permanent test.

---

## 11. Migration from the static export

The riskiest part, so it gets an explicit sequence.

1. Copy `_next/static/media/*.woff2` → `public/fonts/` (self-hosted, `@font-face` retained)
2. Extract tokens from `main-styles.css` → Tailwind `@theme`
3. Port `risinglines.tsx` → `src/components/fx/RisingLines.tsx`, dropping the
   Framer `RenderTarget` / `isStatic` branches
4. Rebuild sections in dependency order: layout/nav/footer → hero → services →
   work → skills → about → contact
5. Seed data is authored in **Milestone 1** alongside the schema, transcribing
   the content listed in §1. The site therefore never renders blank: the
   content exists in the database before the components that render it are
   built
6. Fidelity gate: screenshot-diff new vs live before cutover
7. `server.js` + `start-site.cmd` deleted last, kept as fallback until then
8. Old Render deployment stays up until Vercel is verified

---

## 12. Milestones

Each is independently shippable.

| # | Milestone | Gate |
|---|---|---|
| 1 | **Foundation** — Next.js 15, TS strict, Tailwind tokens, Drizzle schema, migrations, seed | `pnpm verify` green; seed reproduces current content |
| 2 | **Auth** — argon2, sessions, middleware, login, rate limits | Integration tests on auth lifecycle green |
| 3 | **Public site** — all sections reading seeded data | **Fidelity gate: screenshot-diff vs live** |
| 4 | **Admin CRUD** — settings, services, projects, skills, socials | E2E publish→live green |
| 5 | **Media + messages** — R2 pipeline, media library, contact API, inbox | E2E contact journey green |
| 6 | **Deploy** — Turso, R2, Vercel, dynamic sitemap, cutover | Production verified, Render stood down |

Milestone 3 concentrates the design risk, which is why the fidelity gate sits
exactly there.

---

## 13. Risks

| Risk | Mitigation |
|---|---|
| Visual drift from compiled CSS | Token extraction from `main-styles.css`; screenshot-diff gate at Milestone 3 |
| Fonts lost, site looks wrong | Self-host in `public/fonts/`, `@font-face` retained, verified in the fidelity gate |
| Turso/R2 setup friction | `file:` DB + `STORAGE_DRIVER=local` mean local dev never needs credentials |
| Stale cache after publish | `revalidateTag` **plus** a `revalidate: 3600` safety net |
| Lost work if the rebuild stalls | `server.js` and the Render deployment stay up until Milestone 6 passes |
| Admin form drift | Zod schemas shared between client and server; no duplicated validation |

---

## 14. Out of scope

Blog · multi-author workflows beyond a `role` column · comments · site search ·
i18n · analytics · A/B testing · a `/work` filter UI · a public search index.