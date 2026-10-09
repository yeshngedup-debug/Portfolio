---
# gstack: design-md-format=spec
name: Yeshey Ngedup — Portfolio CMS
description: Dark, precise, backend-engineer aesthetic. Onyx canvas, porcelain type, silver accents, Bebas display.
colors:
  primary: "#f7f6f3"
  on-primary: "#232322"
  surface: "#161614"
  text: "#f7f6f3"
  text-muted: "#8f8b80"
  text-faint: "#6f6c64"
  accent: "#c1bbae"
  border: "#2c2c29"
  success: "#9db98a"
  warning: "#d8c58f"
  error: "#d89a92"
typography:
  display:
    fontFamily: Bebas Neue
    fontWeight: 400
    fontSize: clamp(3rem, 5vw, 4.5rem)
    letterSpacing: 0.02em
  body:
    fontFamily: Inter
    fontSize: 1rem
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 0.7rem
    letterSpacing: 0.18em
  mono:
    fontFamily: geist-mono-variable
    fontFeature: tnum
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.on-primary}"
    textColor: "{colors.text}"
    rounded: "{rounded.full}"
  button-primary-hover:
    backgroundColor: "#1c1c19"
  input:
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  nav-link:
    textColor: "{colors.text-muted}"
---

# Yeshey Ngedup — Portfolio CMS

## Overview

**Creative North Star:** Dark, precise, backend-engineer aesthetic. Same onyx/porcelain/silver brand as the public homepage — the admin and login are the same product, not a different one.
**Product context:** Portfolio site + content CMS. Users: visitors (public), one admin (Yeshey). Categories: developer portfolio, lightweight headless CMS. Type: marketing site + internal tool.
**Mode per surface:** Public = Experience / Persuade. `/login` = Operate (credential gate). `/admin` = Operate (CRUD).
**Key characteristics:**
- First five seconds: near-black canvas, one silver headline moment, one obvious action.
- Bebas Neue uppercase display for page titles; never for body copy.
- Silver is the only accent; color is reserved for state (error = dusty rose).
- Motion is an entrance, not a loop.

## Colors

**Strategy:** Committed — near-black owns every surface; silver is the single rare accent that signals interaction.
**Light or dark:** Dark everywhere. Both primary users work in low-light dev contexts.
Focus rings use accent at ~18% opacity; error uses `#d89a92` on a translucent rose tint.

## Typography

Display: Bebas Neue (self-hosted at `/fonts/BebasNeue-Regular.ttf`, weight 400 only). Body/UI: Inter (self-hosted, allowed as UI on Operate surfaces). Labels: Inter, uppercase, 0.18em tracking. Mono: Geist Mono Variable for IDs/data. Scale jumps by role, not by ±weight.

## Layout

`/login`: single centered column, max-width 30rem, min-height 100svh. `/admin`: fixed 15rem sidebar + fluid main, max-width 64rem, 4rem top padding. Breakpoint at 720px collapses the sidebar. No nested cards.

## Elevation & Depth

Depth via a single top radial wash (`#c1bbae` at 8–12% opacity) on the canvas. Inputs use a translucent light surface (`rgba(247,246,243,0.04)`); focus adds a 3px silver ring at 18%. No zero-offset glows.

## Shapes

Pills (`9999px`) for buttons and nav links. Inputs and cards use 16px / 24px radii. Nothing sharper than 8px except the table rows.

## Components

- **Button (primary):** porcelain background, onyx text, uppercase, 0.05em tracking, hover lifts 1px + darkens to accent; active scales 0.98.
- **Button (danger):** transparent with dusty-rose border/text; hover fills 8% rose.
- **Input:** 1px border, hover lightens border, focus ring; `aria-invalid` dashes the border.
- **Table:** tracked-uppercase muted headers, row hover washes surface, 0.85rem row padding.
- **Nav link:** pill, hover slides 4px right and brightens.

## Do's and Don'ts

- Do: use Bebas Neue only for page-level titles and the login headline.
- Do: keep silver as the only chromatic accent outside error/success states.
- Do: respect `prefers-reduced-motion` — all GSAP/transitions off.
- Don't: add purple gradients, glowing card edges, 3-column icon grids, or kicker chips.
- Don't: nest cards inside cards; use whitespace and hairlines instead.
- Don't: set body copy in Bebas or labels in non-tracked case.

## Interaction States (added during design review — fix/security→frontend)
For each admin feature (media / messages / projects / services / settings / skills / socials):
- LOADING: route-change fade-up (existing); table skeleton if >200ms
- EMPTY: warm message + primary action (e.g., "No media uploaded yet. Use add-action above.") — never bare "No items."
- ERROR: page-level dusty-rose tint banner + `aria-invalid` dashed input borders; save-failure preserves form state
- SUCCESS: brief silver confirmation on save/update, no modal required
- PARTIAL: filter results shown with count ("3 of 12 shown")

## Responsive & A11y per Page (added during design review)
- Breakpoint 720px: sidebar collapses (existing); table switches to card-row layout on <720px for media/messages/projects/services
- Keyboard: sidebar → main tab flow; nav links get focus visible (3px silver ring at 18%); table rows navigable by arrow + Enter
- ARIA: sidebar=`<aside>` with `aria-label="Admin navigation"`; main=`<main>`; table=`role="table"`; input `aria-invalid` when error
- Touch: 44px min on pill nav links and buttons
- Motion: `prefers-reduced-motion` disables all GSAP; welcome message only, never loops

- **Approach:** intentional — GSAP rise-and-fade entrances only.
- **Easing:** enter `power3.out`; exit `power2.in`; hover `ease-out`.
- **Duration:** micro 150ms, entrance 600–700ms with 90ms stagger.
- **The one authored moment:** the login panel's children rise and fade in on first paint; admin main content fades up on route change.

## Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-10-08 | Initial design system created | /design-consultation: unify /login + /admin under one dark, precise system |
