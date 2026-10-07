# Reference material (read-only)

The original portfolio site's **source code** was lost. What survives
is its static-export **build output**. The complete compiled build
lives here:

- `_next/static/css/main-styles.css` — the compiled stylesheet.
  Every design token, the typography scale, the spacing scale and
  every hand-written rule was recovered from it verbatim.
- `_next/static/chunks/` — the original page chunks. Use these only
  to understand behaviour that CSS cannot explain (component
  structure, event wiring, animation sequencing).
- `_next/static/media/` — the original font binaries (copied to
  `public/fonts/` in Task 1) and the arrow icon.

## The content source of truth is `index.html` in this directory

**Transcribe site copy from `reference/index.html`** — 215 KB of compiled
markup that still contains every heading, paragraph, project entry,
skill name, tag and footer string. It is what Tasks 4, 11, 12, 15, 16
and 17 read, and Task 4's seed-verification test asserts every seeded
string appears in it.

Do **not** mine `_next/static/chunks/` for content strings. Those files
are minified; the same copy appears in readable form in
`reference/index.html`. Task 1's seed test depends on the HTML.

**Do not edit anything in this directory.**
The rebuild is diffed against the stylesheet (Task 20's fidelity gate)
and transcribed from the HTML. Where the rebuild and the reference
disagree, the reference wins.

### Why `index.html` moved out of `public/` (2026-10-07)

It used to live at `public/index.html`. Next.js copies `public/` into
the build output verbatim, and Vercel's static handler serves
`index.html` for `/` **ahead of** the App Router route — so the
deployment served the stale export (whose `/_next/*` assets no longer
exist) instead of the app, and the site rendered blank. `next start`
prioritises the route instead, which is why `npm run test:visual` passed
against `localhost` while the live URL was broken.

Vercel's own README note predicted this part: *"will be copied into any
build output and will shadow `/` on any plain static file server"* — it
was wrong only about the App Router being unaffected. Consumers updated
in the same change: `scripts/build-legacy-css.mjs`,
`scripts/oracle-server.mjs`, `tests/unit/seed-data.test.ts`.
**It cannot go back into `public/`.**

## Dangling references in the live build — do not "repair" these

The original build ships CSS referencing tokens and filters that do
not exist. Reproduce that faithfully; declaring them would make the
rebuild render *differently* from live, which is the one thing this
rebuild must not do.

- `filter: url(#grainy)` on `body:before`/`body:after` — no
  `<filter id="grainy">` exists in the markup or any chunk. The
  reference is invalid, `filter` computes to `none`, and the
  pseudo-elements paint nothing.
- `letter-spacing: var(--tracking-mono)` — `--tracking-mono` is never
  declared. The value is invalid at computed-value time and resolves
  to `normal`.

## Why it is not in `public/`

Moved from `public/_next/` during the Task 1 review fixes.
`next build` hard-errors (E394, `public-next-folder-conflict`) on
any `_next` folder inside `public/`, and Next hardcodes
`publicDir` to `<root>/public` with no config escape hatch
(verified in `next/dist/build/index.js`, the unconditional
`fs.existsSync(join(publicDir, '_next'))` check).

The move was a `git mv`: all 22 files are byte-identical to the
originals. `index.html` later moved here too (see "The content source
of truth" above) — the claim that it could stay in `public/` because
the App Router is unaffected was **wrong on Vercel**, which serves the
static file over the route.

Consequences of the move:

- `server.js` (the legacy static-export fallback, kept until Plan 3)
  has a default root of `public/`, so it no longer serves the
  original site's `/_next` assets. Pass an explicit root, or use it
  for the rebuilt app only.
- `index.html` **must not** return to `public/`: it is copied into
  every build output and **shadows `/` on any static file server** —
  including Vercel and `server.js <outdir>` — serving the old unstyled
  page whose `/_next/static/*` assets no longer exist. On Vercel this
  shipped a blank site while `npm run test:visual` stayed green
  locally, because `next start` prefers the route over the static
  file. It lives in `reference/` now.
