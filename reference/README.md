# Reference material (read-only)

The original portfolio site was lost except for its static-export
build output. The complete compiled build lives here:

- `_next/static/css/main-styles.css` — the compiled stylesheet.
  Every design token, the typography scale, the spacing scale and
  every hand-written rule was recovered from it verbatim.
- `_next/static/chunks/` — the original page chunks (the content
  transcription source for Tasks 4, 11 and 12).
- `_next/static/media/` — the original font binaries (copied to
  `public/fonts/` in Task 1) and the arrow icon.

**Do not edit anything in this directory.** It is the source of
truth the rebuild is diffed against (Task 20's fidelity gate) and
that the content tasks transcribe from. Where the rebuild and this
reference disagree, the reference wins.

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

Consequence for `server.js` (the legacy static-export fallback,
kept until Plan 3): its default root is `public/`, so it no
longer serves the original site's `/_next` assets. Pass an
explicit root or use it for the rebuilt app only.
