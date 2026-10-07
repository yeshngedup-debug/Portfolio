# Plan 2: /admin CMS (Milestones 4 + 5) — working plan under CEO review

**Date:** 2026-10-07
**Branch:** main | **Review mode:** SCOPE REDUCTION (D1, answered A)
**Design source of truth:** `docs/superpowers/specs/2026-10-04-portfolio-cms-design.md`
**Status:** UNDER REVIEW — sections and dispositions appended as the review progresses.

---

## Plan under review (as originally proposed in chat)

Full Milestone 4 + Milestone 5, YN Lion brand styling like `/login`, unit +
integration tests only (no live-DB writes), Supabase Storage replaces the
spec's R2, server actions for all writes, TDD per phase.

### Phase 0 — Guard & shell
1. `src/server/admin/guard.ts` — `requireAdmin()`: bounded `getUser()` (5s, same pattern as login) + `admins` allowlist check; `redirect('/login?next=…')` on failure.
2. `src/app/admin/layout.tsx` — runs the guard once for the whole tree; brand sidebar nav (Dashboard, Settings, Services, Projects, Skills, Socials, Media, Messages) + sign-out; `noindex`.
3. `proxy.ts` — add UX-level redirect of unauthenticated `/admin/*` → `/login` (RLS stays the real gate).
4. Flip `DEFAULT_NEXT` in `src/app/login/validation.ts` to `'/admin'`.

### Phase 1 — Write layer
5. Zod schemas per collection (`src/app/admin/*/validation.ts`), shared client/server.
6. Admin writers (`src/server/content/*`): CRUD via `createServerSupabase()`, each ending in `revalidateTag(<collection>)` + `revalidatePath` for public routes. RLS already permits every write.

### Phase 2 — Dashboard
7. `/admin`: collection counts, recent messages, quick actions, empty states.

### Phase 3 — CRUD screens (M4), in dependency order
8. Settings (singleton) → Services → Socials → Skills (groups + nested) →
   Projects (last: slug generation/unique check, draft↔publish toggle,
   `status` badge, line-based stack/links editors, delete-with-confirm).
   - Reordering via accessible up/down buttons (drag deferred).
   - Publish of a new slug → `revalidatePath` for the regenerated page.

### Phase 4 — Media pipeline (M5)
9. Migration: `media` storage bucket — public read, `is_admin()`-gated insert/delete; plus a `rate_limits` table if needed.
10. Upload action (session-guarded): MIME allowlist + magic-byte sniff → sharp variants (thumb/card/full, webp+avif) → 24px blur placeholder → storage upload → `media` row.
11. Media library screen: grid, upload, alt editing, delete blocked while referenced ("used by N").

### Phase 5 — Contact inbox + form cutover (M5)
12. `/admin/messages`: list, read/archive/delete, status filter, empty state.
13. Contact form switches from `mailto:` to a security-definer RPC
    (`submit_contact_form`) that validates + rate-limits per IP in one round
    trip; honeypot kept; DOM unchanged so the fidelity baseline for the
    contact section stays green.

### Phase 6 — Verification
14. Unit: schemas, slug, variant math, guard, RPC logic. Integration: CRUD
    round-trips against a fake client with `revalidateTag` assertions +
    PGlite harness for new storage/RLS/RPC policies.
15. `npm run verify` green + fidelity gate + live smoke on the dev server.

### Notes / risks recorded at proposal time
- `database.types.ts` needs regenerating after migrations land.
- `/work` + `/work/[slug]` routes do not exist — publish→live means the home
  works grid; those routes stay a separate future phase.
- Reorder = buttons, not drag (pending user objection; none raised).

### Prior scope answers (pre-skill, recorded as history — not re-asked)
- Scope: "Full Milestone 4" (dashboard + settings + services + projects + skills + socials CRUD).
- Media + inbox: "Include both (full M5)".
- Admin style: "YN Lion brand, like /login".
- Testing: "Unit + integration, no live writes".
- These stand; SCOPE REDUCTION defers delivery order, it does not reject them.

---

## Amended plan body — retained scope (supersedes the original phases above)

Built from approved answers D1–D12. The original phase list is retained above
as history; build the following.

### Phase 0 — Guard & shell (amended)
1. `src/server/admin/guard.ts` — `requireAdmin()` returning **three outcomes** (D10):
   `'anon' | 'forbidden' | admin`. Bounded `getUser()` (5s, login pattern);
   timeout ⇒ throw to the error boundary (never masquerade as anon — would
   recreate the D10 loop); non-admin session ⇒ `forbidden`.
2. `src/app/admin/layout.tsx` — runs the guard once; redirects `'anon'` to
   `/login?next=…` (sanitized via existing `sanitizeNext`); renders the
   brand-styled **Not-authorized panel** (home link + sign-out) for `'forbidden'`
   (D10); nav limited to **Settings, Projects** + sign-out (D2–D7 shrunk the
   original 8-item list); `noindex`.
3. `src/app/admin/page.tsx` — redirect to `/admin/settings` (D2 landing answer).
4. `src/proxy.ts` — UX redirect of unauthenticated `/admin/*` → `/login` (RLS
   stays the real gate) **and** wrap `getClaims()` in a ~5s `Promise.race`
   timeout; on timeout or rejection, proceed unrefreshed and `console.warn` (D9).
5. Flip `DEFAULT_NEXT` in `src/app/login/validation.ts` to `'/admin'`.

### Phase 1 — Write layer (amended: settings + projects only)
6. Zod schemas `src/app/admin/{settings,projects}/validation.ts`, shared
   client/server, **with per-field `.max()` bounds** (D11: slug ≤80, title ≤200,
   description ≤600, body ≤10k, short labels ≤40) and inline messages.
7. Writers in `src/server/content/{settings,projects}.ts` via
   `createServerSupabase()`; each write ends in `revalidateTag('settings'|'projects')`
   + `revalidatePath` for public routes; RLS already permits these writes.
8. Slug generation: NFKD transliteration; empty result ⇒ server-side fallback
   `project-<short-id>` (Section 4 edge case); unique pre-check, 23505 race
   falls back to the generic action error.
9. `unwrap()` in `src/server/content/query.ts` logs context + Postgres code
   before throwing (spec §9 logging half; approved with D8).

### Phase 2 — Screens (amended: Settings + Projects only)
10. Settings singleton form (brand CSS modules like `/login`, field errors,
    pending disable, inline success).
11. Projects: list (uncached `getAllProjects()`), create/edit with slug
    generation, publish toggle (`published_at`), `status` badge
    (live ⇄ coming_soon), line-based stack/links editors, delete-with-confirm,
    **accessible up/down reorder buttons** for `sort_order` (deterministic
    `ORDER BY sort_order, id` tiebreak).
12. Error surfaces (D8): `src/app/admin/error.tsx` (brand, retry, digest only —
    never raw PG messages), `src/app/global-error.tsx`, `src/app/not-found.tsx`.
13. `src/app/admin/loading.tsx` (D12): centered brand spinner, login tokens.

### Phase 3 — Verification (amended)
14. Unit: schemas incl. `.max()` bounds, slug gen (incl. unicode/empty fallback),
    guard decision table (anon/forbidden/admin/timeout), proxy timeout with a
    never-resolving fake (no real sleeps), `DEFAULT_NEXT === '/admin'`, reorder
    sort_order math.
15. Integration: settings + projects CRUD round-trips on the fake client with
    `revalidateTag('settings'|'projects')` assertions; existing PGlite RLS suite
    (already covers these tables — no new policies this phase).
16. `npm run verify` green + fidelity gate (public DOM untouched) + live smoke.
    E2E stays out (pre-skill answer: unit + integration only).

### Explicitly not built this phase
D2 dashboard, D3 services, D4 socials, D5 skills, D6 media, D7 inbox+cutover —
all deferred to `TODOS.md`; `/work` routes remain the separate future phase
(original plan note). Zero migrations, zero new dependencies, zero new secrets.

---

## Decision ledger

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| D1 — user (review mode) | 0E first rule: ~50 planned changed files > 15 → recommend SCOPE REDUCTION | Four-mode menu | A) SCOPE REDUCTION | **approved** | Answer "A) SCOPE REDUCTION (recommended)" in this session; scope proposals D2–D7 each require individual defer/keep answers |
| D2 — user (dashboard) | Plan Phase 2; counts/recent-messages dashboard screen | In scope (full M4 plan) | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — dashboard screen deferred to TODOS.md; /admin nav lands on Settings/Projects; no dashboard route in this phase |
| D3 — user (services CRUD) | Plan Phase 3; services list/form/visibility/reorder | In scope (full M4 plan) | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — services screen deferred; table/RLS/reader unchanged; later phase reuses the Settings/Projects screen pattern |
| D4 — user (socials CRUD) | Plan Phase 3; socials list/form/visibility/reorder | In scope (full M4 plan) | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — socials screen deferred; table/RLS/reader unchanged; later phase reuses the retained screen pattern |
| D5 — user (skills CRUD) | Plan Phase 3; groups + nested items | In scope (full M4 plan) | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — skills screen (nested groups/items) deferred; data layer unchanged; gets its own reviewed slice |
| D6 — user (media pipeline) | Plan Phase 4; storage migration + upload + library screen | In scope (full M5 plan, user chose "Include both") | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — storage bucket migration, upload pipeline and library screen all deferred; no new infra surface this phase; seeded media rows keep rendering |
| D7 — user (inbox + contact cutover) | Plan Phase 5; messages screen + RPC form cutover. Coupled: cutover without an inbox buries messages; inbox without cutover stays empty — decided as one unit | In scope (full M5 plan, user chose "Include both") | Defer to TODOS.md | **deferred** | Answer "A) Defer this item to TODOS.md (recommended)" — messages screen, RPC migration and form cutover deferred as one coupled unit; mailto form keeps working; no new public attack surface this phase |
| D8 — user (spec §9 error surfaces) | Design spec §9: "error.tsx per segment + global-error.tsx + not-found.tsx"; glob confirms zero exist; `unwrap()` in content readers throws on Supabase failure | Plan omits all error surfaces (bare Next defaults) | Add admin error.tsx + app global-error.tsx + not-found.tsx | **approved** | Answer "A) Add all three (recommended)" — adds `src/app/admin/error.tsx` (brand-styled, retry), `src/app/global-error.tsx`, `src/app/not-found.tsx`; closes spec §9 invariant this phase |
| D9 — user (proxy getClaims bound) | Section 1 F2: `src/proxy.ts:38` `await supabase.auth.getClaims()` has no timeout; retained scope routes every /admin request through it | Unbounded (pre-existing; previously low-risk) | Wrap in ~5s timeout, proceed unrefreshed on expiry (guard then redirects) | **approved** | Answer "A) Bound it with ~5s timeout (recommended)" — `Promise.race` timeout in the same change site as the redirect edit; unit test with never-resolving fake client; timeout logged, guard rescues |
| D10 — user (non-admin authed handling) | Section 1 F3: signed-in user absent from `admins` is redirected to /login, which renders the "Signed in" panel → continue → loop | Plan: requireAdmin redirects to /login for any failure | Distinguish: anon → /login; authed non-admin → 403 "not authorized" state in admin segment | **approved** | Answer "A) Add in-segment 403 panel (recommended)" — `requireAdmin` returns 'anon' \| 'forbidden' \| admin; forbidden renders brand-styled Not-authorized panel (home link + sign-out); unit-tested decision table |
| D11 — user (field length bounds) | Section 3 F4: plan specifies "Zod schemas per collection" with no `.max()`; spec §4 validation matrix also silent; login schema has only `.min(1)`; new authenticated write surface accepts unbounded TEXT within Next's ~1MB server-action body cap | Schemas validate type/emptiness but not length | Add per-field `.max()` bounds (slug ≤80, title ≤200, description ≤600, body ≤10k, short labels ≤40) with inline messages | **approved** | Answer "A) Add per-field .max() bounds (recommended)" — slug ≤80, title ≤200, description ≤600, body ≤10k, labels ≤40 in the two retained schemas + inline messages + schema unit tests |
| D12 — user (admin loading state) | Section 11 (Design & UX) F5 — numbered "Section 5" mid-run before section renumber: no `loading.tsx` exists anywhere; spec silent; retained scope adds guard (bounded 5s getUser) + Supabase read to every /admin nav with zero intermediate feedback | Plan has no loading.tsx; forms cover pending only | Add `src/app/admin/loading.tsx` (brand spinner/skeleton) for segment-level navigation | **approved** | Answer "A) Add segment loading.tsx (recommended)" — brand spinner with login tokens at `src/app/admin/loading.tsx`; covers every /admin nav; forms keep their own pending states |

**Approval readiness: PASS** — checked rows: D1 (A — SCOPE REDUCTION mode); D2 (deferred), D3 (deferred), D4 (deferred), D5 (deferred), D6 (deferred), D7 (deferred) — all settled, written to TODOS.md; D8 (A — all three spec §9 error surfaces); D9 (A — ~5s `getClaims` bound); D10 (A — in-segment 403 panel); D11 (A — per-field `.max()` bounds); D12 (A — admin `loading.tsx`). No pending or unanswered rows. 0 critical gaps. Every approved remedy applies only its own answer's scope.

**Minimum core retained (not proposed for deferral):** Phase 0 guard/shell,
Phase 1 write-layer infra (schemas, writers, revalidation), Settings CRUD,
Projects CRUD, reordering via buttons, testing + verification. Rationale:
without guard+layout nothing is reachable; without Settings+Projects the
admin cannot change the content that changes most (hero/SEO copy and the
works grid) — the minimum that makes the CMS real.

---

## currentDecision payloads

## currentDecision (D2)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Dashboard screen at /admin | D2 pending | Built in Phase 2 | Built in a later phase | Built in this phase |
| Nav lands on a home screen | D2 pending | Dashboard | Settings or Projects as landing | Dashboard |
| Counts + recent messages widgets | D2 pending | Included | Deferred with the screen | Included |

Question: D2 — ROW-ID D2: Defer the dashboard screen out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: The dashboard is a status overview (collection counts, recent messages) when you first open /admin. It is nice to have, but it changes nothing — every edit happens on the CRUD screens. Deferring it means /admin lands on a working screen (Settings or Projects) instead of a summary page. Stakes if we pick wrong: keeping it adds a screen plus two query sources to an already ~50-file phase; deferring it costs a small re-ordering of the nav landing and a later phase.
Recommendation: Defer because the dashboard's "recent messages" widget depends on the inbox (D7) and its counts duplicate information the list screens already show; a landing screen of Settings/Projects is strictly more useful on day one.
Note: options differ in kind, not coverage — no completeness score.
Net: a summary page now versus a leaner first ship and a summary page once there is something to summarize.

Header: Defer dashboard?
A) A) Defer this item to TODOS.md (recommended)
Defer the dashboard screen to a later phase; /admin nav lands on Settings (or Projects). Effort S to defer, low risk. Reuse: none needed. Verification: nav reaches every retained screen; no route points at /admin dashboard.
✅ Removes a screen whose recent-messages widget depends on the deferred inbox decision
✅ Keeps the first shippable admin slice to screens that edit real content
❌ You open /admin to a working editor, not a status overview, until a later phase
B) B) Keep it in scope
Build the dashboard in this phase as originally planned. Effort M, medium risk (adds counts queries + empty states + tests to the phase).
✅ Day-one visibility of collection counts and newest messages in one place
✅ Nav has a dedicated home screen matching the spec's 9-screen layout
❌ Adds ~2 files plus query/test surface to a phase already at ~50 files

## currentDecision (D3)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Services CRUD screen | D3 pending | Built in Phase 3 | Built in a later phase | Built in this phase |
| Services visibility toggle + reorder | D3 pending | Included | Deferred with the screen | Included |

Question: D3 — ROW-ID D3: Defer the services CRUD screen out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: Services are the three "01/02/03" cards on the home page. Their CRUD screen lets you edit titles, descriptions, tags, visibility and order. The table, RLS policies and public reader all already exist — only the admin screen is new. Deferring means the three cards stay as seeded until a later phase. Stakes if we pick wrong: keeping it grows this phase by a full list+form screen; deferring means service copy cannot change without a deploy until the follow-up phase lands.
Recommendation: Defer because services change rarely (three fixed cards) and the retained Settings+Projects slice already proves the whole write path — the services screen is a pattern-repeat of what Settings proves.
Note: options differ in kind, not coverage — no completeness score.
Net: an edit screen for rarely-changing cards now, versus shipping the proven core first and repeating the pattern later.

Header: Defer services CRUD?
A) A) Defer this item to TODOS.md (recommended)
Defer the services screen to a later phase; table/RLS/public reader stay as they are. Effort S to defer, low risk. Reuse: later build reuses the Settings/Projects screen pattern verbatim.
✅ Phase ships the write-path pattern once (Settings/Projects) instead of three times
✅ No table, RLS, or reader changes are lost — only the screen is postponed
❌ Service copy stays frozen at seed content until the follow-up phase
B) B) Keep it in scope
Build the services screen in this phase as planned. Effort M, medium risk (one list + form + reorder + tests).
✅ All home-page section copy becomes editable in one ship
✅ Follow-up phases start from a proven repeatable list-screen pattern
❌ Adds a third CRUD screen to the first slice, enlarging review and test surface

## currentDecision (D4)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Socials CRUD screen | D4 pending | Built in Phase 3 | Built in a later phase | Built in this phase |
| Socials visibility toggle + reorder | D4 pending | Included | Deferred with the screen | Included |

Question: D4 — ROW-ID D4: Defer the socials CRUD screen out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: Socials are the three footer links (platform, label, URL, icon key). The screen edits them with visibility and ordering. Like services, the data layer already exists; only the admin screen is new. Stakes if we pick wrong: keeping it adds the smallest CRUD screen of the set to this phase; deferring means footer links are frozen at seed values until a later phase.
Recommendation: Defer because footer social links are the lowest-churn content on the site and the screen is a third repetition of the same list+form pattern the retained slice already establishes.
Note: options differ in kind, not coverage — no completeness score.
Net: editable footer links now, versus one less pattern-repeat in the first ship.

Header: Defer socials CRUD?
A) A) Defer this item to TODOS.md (recommended)
Defer the socials screen to a later phase. Effort S to defer, low risk. Reuse: later build reuses the retained screen pattern.
✅ Keeps the first slice to the two collections that actually change (settings, projects)
✅ Zero data-layer work is discarded — table, RLS and reader remain live
❌ Footer links cannot be edited from the admin until the follow-up phase
B) B) Keep it in scope
Build the socials screen in this phase as planned. Effort S–M, low–medium risk.
✅ Footer/social links editable immediately after this phase ships
✅ One more confirmation that the list+form pattern generalises across collections
❌ Third CRUD screen in the first slice grows test and review surface

## currentDecision (D5)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Skills CRUD (groups + nested items) | D5 pending | Built in Phase 3 | Built in a later phase | Built in this phase |
| Nested group/item editing | D5 pending | Included | Deferred with the screen | Included |

Question: D5 — ROW-ID D5: Defer the skills CRUD screen out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: The skills screen is the most complex CRUD in the set: three groups (Languages, Databases, Tools) each containing nested skill items that can be added, renamed, reordered and deleted, with cascade deletes at the DB level. Deferring leaves skills as seeded; the data layer already works. Stakes if we pick wrong: keeping it adds the hardest screen (nested state, two tables, cascade edge cases) to a phase already at ~50 files; deferring means skills stay frozen but the rest of the admin still ships.
Recommendation: Defer because it is the highest-complexity screen in M4 — nested CRUD, cascade-delete confirmation, two-level reordering — and it is exactly the kind of surface that deserves its own reviewed slice rather than a slot at the end of a big phase.
Note: options differ in kind, not coverage — no completeness score.
Net: nested skill editing inside the first ship, versus keeping the first slice simple enough to verify thoroughly.

Header: Defer skills CRUD?
A) A) Defer this item to TODOS.md (recommended)
Defer the skills screen (groups + nested items) to a later phase. Effort M to defer cleanly, low risk. Reuse: later build shares the retained validation/writer/revalidation infra.
✅ Removes the highest-complexity screen from the first review surface
✅ Cascade-delete and nested-reorder edge cases get a dedicated phase, not a tail slot
❌ Skill groups stay frozen at seed content until the follow-up phase
B) B) Keep it in scope
Build the skills screen in this phase as planned. Effort L, medium–high risk (nested CRUD + cascade confirmations + two-level ordering).
✅ All nine sections of home-page content editable after one phase
✅ Nested-editing pattern established early for any future nested collections
❌ Largest single screen lands last in a long phase, where review fatigue is highest

## currentDecision (D6)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Storage bucket migration | D6 pending | Phase 4 migration | Later phase | This phase |
| Upload pipeline (sniff → sharp variants → blur → storage → row) | D6 pending | Phase 4 action | Later phase | This phase |
| Media library screen (grid, upload, alt, used-by-N delete guard) | D6 pending | Phase 4 screen | Later phase | This phase |

Question: D6 — ROW-ID D6: Defer the media pipeline (bucket + upload + library) out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: This is the whole image story: a storage-bucket migration, an upload pipeline that sniffs file types, generates resized variants with sharp, and stores blur placeholders, plus the library screen that manages them. Nothing of it exists yet — no bucket, no upload path. The seed content already carries its media rows and URLs, so the public site renders images fine without it. Stakes if we pick wrong: keeping it makes this phase carry a new storage migration, binary-file handling and a screen with the most failure modes; deferring means images stay as seeded (no uploads) while everything else becomes editable.
Recommendation: Defer because it is the only part of the plan that introduces a new infrastructure surface (Supabase Storage bucket + policies) and binary file handling — highest failure-mode count of any item, and independent of whether content editing works.
Note: options differ in kind, not coverage — no completeness score.
Net: image uploads inside the content-editing phase, versus shipping content editing first and taking on storage as its own reviewed slice.

Header: Defer media pipeline?
A) A) Defer this item to TODOS.md (recommended)
Defer storage migration, upload pipeline and library screen to a later phase. Effort M to defer (schema untouched; no partial work), low risk. Verification: public images still render from seeded media rows; no route references a missing upload endpoint.
✅ Keeps a new infra surface (storage bucket + object policies) out of the content phase
✅ Upload path (magic bytes, variants, EXIF strip) gets its own threat-modelled review
❌ No new images until the media phase; edits limited to existing seeded media
B) B) Keep it in scope
Build the full media pipeline in this phase as planned. Effort XL, high risk (migration + binary pipeline + screen + tests).
✅ Images fully manageable in the same ship as the copy that references them
✅ Unblocks cover-image picking for the Projects screen immediately
❌ Adds binary handling and a storage migration to an already ~50-file phase

## currentDecision (D7)
Commitment comparison:

| Commitment | Source/approval | Current (full plan) | A) Defer | B) Keep |
|---|---|---|---|---|
| Messages inbox screen | D7 pending | Phase 5 screen | Later phase | This phase |
| Contact form cutover (mailto → RPC) | D7 pending | Phase 5 cutover | Later phase | This phase |
| Contact RPC migration (validate + per-IP throttle) | D7 pending | Phase 5 migration | Later phase | This phase |

(Answered: A — deferred as one coupled unit; recorded in ledger and TODOS.md.)

Question: D7 — ROW-ID D7: Defer the contact inbox + form cutover out of this phase?
Project/branch/task: Portfolio @ main — /admin plan under SCOPE REDUCTION review.
ELI10: This pair moves the public contact form off `mailto:` onto a server-side RPC that writes into the `contact_messages` table (with per-IP rate limiting), plus the admin inbox that reads it. Decided as one unit: keeping either half alone is useless — cutover without an inbox buries messages in the database, inbox without the cutover stays permanently empty. The form keeps working as-is (mailto) if deferred. Stakes if we pick wrong: keeping it adds a security-sensitive public endpoint (spam/abuse surface) plus its screen to this phase; deferring keeps the working mailto flow and no new attack surface.
Recommendation: Defer because it is the only item that adds a new public-facing attack surface (unauthenticated submissions), which deserves its own threat-modelled slice, and the existing mailto form keeps working untouched meanwhile.
Note: options differ in kind, not coverage — no completeness score.
Net: submissions land in a proper inbox this phase, versus no new public surface and a working mailto form until the pair ships together.

Header: Defer inbox + cutover?
A) A) Defer this item to TODOS.md (recommended)
Defer messages screen, RPC migration and form cutover together to a later phase. Effort M to defer, low risk. Verification: contact form still submits via mailto; fidelity baseline for the contact section untouched.
✅ No new unauthenticated write surface ships in this phase
✅ Contact pair gets one threat-model review (throttle, validation, spam) as a unit
❌ Contact submissions stay in the visitor's mail client, not the admin inbox
B) B) Keep it in scope
Build inbox + RPC + cutover in this phase as planned. Effort L, high risk (public endpoint + migration + screen + fidelity-sensitive DOM).
✅ Submissions captured durably; nothing can be lost in an email client
✅ Spec milestone 5 lands complete alongside media
❌ Adds the phase's only public attack surface to a content-editing ship

## currentDecision (D8)
Commitment comparison:

| Commitment | Source/approval | Current (plan) | A) All three §9 surfaces | B) Admin segment only | C) Accepted deviation |
|---|---|---|---|---|---|
| `src/app/admin/error.tsx` | spec §9 (accepted invariant) | Missing | Added | Added | Missing |
| `src/app/global-error.tsx` | spec §9 (accepted invariant) | Missing | Added | Missing | Missing |
| `src/app/not-found.tsx` | spec §9 (accepted invariant) | Missing | Added | Missing | Missing |

Question: D8 — ROW-ID D8: Close the spec §9 error-surface gap?
Project/branch/task: Portfolio @ main — /admin plan, Section 1 finding F1.
ELI10: When a page throws (Supabase down, bad response), Next shows its built-in bare error page unless the app ships its own `error.tsx` boundary. The design spec you approved requires an error boundary per segment plus app-level global-error and not-found pages; a glob confirms the repo has none, so today every failure is a bare framework page. The new admin segment makes this worse: its readers throw by design (`unwrap()` turns Supabase failures into exceptions). Stakes if we pick wrong: shipping without boundaries means a Supabase outage shows visitors and you an unstyled 500 with no route back; skipping the fix knowingly is a recorded deviation from the spec you approved.
Recommendation: Add all three — they are small files (admin boundary styled to brand, global-error + not-found neutral), and they close an accepted invariant rather than adding scope for its own sake.
Note: options differ in kind, not coverage — no completeness score.
Net: spec §9 fully met this phase, partially met, or explicitly waived.

Header: Error surfaces (spec §9)?
A) A) Add all three (recommended)
Add `src/app/admin/error.tsx` (brand-styled boundary with retry), `src/app/global-error.tsx`, `src/app/not-found.tsx`. Effort S (human ~1h / CC ~5min), low risk; no behavior change on happy paths.
✅ Closes the spec §9 invariant in one shot; no follow-up debt
✅ Supabase outage renders a styled page with a retry, not a bare 500
❌ Three extra files in a phase the review is actively slimming
B) B) Admin segment only
Add just `src/app/admin/error.tsx`; leave app-level surfaces bare. Effort S, low risk.
✅ Protects the new admin segment where the throwing readers live
✅ Smallest addition that keeps admin failures recoverable
❌ Spec §9 stays unmet app-wide; public-site errors remain bare framework pages
C) C) Record as accepted deviation
Add nothing; record the §9 gap as a knowing deviation in the plan. Effort S (bookkeeping), zero code risk.
✅ Zero files added to this phase
❌ The approved spec's error invariant remains violated with no owner

## currentDecision (D9)
Commitment comparison:

| Commitment | Source/approval | Current (plan) | A) Bound getClaims | B) Leave as-is |
|---|---|---|---|---|
| Session refresh in `src/proxy.ts:38` | Plan Phase 0 (rewrites proxy redirect) | Unbounded `await getClaims()` on every /admin request | ~5s timeout; on expiry proceed unrefreshed (guard's bounded getUser → login redirect rescues) | Unchanged; hang = hung /admin page with no rescue |

Question: D9 — ROW-ID D9: Bound the unbounded `getClaims()` in `src/proxy.ts` while touching it for the /admin redirect?
Project/branch/task: Portfolio @ main — /admin plan, Section 1 finding F2.
ELI10: `proxy.ts` calls Supabase's `getClaims()` with no timeout to refresh the session on every matched route. It was low-risk before because matched traffic was just /login; the retained scope routes all `/admin/*` traffic through it, so a slow or hung Supabase response now hangs the whole admin page load with no timeout anywhere in that path. Stakes if we pick wrong: keeping it unbounded means an infrastructure hiccup renders the admin unresponsive rather than failing into a rescue path; bounding it means a slow refresh simply falls through to the guard, which does its own bounded check and redirects to /login if the session is actually dead.
Recommendation: Bound it — the plan already edits this exact file for the redirect (same change site), and the failure mode collapses into an existing, tested rescue path (guard → /login?next=…). Plain `Promise.race` timeout; proceed without refresh on expiry; log the timeout.
Note: options differ in kind, not coverage — no completeness score.
Net: /admin degrades to a clean login redirect when Supabase is slow, versus a hung page with no rescue.

Header: Bound proxy getClaims?
A) A) Bound it with a ~5s timeout (recommended)
Race the `getClaims()` call; on timeout proceed unrefreshed and log. Effort S, low risk; covered by a unit test with a fake never-resolving client.
✅ Removes the only unbounded await on the /admin request path
✅ Degrades into the existing guard → /login rescue; no new behavior branches
❌ Slightly more code in an already-edited file
B) B) Leave it unbounded
Ship the /admin redirect without touching the call. Effort S (nothing), zero diff risk.
✅ Smallest possible diff to proxy.ts
❌ Any Supabase stall hangs every /admin page load until the platform's global timeout

## currentDecision (D10)
Commitment comparison:

| Commitment | Source/approval | Current (plan) | A) 403 state for authed non-admin | B) Redirect to /login |
|---|---|---|---|---|
| `requireAdmin()` failure handling | Plan Phase 0 (redirect to /login?next=…) | Single path for all failures | anon → /login; authed non-admin → in-segment "Not authorized" panel | Unchanged (loops) |
| Spec invariant: guard protects admin | Spec §7 | Met | Met (stronger) | Met for anon; loop for authed non-admin |

Question: D10 — ROW-ID D10: Handle signed-in non-admins with a 403 state instead of the /login redirect loop?
Project/branch/task: Portfolio @ main — /admin plan, Section 1 finding F3.
ELI10: The plan's guard sends every failed check to `/login?next=…`. For a signed-in user who is not in the `admins` table that creates an infinite loop: /admin redirects to /login, /login sees an active session and renders the "Signed in" panel, pressing continue returns to /admin, which redirects again. Stakes if we pick wrong: shipping as-is strands any non-admin account in a click loop with no explanation; the fix distinguishes "no session" (→ /login, correct) from "session but not an admin" (→ show why access was denied).
Recommendation: Split the branches — unauthenticated keeps the existing /login redirect (matches login's `DEFAULT_NEXT` flow); authenticated non-admin renders a small in-segment "Not authorized" panel (brand-styled, link home, sign-out button). One extra branch in `requireAdmin` plus one small component.
Note: options differ in kind, not coverage — no completeness score.
Net: a clear denial screen for non-admins, versus a redirect loop with no exit.

Header: Non-admin authed handling?
A) A) Add in-segment 403 panel (recommended)
`requireAdmin` returns 'anon' | 'forbidden' | admin; layout redirects anon → /login and renders the forbidden panel otherwise. Effort S, low risk; unit-tested decision table (fake user/admins outcomes).
✅ Kills the loop; denial is explicit and actionable (go home / sign out)
✅ Uses the same distinction login already models (session present vs absent)
❌ One more small component and a case in the guard's contract
B) B) Keep single /login redirect
No code change; the loop ships for non-admin accounts. Effort S (nothing), zero diff.
✅ Smallest diff
❌ Authed non-admin loops /admin → /login → /admin with no exit and no explanation

## currentDecision (D11)
Commitment comparison:

| Commitment | Source/approval | Current (plan) | A) Add per-field .max() bounds | B) Rely on Next body cap |
|---|---|---|---|---|
| Zod validation at every boundary | Spec §4 validation matrix ("Zod validation at every boundary") | Schemas present, length unchecked | Bounds + inline messages added | Unchanged |
| Bounded write surface (new finding F4) | Section 3 | Unbounded TEXT ≤ ~1MB body cap | Field-level bounds (slug ≤80, title ≤200, description ≤600, body ≤10k, labels ≤40) | No field bounds |

Question: D11 — ROW-ID D11: Add field length bounds to the content zod schemas?
Project/branch/task: Portfolio @ main — /admin plan, Section 3 finding F4.
ELI10: The plan's zod schemas check type and emptiness but not length — neither does the spec's validation matrix, and the shipped login schema only uses `.min(1)`. A server action could accept a ~900KB "title" (Next caps request bodies at ~1MB) and store it in a TEXT column, breaking layouts wherever it renders. Stakes if we pick wrong: adding bounds means an admin typing past a limit sees a clear inline message instead of a mangled page later; skipping keeps one small undocumented shortcut on a new write surface — mitigated but not eliminated by Next's body cap.
Recommendation: Add bounds — one `.max()` per field with an inline message is ~10 lines total in the two retained schemas, matches spec §4's "validate at every boundary," and turns an invisible failure mode into a field error.
Note: options differ in kind, not coverage — no completeness score.
Net: explicit field-level limits with inline errors, versus implicit ~1MB request-level cap only.

Header: Field length bounds?
A) A) Add per-field .max() bounds (recommended)
Bound slug ≤80, title ≤200, description ≤600, body ≤10k, short labels ≤40 (tunable per column). Effort S (~10 lines + schema tests), zero happy-path risk.
✅ New write surface fully bounded; oversized input becomes an inline field error
✅ Satisfies spec §4 "validation at every boundary" reading; unit-testable
❌ Admin typing past a limit must trim (limit could occasionally be tight)
B) B) Rely on Next's ~1MB body cap
No schema change. Effort S (nothing), zero diff risk.
✅ Zero code added
❌ No user-visible feedback for oversized input; any field can hold ~1MB; shortcut stays undocumented

## currentDecision (D12)
Commitment comparison:

| Commitment | Source/approval | Current (plan) | A) Add admin loading.tsx | B) Skip |
|---|---|---|---|---|
| Loading states (repo AGENTS.md §4: "prioritize loading states") | Repo invariant; spec silent | None; form pending only | Segment-level spinner/skeleton | None |
| Nav feedback during bounded guard (≤5s) + Supabase read | Section 5 F5 | Zero feedback while waiting | Instant visual feedback on every /admin nav | Blank wait up to ~5s+ |

Question: D12 — ROW-ID D12: Add an admin-segment `loading.tsx`?
Project/branch/task: Portfolio @ main — /admin plan, Section 5 finding F5.
ELI10: Next shows a `loading.tsx` boundary while a route's server render is pending. The repo has none anywhere — including the new /admin, where every nav first waits on the guard (bounded at 5s) and then a Supabase read. Without it, a slow day means clicking a nav item and staring at the old screen (or a blank) for seconds with no signal anything happened. Stakes if we pick wrong: adding it costs one small brand-styled file and makes waits legible; skipping leaves the admin's worst-case wait invisible, which the repo's own guidelines treat as a state-handling gap.
Recommendation: Add it — one segment-level file (~a centered brand spinner, same tokens as login) covers every /admin navigation; forms already carry their own pending states, so this is the only missing state class.
Note: options differ in kind, not coverage — no completeness score.
Net: visible feedback on every admin navigation, versus silent waits bounded only by the 5s guard timeout.

Header: Admin loading.tsx?
A) A) Add segment loading.tsx (recommended)
`src/app/admin/loading.tsx` — centered brand spinner using login tokens. Effort S (one file + visual check), zero happy-path risk.
✅ Covers every /admin nav; closes the last missing state class (loading/empty/error all present)
✅ Cheap insurance against the bounded-but-slow (≤5s) guard path
❌ One more file in a shrinking phase
B) B) Skip it
No file; rely on form pending states only. Effort S (nothing), zero diff.
✅ Zero code added
❌ Slow nav shows nothing; repo §4 loading-state guidance unmet for the admin segment

---

# Review output

## Review sections (skill numbering; run executed Sections 1–11)

### Section 1: Architecture Review — 3 findings (F1–F3)
Published retained scope first (D1–D7 dispositions). Dependency graph, four-path
data flows, project/session state machines, coupling, scaling, SPOF, security
architecture, production failure scenarios and rollback posture all mapped (see
Diagrams). Findings: **F1** no error surfaces anywhere vs spec §9 → **D8
approved (A: all three files)**; **F2** unbounded `getClaims()` now on the
`/admin` path → **D9 approved (A: ~5s bound)**; **F3** authed non-admin redirect
loop → **D10 approved (A: 403 panel)**. Accepted: concurrent admin edits are
last-write-wins (single-operator product, no version column in spec).

### Section 2: Error & Rescue Map — 19 paths mapped, 1 gap (resolved)
Every failure path has handling → user-visible rescue → server log where needed
(registry below). Gap found: `unwrap()` threw without logging — resolved as the
logging half of spec §9 under D8's approval (listed in amended Phase 1 §9).
Timeout in `requireAdmin` maps to the error boundary, never to `'anon'` (forced
consequence of D10 — prevents recreating the loop). No catch-all-swallow paths;
slug 23505 race and post-write `revalidateTag` throw both end in logged generic
failures with idempotent retry. **0 unresolved.**

### Section 3: Security & Threat Model — 1 finding (F4)
Attack surface: no new public endpoints (D7 deferred the only one); server
actions only, CSRF = Next's built-in Origin/Host compare (verified in bundled
Next 16 docs); authz = guard (D10) + per-action re-check + RLS `is_admin()` three
layers; injection = parameterized supabase-js only; XSS = zero raw-HTML sinks in
`src/`; secrets = none new; dependencies = none new; login rate limiting
unchanged; audit trail = `updated_at` triggers (accepted: single operator, no
PII/payments in scope). Finding **F4** no field-length bounds anywhere → **D11
approved (A: per-field `.max()`)**. Severity: Low–Medium (authed surface,
Next ~1MB body cap as backstop). **0 High severity.**

### Section 4: Data Flow & Interaction Edge Cases — 1 edge case flagged (fix specified)
Settings flow traced INPUT → VALIDATION → TRANSFORM → PERSIST → OUTPUT with all
shadow paths (nil/empty/over-length/exception/conflict/stale) — see diagram.
Async ordering: writes are single-operator; invariant "public cache reflects last
save" held by `revalidateTag` after write + `cacheLife('hours')` safety net; both
orders (save→read, read→save) safe — violation impossible because the only DB
writer is the admin action itself. Interaction edges: double-submit (pending
disable), navigate-away (form errors on return), zero/large lists (empty state;
tens of rows), duplicate/backlogged jobs (n/a — synchronous actions). Flagged:
**non-ASCII/empty-result slug** → fix specified (NFKD transliteration, fallback
`project-<short-id>`, unit-tested) — implementation mechanics of the approved
slug feature. **0 gaps.**

### Section 5: Code Quality Review — 0 issues
Fits the `login` feature pattern (page/actions/validation/CSS-module); no DRY
violations; no premature shared abstractions (revisit at the deferred
pattern-repeat screens); error patterns cross-referenced to §2; no method
branches >5 (`requireAdmin` = 4 outcomes max).

### Section 6: Test Review — 0 gaps
New-things diagram covered (flows, guard branches, actions, error paths) with
unit/integration mapping in amended Phase 3. Existing PGlite RLS suite already
asserts both retained collections. Assertion check: every approved remedy carries
its test (D9 never-resolving fake, D10 decision table, D11 bounds, slug cases).
2am test = settings save → public page shows new copy; hostile QA = direct action
POST with stale session (re-check) and oversized field (D11); chaos = Supabase
down mid-save (generic fail + log, boundary on read). Pyramid correct (unit
≫ integration, no e2e per pre-skill answer). Flakiness: controlled fakes, no real
sleeps/time dependence.

### Section 7: Performance Review — 0 issues
No N+1 (single-query readers); admin nav ≈5 small roundtrips (~100–300ms p99)
negligible for one operator; existing `slug` unique index covers lookups;
`ORDER BY sort_order, id` fine at this scale (partial index only if 10x content);
caching = existing `use cache` + tag invalidation (correct two-layer design);
no jobs/connections added; public site perf untouched (media deferred).

### Section 8: Observability & Debuggability Review — 0 gaps (platform N/A accepted)
Logging: unwrap context+PG code, action-level `console.error` with
collection/action/code, guard/proxy `console.warn` — console-based, matching the
repo (no APM exists). Metrics/tracing/alerting/dashboards: **accepted N/A** —
personal single-operator site, no spec/repo invariant requires them; adding a
stack would be unowned new scope. Debuggability: logs + `updated_at` reconstruct
events; limitation (no log aggregation) is pre-existing. Runbook = the Error &
Rescue registry below.

### Section 9: Deployment & Rollout Review — 1 risk flagged
Zero migrations, zero new deps/secrets → deploy = ship additive `/admin` tree +
config edits. Rollback: `git revert` step-by-step (below), minutes, no data to
reverse. Risk window: old/new code compatible (DEFAULT_NEXT flip is the only
behavior change to existing pages). Post-deploy checklist: `npm run verify` →
fidelity gate → live smoke (login → settings save → public page update →
projects reorder). **Flagged risk:** the working tree stacks two uncommitted
workstreams (Drizzle→Supabase migration + `/login`) — commit them in separate
conventional commits **before** Phase 0 so the /admin diff stays reviewable.

### Section 10: Long-Term Trajectory Review — 0 findings
Debt introduced: 6 recorded deferrals (owned in TODOS.md), static nav list,
accepted no-audit-log, working mailto until D7 ships. Path dependency positive —
guard/schema/writer/revalidate template makes deferred screens ~S effort.
Knowledge concentration sufficient (spec → plan → TODOS → code). **Reversibility
5/5** (additive, zero migrations). Ecosystem fit and 1-year obviousness: yes.

### Section 11: Design & UX Review — 1 finding (F5)
YN Lion brand like `/login` (approved pre-skill); no DESIGN.md exists — the
spec + login tokens are the design source; interaction state coverage map and
required user-flow diagram below; responsive via login's collapse patterns;
a11y: keyboard-operable reorder buttons with labels + move announcement, focus
management, pending disables; AI-slop risk low (brand-specific, not generic
templates). Finding **F5** no loading state for segment navigation → **D12
approved (A: admin loading.tsx)**. Public DOM untouched (D7 deferred) → fidelity
baseline stays green. Post-implementation: run `/design-review` on the live site
after the phase lands.

## NOT in scope

**Deferred (6 — all answered "A) Defer this item to TODOS.md", all written to `TODOS.md`):**
- D2 Dashboard screen — deferred; /admin lands on `/admin/settings`; its recent-messages widget depends on the inbox.
- D3 Services CRUD — deferred; table/RLS/reader unchanged; pattern-repeat later.
- D4 Socials CRUD — deferred; lowest-churn content; third repetition of the list+form pattern.
- D5 Skills CRUD — deferred; highest-complexity screen (nested groups/items, cascade deletes) deserved its own slice.
- D6 Media pipeline — deferred; only item adding a new infra surface (storage bucket) + binary handling.
- D7 Contact inbox + form cutover — deferred as one coupled unit; keeps the working mailto and adds no new public attack surface.

**Rejected (0):** nothing was rejected outright.

**Out of scope from before this review (context, not new dispositions):**
- `/work` + `/work/[slug]` routes — separate future phase (original plan note; publish drives the home works grid meanwhile).
- E2E tests — pre-skill answer: unit + integration only.
- App-level observability stack (APM/metrics/alerting) — pre-existing platform condition, accepted N/A (§8).

## What already exists (reused by this plan)

| Asset | Location | Reuse |
|---|---|---|
| Login auth feature (bounded getUser, sanitizeNext, DEFAULT_NEXT, pending/error patterns) | `src/app/login/` | Guard + forms copy its patterns; `DEFAULT_NEXT` flips to `/admin` |
| Session refresh + matcher already covering `/admin/:path*` | `src/proxy.ts` | Adds redirect + D9 timeout in the same file |
| Tables + RLS admin policies (settings, projects, skills, services, socials, media, contact_messages, admins) | `supabase/migrations/20261007120000_init_content.sql` | Zero new migrations; writers rely on existing policies |
| `is_admin()` private-schema function + admin/non-admin policy tests | `20261007130000_private_is_admin.sql`, `tests/integration/rls.test.ts` | Already covers both retained collections |
| Cached public readers + uncached `getAllProjects()` | `src/server/content/*.ts` | Admin screens read fresh; writers colocate here |
| `database.types.ts` with all content tables | `src/lib/supabase/` | Already regenerated — plan's regen note resolved |
| PGlite migration+RLS harness | `tests/integration/rls.test.ts` | Unchanged green |
| `npm run verify` (lint+typecheck+test) | `package.json` | Verification gate |
| Design spec (screens, data model, validation, security, caching) | `docs/superpowers/specs/2026-10-04-portfolio-cms-design.md` | Source of truth for this phase |
| Seed content + seed script | `src/server/content/seed-*.ts` | Empty-state and settings-row behavior |

## Dream state delta

12-month ideal: full CMS — every collection editable, media uploads, contact
inbox, dashboard, `/work` routes. After this phase: **settings and projects are
live-editable** with a reviewed guard/shell/writer/revalidate template; copy and
project changes reach the public site in ~1s without deploys. Remaining gap
(deferred, prioritized): services/socials/skills screens (pattern repeats),
media uploads, contact inbox + cutover, dashboard, `/work` routes. Trajectory is
unblocked — each deferred screen is an S-effort copy of the retained pattern.

## Error & Rescue Registry (implementation-ready depth)

| Method/codepath | Exception classes | Rescued? | Rescue action | User sees |
|---|---|---|---|---|
| `requireAdmin()` | getUser timeout (5s), network/`AuthError` | Y | throw → `error.tsx` (D8) — never maps to `'anon'` | Styled error + retry |
| `requireAdmin()` | authed, not in `admins` | Y | return `'forbidden'` → 403 panel (D10) | Not-authorized panel |
| `requireAdmin()` | definitive no session | Y | return `'anon'` → redirect `/login?next=…` (sanitized) | Login |
| `proxy getClaims` | >5s timeout, rejection | Y (D9) | proceed unrefreshed + `console.warn`; guard rescues next | Login or screen |
| content readers via `unwrap` | `PostgrestError`, null data | Y (D8 + log repair) | log context+code, throw → boundary | Styled error + retry |
| `getSettings` null row | unseeded DB | Y | empty state (not an error) | "Settings not initialized" |
| `getAllProjects` empty | zero rows | Y | empty state + create CTA | Empty state |
| edit page unknown id | `notFound()` | Y (D8) | nearest not-found | 404 page |
| any action — validation | `ZodError` | Y | `fieldErrors` inline, no write, no log (expected input) | Field errors |
| `projectCreate` | 23505 unique race (post pre-check) | Y | generic `formError` + logged code | "Something went wrong" |
| any action — write/RLS/network | `PostgrestError` | Y | catch → log context → generic `formError` | Generic message |
| any action — session dead | re-check `requireAdmin` | Y | redirect `/login?next=…` | Login |
| any action — post-write revalidate | `revalidateTag/Path` throw | Y | catch → generic fail; retry idempotent | Generic message |
| reorder actions | concurrent `sort_order` dup | Y | deterministic `ORDER BY sort_order, id` (last-write-wins accepted) | Stable list |
| layout sign-out | `AuthError` | Y | local session cleared anyway → redirect `/` | Home |
| route render | unhandled throw | Y (D8) | `admin/error.tsx` with reset | Styled error + retry |
| root render | catastrophic | Y (D8) | `global-error.tsx` | Branded fatal page |
| unknown route | no match | Y (D8) | `not-found.tsx` | 404 page |
| slug generation | non-ASCII → empty result | Y | `project-<short-id>` fallback + unit test | Working slug |

## Failure Modes Registry

```
  CODEPATH                    | FAILURE MODE                | RESCUED? | TEST? | USER SEES?       | LOGGED?
  ----------------------------|-----------------------------|----------|-------|------------------|--------
  proxy.getClaims             | hang / rejection            | Y (D9)   | Y     | guard rescue     | Y (warn)
  guard.requireAdmin#getUser  | timeout / network fail      | Y        | Y     | error boundary   | Y
  guard.requireAdmin          | authed non-admin            | Y (D10)  | Y     | 403 panel        | Y (warn)
  settings/projects read      | PostgrestError              | Y (D8)   | Y     | error boundary   | Y (unwrap)
  settings read               | null row (unseeded)         | Y        | Y     | empty state      | n/a
  projects read               | empty list                  | Y        | Y     | empty state      | n/a
  admin/[id] read             | id not found                | Y (D8)   | Y     | not-found page   | Next logs
  settingsAction              | ZodError                    | Y        | Y     | field errors     | no (input)
  settingsAction              | write/RLS/network           | Y        | Y     | generic fail     | Y
  projectCreate               | ZodError                    | Y        | Y     | field errors     | no (input)
  projectCreate               | slug race 23505             | Y        | Y     | generic fail     | Y (code)
  projectUpdate/Delete/Publish| not-found / RLS / network   | Y        | Y     | generic fail     | Y
  reorder                     | concurrent sort_order dup   | Y        | Y     | stable list      | n/a
  any action                  | dead session (re-check)     | Y        | Y     | redirect login   | no (expected)
  any action                  | revalidate throw post-write | Y        | Y     | fail, retry      | Y
  layout.signOut              | AuthError                   | Y        | Y     | redirect home    | Y (warn)
  route render                | unhandled throw             | Y (D8)   | smoke | error.tsx+retry  | Next digest
  root render                 | catastrophic failure        | Y (D8)   | smoke | global-error     | browser
  slug generation             | unicode → empty             | Y        | Y     | fallback slug    | n/a
  ----------------------------|-----------------------------|----------|-------|------------------|--------
  TOTAL: 19 rows · RESCUED=N: 0 · silent+unrescued+untested: 0 → CRITICAL GAPS: 0
```

## Section 11 — Interaction state coverage map

```
FEATURE      | LOADING             | EMPTY                | ERROR                | SUCCESS                  | PARTIAL
-------------|---------------------|----------------------|----------------------|--------------------------|--------
Settings     | D12 spinner         | "not initialized"    | field/form errors    | inline confirmation      | n/a (singleton)
Projects     | D12 spinner         | empty + create CTA   | field/form errors    | inline + list refresh    | n/a
Reorder      | button disabled     | n/a                  | generic fail, no move| order persisted          | n/a
Guard        | D12 spinner (≤5s)   | n/a                  | 403 panel / boundary | screen renders           | timeout → boundary
Sign-out     | instant             | n/a                  | still signs out      | redirect '/'             | n/a
Delete       | confirm + pending   | n/a                  | generic fail, row back| row removed             | n/a
```

## Diagrams

**1. System architecture (required)**
```
                    ┌──────────────────────────────────────────────┐
                    │ Browser                                      │
                    └──────┬───────────────────────────┬───────────┘
              /admin/*     │                           │ (public)
                           ▼                           ▼
                ┌──────────────────────┐   ┌──────────────────────────┐
                │ src/proxy.ts         │   │ (site) pages             │
                │ refresh (D9: 5s cap) │   │ 'use cache' readers      │
                │ + anon redirect      │   │ cacheTag('projects' …)   │
                └─────────┬────────────┘   └──────────┬───────────────┘
                          ▼                          │
                ┌──────────────────────┐             │
                │ app/admin/layout.tsx │             │
                │ requireAdmin (D10):  │             │
                │  anon → /login       │             │
                │  forbidden → 403 panel             │
                │  admin → screens     │             │
                └─────────┬────────────┘             │
        ┌─────────────────┼──────────────────┐       │
        ▼                 ▼                  ▼       │
 /admin → 307      admin/settings      admin/projects
 (→/admin/settings) (singleton form)   (list/form/reorder)
        │                 │                  │
        │     zod schemas (D11: .max bounds) │
        ▼                 ▼                  ▼
 ┌────────────────────────────────────────────────┐
 │ Server Actions → writers (src/server/content/*)│
 │ → createServerSupabase()  [RLS = final word]   │
 │ → revalidateTag + revalidatePath ──────────────┼─► invalidates
 └────────────────────────────────────────────────┘    'use cache'
                          │
                          ▼
 ┌────────────────────────────────────────────────┐
 │ Supabase Postgres · RLS is_admin() · no new    │
 │ migrations · error.tsx/global-error/not-found  │
 │ (D8) + admin loading.tsx (D12)                 │
 └────────────────────────────────────────────────┘
```

**2. Data flow — settings save (all four paths + shadows)**
```
INPUT(form) → ZOD ──nil/missing────► fail(fieldErrors), no DB touch
               │  ──over-length(D11)► fail(fieldErrors), no DB touch
               │  ──wrong type─────► fail(fieldErrors), no DB touch
               ok → TRANSFORM(trim) → PERSIST update(id='main')
                       │  ──PostgrestError/RLS/timeout─► catch → console.error
                       │                                  + generic fail (rescue)
                       │  ──concurrent edit─────────────► last-write-wins (accepted)
                       ok → revalidateTag('settings') + revalidatePath('/')
                            │ ──throw─► catch → fail; next save self-heals
                            ok → OUTPUT inline success; public sees ≤1s
                                 (stale fallback: cacheLife('hours'))
```

**3. State machines**
```
project:  DRAFT(published_at=null) ──publish──► PUBLISHED ──status──► live ⇄ coming_soon
              ▲        └──────── unpublish ─────────┘        delete(confirm) → gone
              │ invalid: publish with empty slug (zod+fallback prevent),
              │          edit/delete of already-gone row (action → generic fail)
session:  anon ──(proxy/guard)──► 307 /login?next=…
          authed non-admin ──requireAdmin──► forbidden panel (D10)   [loop eliminated]
          authed admin ──► screens; actions re-check; RLS final
          getUser timeout ──► throw → error.tsx (never 'anon')
```

**4. Error flow**
```
throw site ──► nearest boundary ──► user        log line
reader unwrap ─► admin/error.tsx (D8) │ retry  │ context + PG code
action fail ──► inline field/form err │ fix    │ generic + context (server)
guard timeout ─► admin/error.tsx      │ retry  │ guard context
guard forbidden► 403 panel            │ home   │ console.warn
root crash ───► global-error.tsx (D8) │ reset  │ browser console
no match ─────► not-found.tsx (D8)    │ home   │ —
```

**5. Deployment sequence**
```
commit stacked work (migration, login) → npm run verify → fidelity gate
  → ship /admin tree + config edits → live smoke (login → settings save
  → public update → projects reorder) → no migration step anywhere
```

**6. Rollback flowchart**
```
broken in prod? → additive only (no migrations) → git revert the /admin commit(s)
  → verify → re-ship fix. DEFAULT_NEXT flip reverts in the same pass.
  Data: untouched (schema pre-existing; rows only edited, never migrated).
  ETA: minutes. No feature flag needed — auth gates the surface.
```

**Stale diagram audit:** ASCII diagrams in files this plan touches — design spec
architecture tree (`docs/superpowers/specs/2026-10-04-portfolio-cms-design.md`):
still accurate (describes the full CMS incl. deferred screens by design);
original plan body: no ASCII; `TODOS.md`: none; all diagrams above created this
run. **Stale diagrams found: 0.**

## Implementation Tasks

Synthesized from this review's findings. Each task derives from a specific
finding above. Run with Claude Code or Codex; checkbox as you ship.

- [ ] **T1 (P1, human: ~2h / CC: ~10min)** — guard — Implement three-outcome `requireAdmin()` + forbidden panel (D10)
  - Surfaced by: Section 1 — F3: authed non-admin redirect loop
  - Files: `src/server/admin/guard.ts`, `src/app/admin/layout.tsx`, new Not-authorized component, unit test
  - Verify: unit decision table (anon/forbidden/admin/timeout) green; manual loop check
- [ ] **T2 (P1, human: ~1h / CC: ~5min)** — proxy — Bound `getClaims()` at ~5s + `/admin` anon redirect (D9)
  - Surfaced by: Section 1 — F2: unbounded await on every /admin request
  - Files: `src/proxy.ts`, unit test with never-resolving fake
  - Verify: test proves timeout path proceeds unrefreshed; no real sleeps
- [ ] **T3 (P1, human: ~1.5h / CC: ~5min)** — error surfaces — `admin/error.tsx`, `global-error.tsx`, `not-found.tsx` + `unwrap()` log line (D8)
  - Surfaced by: Section 1/2 — F1: spec §9 gap, readers throw unlogged
  - Files: `src/app/admin/error.tsx`, `src/app/global-error.tsx`, `src/app/not-found.tsx`, `src/server/content/query.ts`
  - Verify: forced reader throw renders branded boundary (digest only, no raw PG message); unit asserts unwrap logs before throw
- [ ] **T4 (P1, human: ~30min / CC: ~3min)** — schemas — Per-field `.max()` bounds + inline messages (D11)
  - Surfaced by: Section 3 — F4: unbounded new write surface
  - Files: `src/app/admin/settings/validation.ts`, `src/app/admin/projects/validation.ts`, unit tests
  - Verify: each bound rejected with its inline message; happy paths unaffected
- [ ] **T5 (P2, human: ~20min / CC: ~2min)** — shell — `src/app/admin/loading.tsx` brand spinner (D12)
  - Surfaced by: Section 11 — F5: no navigation feedback during bounded guard + read
  - Files: `src/app/admin/loading.tsx`
  - Verify: visual check on a throttled nav; tokens match login
- [ ] **T6 (P2, human: ~45min / CC: ~5min)** — slug — NFKD transliteration + empty-result fallback `project-<short-id>` (§4 edge case)
  - Surfaced by: Section 4 — non-ASCII title could generate empty slug
  - Files: slug util (validation module), unit tests (unicode, empty, dup)
  - Verify: "日本語" and "" titles both produce valid unique slugs
- [ ] **T7 (P1, human: ~8h / CC: ~90min)** — build-out — Execute amended plan body Phases 0–3
  - Surfaced by: retained scope (D1, D2–D7 deferrals shape the phase)
  - Files: all files named in the amended plan body
  - Verify: `npm run verify` green + fidelity gate + live smoke checklist
- [ ] **T8 (P2, human: ~15min / CC: ~2min)** — git — Commit the stacked uncommitted work in separate conventional commits before Phase 0
  - Surfaced by: Section 9 — mixed-workstream tree makes the /admin diff unreviewable
  - Files: (staging area only)
  - Verify: `git status` shows one logical change per commit; /admin work starts clean

_No new tasks from Sections 5, 6, 7, 8, 10._

**Task JSONL:** not persisted — `jq` is not installed in this environment
(warn: install `jq` for `/autoplan` aggregation; markdown tasks above are the
authoritative task output).

## Completion Summary

```
  +====================================================================+
  |            MEGA PLAN REVIEW — COMPLETION SUMMARY                   |
  +====================================================================+
  | Mode selected        | SCOPE REDUCTION                             |
  | System Audit         | Large uncommitted Drizzle→Supabase tree +  |
  |                      | /login feature in working tree; no CI; no  |
  |                      | error/loading surfaces anywhere; no TODOs  |
  | Step 0               | D1 → A) SCOPE REDUCTION (~50 files > 15);  |
  |                      | base branch main, no stashes, clean src    |
  | Section 1  (Arch)    | 3 issues found (F1, F2, F3) → D8, D9, D10  |
  | Section 2  (Errors)  | 19 error paths mapped, 1 gap (resolved D8) |
  | Section 3  (Security)| 1 issue found (F4), 0 High severity → D11  |
  | Section 4  (Data/UX) | 13 edge cases mapped, 1 flagged (fix set)  |
  | Section 5  (Quality) | 0 issues found                              |
  | Section 6  (Tests)   | Diagram produced, 0 gaps                   |
  | Section 7  (Perf)    | 0 issues found                              |
  | Section 8  (Observ)  | 0 gaps found (2 platform N/A accepted)     |
  | Section 9  (Deploy)  | 1 risk flagged (stacked uncommitted work)  |
  | Section 10 (Future)  | Reversibility: 5/5, debt items: 6          |
  | Section 11 (Design)  | 1 issue (F5) → D12                         |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (6 items deferred, 0 rejected)     |
  | What already exists  | written (10 assets reused)                 |
  | Dream state delta    | written                                     |
  | Error/rescue registry| 19 rows, 0 CRITICAL GAPS                    |
  | Failure modes        | 19 total, 0 CRITICAL GAPS                   |
  | TODOS.md updates     | 6 items proposed (6 accepted, 0 skipped)    |
  | Scope proposals      | 0 proposed, 0 accepted (REDUCTION mode)     |
  | CEO plan             | written (this working plan, persisted)      |
  | Outside voice        | codex — unavailable (not_installed;         |
  |                      | native fallback capabilities absent)        |
  | Lake Score           | N/A (0 scored options offered)              |
  | Diagrams produced    | 6 (architecture, data flow, state machine,  |
  |                      | error flow, deployment, rollback)           |
  | Stale diagrams found | 0                                           |
  | Unresolved decisions | 0 (listed below)                            |
  +====================================================================+
```

## Unresolved Decisions

None. All 12 ledger rows are answered (D1 approved; D2–D7 deferred to
TODOS.md; D8–D12 approved). No question was left unanswered.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 1 | CLEAR (not persisted) | 0 proposals, 0 accepted, 6 deferred |
| Outside Review | default-on (this review) | Independent 2nd opinion | 1 | UNAVAILABLE | no completed external review |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 0 | — | — |
| Design Review | `/plan-design-review` | UI/UX gaps | 0 | — | — |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** codex · plan-review phase · **unavailable** — codex CLI not installed (`npm install -g @openai/codex` to enable); native fallback capabilities (TaskOutput/TaskStop/`Plan` subagent) absent in this session; no completed external review. Attempt record persisted: `status=unavailable, source=none, outside_status=unavailable`.
- **VERDICT:** CEO CLEARED — eng review required

NO UNRESOLVED DECISIONS
