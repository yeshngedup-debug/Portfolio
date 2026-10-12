# Frontend

<!-- Generated: 2026-10-10 | Files scanned: 216 | Token estimate: ~263 -->

## Page Tree (Next.js App Router)
- `/` → `src/app/(site)/page.tsx` → `HomePage` (client)
- `/admin` → guarded by `src/app/admin/guard.ts` (via `admin/layout.tsx`)
  - `/admin` dashboard · `/admin/messages` · `/admin/media`
  - `/admin/projects` · `/admin/projects/new` · `/admin/projects/[id]`
  - `/admin/services` · `/admin/services/new` · `/admin/services/[id]`
  - `/admin/skills` · `/admin/skills/new` · `/admin/skills/[id]`
  - `/admin/socials` · `/admin/socials/new` · `/admin/socials/[id]`
  - `/admin/settings`
- `/login` → `src/app/login/page.tsx` (`LoginForm` / `SessionPanel`, motion variants)
- Error/404 boundaries: `(site)/error.tsx` `not-found.tsx` · `admin/error.tsx` · `login/error.tsx`

## HomePage Tree (port of the recovered chunk, `K` component)
```
HomePage
 ├─ Header (menu) 
 ├─ Hero (gsap scrub ref; RisingLines canvas bg; ArrowButton CTA; availability stamp)
 ├─ main#main  ← hero scrub ScrollTrigger container
 │  ├─ ServicesSection → ServicesCards (marquee rows)
 │  ├─ WorksSection (project list — hardcoded)
 │  ├─ AboutSection (gsap timeline; SKILL_GROUPS constant)
 │  └─ CloserSection → ContactForm ('use client', local validation)
 └─ Footer (live clock, menu + socials)
```

## FX Primitives
- `src/components/fx/` — arrow-button, char-reveal, custom-cursor, intro-overlay, lenis, link-with-arrow, menu-button, reveal, scramble-text, word-reveal, `RisingLines` (re-export)
- `src/components/originkit/ui/risinglines.tsx` — vendored canvas particle system (seeded RNG, DPR-capped, reduced-motion freeze)

## Motion / State Flow
- **gsap ScrollTrigger** — hero scrub + section reveals (services, about, closer)
- **framer-motion** — `useInView`/`AnimatePresence` micro-reveals (CharReveal, WordReveal)
- **lenis** smooth scroll (`fx/lenis.tsx`)
- **Forms** — `useActionState` + server actions: login, contact, all admin CRUD
- **Reduced motion** — `prefers-reduced-motion` freezes hero canvas + scrub

## Content Model (public site)
- Content hardcoded per chunk inside section components (e.g. `about-section.tsx` SKILL_GROUPS; works list in `works-section.tsx`)
- DB content readers (`src/server/content/`) exist but are **not wired to any page yet**