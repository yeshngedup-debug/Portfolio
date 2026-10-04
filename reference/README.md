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

## The content source of truth is `public/index.html`, not this directory

**Transcribe site copy from `public/index.html`** — 215 KB of compiled
markup that still contains every heading, paragraph, project entry,
skill name, tag and footer string. It is what Tasks 4, 11, 12, 15, 16
and 17 read, and Task 4's seed-verification test asserts every seeded
string appears in it.

Do **not** mine `_next/static/chunks/` for content strings. Those files
are minified; the same copy appears in readable form in
`public/index.html`. Task 1's seed test depends on the HTML.

**Do not edit anything in this directory or `public/index.html`.**
The rebuild is diffed against the stylesheet (Task 20's fidelity gate)
and transcribed from the HTML. Where the rebuild and the reference
disagree, the reference wins.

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
originals. `public/index.html` stays in `public/` — it does not
conflict with the app router (the E270 public/page check only
covers pages-router pages, and this app has none).

Consequences of the move:

- `server.js` (the legacy static-export fallback, kept until Plan 3)
  has a default root of `public/`, so it no longer serves the
  original site's `/_next` assets. Pass an explicit root, or use it
  for the rebuilt app only.
- `public/index.html` will be copied into any build output and will
  **shadow `/` on any plain static file server** — including
  `server.js <outdir>`. It serves the old unstyled page whose
  `/_next/static/*` assets no longer exist. The Next.js app router is
  unaffected: `src/app/page.tsx` owns the `/` route. Delete
  `public/index.html` in Plan 3, once the seed data it feeds is
  committed and the fidelity gate has passed.
