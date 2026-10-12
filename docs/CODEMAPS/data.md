# Data

<!-- Generated: 2026-10-10 | Files scanned: 216 | Token estimate: ~204 -->

## Database: Supabase Postgres (RLS-enforced)

## Tables (`20261007120000_init_content.sql`)
- `admins` — maps `auth.users` → admin membership (via `private.is_admin`)
- `site_settings` — key/value site-wide config
- `services` — title, description, visible flag
- `projects` — slug, title, description, image_url, published, ordering
- `skill_groups` — name, order; `skills` — `skill_group_id` FK, name
- `social_links` — label, url (URLs fixed by `20261008130000_fix_social_urls.sql`)
- `contact_messages` — name, email, message, status, created_at (insert path `20261008120000` + policy `20261009120000`)
- `media` — storage asset registry (public bucket)

## Relationships
```
auth.users 1—1 admins (private.is_admin)
skill_groups 1—N skills
services / projects / social_links / site_settings / contact_messages — standalone
```

## Migration History (apply via `npm run db:push`)
| # | Migration | Purpose |
|---|---|---|
| 1 | 20261007120000_init_content.sql | schema + RLS |
| 2 | 20261007120100_seed_content.sql | seed — **generated** by `scripts/generate-seed-migration.ts` ← `src/server/content/seed-data.ts` |
| 3 | 20261007130000_private_is_admin.sql | admin membership check |
| 4 | 20261008120000_contact_insert.sql | contact insert plumbing |
| 5 | 20261008130000_fix_social_urls.sql | corrected social URLs |
| 6 | 20261009120000_contact_insert_policy.sql | RLS policy: anonymous contact inserts |

## Access Policy (RLS)
- **Anonymous** — read published services/projects/skill groups/socials; INSERT `contact_messages` only
- **Authenticated admin** (`private.is_admin`) — full CRUD + Storage uploads via admin actions

## Test Safety
- `tests/integration/rls.test.ts` runs the **real migrations** against in-memory PGlite (isolated per worker)