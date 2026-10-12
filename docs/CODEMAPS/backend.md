# Backend

<!-- Generated: 2026-10-10 | Files scanned: 216 | Token estimate: ~242 -->

## Surface: Server Actions (no REST routes; Supabase REST used internally)

### Public
- `sendContactMessage(form)` → `src/app/actions/contact.ts` → validate (zod) → `checkRateLimit(ip)` → nodemailer + insert `contact_messages` (RLS insert policy).

### Auth
- `loginAction(form)` → `src/app/login/actions.ts` → zod `LoginSchema` → `supabase.auth.signInWithPassword` (rate-limited).
- `logoutAction()` → sign out.
- `requireAdmin()` → `src/app/admin/guard.ts` → session + admin membership → `{ userId, email }`.

### Admin CRUD (`src/app/admin/<resource>/actions.ts`)
| Resource | Actions |
|---|---|
| projects | create / update(id) / delete(id) |
| services | create / update(id) / delete(id) |
| skills | createSkillGroup / updateSkillGroup(id) / deleteSkillGroup(id) |
| socials | create / update(id) / delete(id) |
| settings | updateSettings |
| messages | updateMessageStatus(id) / deleteMessage(id) |
| media | uploadMedia (Storage) |

## Helpers / Middleware
- `src/proxy.ts` — session-cookie refresh (matcher `/admin/:path*`, `/login`).
- `src/lib/rate-limit.ts` — in-memory Map, 5 attempts / 15 min (per-process, resets on deploy).
- `src/lib/action-result.ts` — `ok/fail` result envelope for actions.
- `src/lib/slug.ts` — `slugify` for project URLs.
- `src/lib/supabase/` — `server.ts` (cookie client), `public.ts`, `env.ts`, `database.types.ts` (generated).

## Content Readers (DB → types, currently NOT consumed by any page)
- `src/server/content/settings.ts` → `getSiteSettings`
- `src/server/content/projects.ts` → `getPublishedProjects` / `getProjectBySlug` / `getAllProjects` / `getSitemapProjects`
- `src/server/content/services.ts` → `getVisibleServices`
- `src/server/content/skills.ts` → `getSkillGroups`
- `src/server/content/socials.ts` → `getVisibleSocialLinks`
- `src/server/content/types.ts` — zod schemas + `toXyz(row)` row mappers
- `src/server/content/seed-sql.ts` / `seed-data.ts` — seed migration generator (`npm run db:seed-sql`)

## Security Model
- CSP + security headers in `next.config.ts` (`headers()`).
- RLS is the final word on every query; admin actions re-check `requireAdmin`.
- Contact insert guarded by `20261009120000_contact_insert_policy.sql`.