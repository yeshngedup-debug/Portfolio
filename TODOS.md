# TODOS

## Portfolio CMS — deferred from Plan 2 (/admin phase)

### Media pipeline (storage bucket + upload + library)

**What:** Supabase Storage bucket migration, session-guarded upload pipeline (MIME allowlist, magic-byte sniff, sharp variants thumb/card/full webp+avif, 24px blur placeholder), and the media library screen (grid, upload, alt editing, "used by N" delete guard).

**Why:** Without it, images cannot be uploaded or changed from the admin; project cover-image picking is limited to already-seeded media rows.

**Context:** Deferred from the Plan 2 /admin phase by CEO review decision D6 (2026-10-07) — it was the only item introducing a new infrastructure surface (storage bucket + object policies) and binary file handling, with the highest failure-mode count. The `media` table, RLS policies and seeded rows already exist and render fine. Start with the storage migration + `is_admin()`-gated object policies, then the upload action, then the library screen. Design spec: `docs/superpowers/specs/2026-10-04-portfolio-cms-design.md` §7.

**Effort:** L
**Priority:** P1
**Depends on:** Plan 2 retained slice (guard + admin layout + writers infra)

### Services CRUD screen

**What:** Admin list + form for the three service cards (index label, title, description, tags, visibility, reorder).

**Why:** Service copy is currently frozen at seed content; editing it needs a deploy.

**Context:** Deferred by CEO review decision D3 (2026-10-07). Table, RLS policies and public reader already exist — only the screen is missing. Build as a pattern-repeat of the retained Settings/Projects screens.

**Effort:** S
**Priority:** P2
**Depends on:** Plan 2 retained slice (Settings/Projects screen pattern)

### Skills CRUD screen (groups + nested items)

**What:** Admin screen for skill groups and their nested skill items — add, rename, reorder, delete with cascade confirmation.

**Why:** Skills sections are frozen at seed content.

**Context:** Deferred by CEO review decision D5 (2026-10-07) as the highest-complexity screen in M4 (nested CRUD, two tables, cascade deletes, two-level reordering) — deserved its own reviewed slice rather than a tail slot in a large phase. `skill_groups` → `skills` FK cascades are already in the migration.

**Effort:** M
**Priority:** P2
**Depends on:** Plan 2 retained slice (Settings/Projects screen pattern)

### Contact inbox + form cutover (coupled pair)

**What:** `/admin/messages` inbox screen (read/archive/delete, status filter) plus moving the public contact form off `mailto:` onto a security-definer RPC (`submit_contact_form`) with per-IP throttling, and the `contact_messages` insert path.

**Why:** Submissions currently live in the visitor's mail client and can be lost; the admin has no inbox.

**Context:** Deferred as one coupled unit by CEO review decision D7 (2026-10-07) — cutover without an inbox buries messages, inbox without cutover stays empty; also the only item adding a new unauthenticated public write surface, so it needs its own threat-model review. `contact_messages` table exists with admin-only RLS and deliberately no insert policy yet. Keep DOM unchanged to protect the fidelity baseline for the contact section.

**Effort:** M
**Priority:** P2
**Depends on:** Plan 2 retained slice (guard + admin layout)

### Dashboard screen

**What:** `/admin` landing screen with collection counts, recent messages and quick actions.

**Why:** No status overview when opening the admin; nav lands on Settings/Projects instead.

**Context:** Deferred by CEO review decision D2 (2026-10-07) — its recent-messages widget depends on the contact inbox, and counts duplicate what list screens show. Revisit once the inbox and at least three CRUD screens exist, when there is something to summarize.

**Effort:** S
**Priority:** P3
**Depends on:** Contact inbox (for the recent-messages widget)

### Socials CRUD screen

**What:** Admin list + form for footer social links (platform, label, URL, icon key, visibility, reorder).

**Why:** Footer links are frozen at seed values.

**Context:** Deferred by CEO review decision D4 (2026-10-07) — lowest-churn content on the site and a third repetition of the list+form pattern. Table, RLS and public reader already exist.

**Effort:** S
**Priority:** P3
**Depends on:** Plan 2 retained slice (Settings/Projects screen pattern)

## Completed
