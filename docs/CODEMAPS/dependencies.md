# Dependencies

<!-- Generated: 2026-10-10 | Files scanned: 216 | Token estimate: ~167 -->

## External Services
- **Supabase** — Postgres + Auth + Storage, RLS; `@supabase/ssr` (server/cookies) + `supabase-js`
- **SMTP** — nodemailer outbound email for the contact form (`src/app/actions/contact.ts`)
- **Vercel** — hosting (`vercel.json`, `next build`), `@vercel/analytics`

## Runtime Libraries
- next ^16.4 · react 19.3 · react-dom 19.3
- Motion: gsap 3.15 (ScrollTrigger) · framer-motion 14 · lenis ^1.3 (smooth scroll)
- Supabase: @supabase/ssr 0.12.7 · @supabase/supabase-js 2.117
- zod 4.6.5 (login, contact, content schemas)
- nodemailer ^10 (+ @types/nodemailer)
- @electric-sql/pglite 0.5.8 — in-memory Postgres for integration tests
- @vercel/analytics ^2

## Dev / Tooling
- typescript 5.9 · eslint ^10 + eslint-config-next · tailwindcss 4.3 + @tailwindcss/postcss
- vitest 5 (unit/integration) · @playwright/test 1.63 + pixelmatch + pngjs (fidelity gate)
- supabase CLI 2.120 (`db:push`) · tsx 4 (script runner)

## Asset / Build Inputs
- Legacy stylesheet: concatenated from `public/_oldnext/static/css/main-styles.css` + `reference/index.html` → `src/app/globals.css` (generated — edit `scripts/build-legacy-css.mjs`)
- Images: `public/assets/images/*` (hero `homepage.jpg`, closer `letshappen.webp`, `logo.webp`, …)
- `reference/` + `public/_oldnext/` — read-only recovery inputs
- Agent docs: `node_modules/next/dist/docs` (Next 16 breaking changes)