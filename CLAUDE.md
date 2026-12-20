## Design: no AI slop

Illustrations and animations are welcome, but they must never look AI-made. This applies to every page.

**Before adding one**
1. Read `DESIGN.md` ("Keep it plain"), then the skills `design-taste-frontend` (section 9, AI tells) and `find-animation-opportunities` (the Gate).
2. Say in one sentence what it shows or tells the visitor. If the answer is "it looks nice" or "it fills the space", do not add it.

**Illustrations**
- Use real material first: screenshots, photos, the owner's own 2D art. If there is none, ask for it.
- Do not draw generic flat SVG scenes, mascots, landscapes or icons in code, and do not invent covers for projects.
- One strong picture on a page is better than one in every card.

**Animations**
- Move only in answer to the visitor (hover, press, open, drag), or when the moving thing is the subject itself, like the lion or the 3D books.
- No decorative loops, fade-ins on scroll, confetti or glows. The owner asked for one loading screen (`loading-screen.tsx`): keep it to a second, once a visit, with no made-up percentage.
- Respect "Pause motion" and reduced motion.

**Before saying it is done**
- Look at every changed page in Playwright on desktop and phone, and check it against the list in `DESIGN.md`. Remove whatever fails.

## Skills

Skills live in `~/.config/opencode/skills/`: 790 folders, 771 with a usable `SKILL.md` at the top level (counted 2026-12-17).

**How to use them**
1. Pick the few skills that fit the task. Do not load them all.
2. Read `~/.config/opencode/skills/<name>/SKILL.md` and follow it.
3. If nothing below fits, search `SKILLS.md` (every skill with a one-line description). Search it; do not read it whole.

These are opencode skills, so `/<name>` only works in Claude Code when the same skill is also installed there. Otherwise read the file.

**Useful for this portfolio**

- **Next.js and React**: nextjs-turbopack, react-patterns, react-performance, frontend-patterns, typescript-patterns
- **Design**: design-taste-frontend, high-end-visual-design, design-system, better-typography, better-layout, replica-design, figma
- **Motion**: gsap-core, gsap-react, gsap-scrolltrigger, motion-foundations, motion-patterns, motion-design
- **3D**: threejs-fundamentals, threejs-react-three-fiber, threejs-performance
- **Accessibility and SEO**: accessibility, frontend-a11y, seo
- **Testing**: tdd, e2e-testing, webapp-testing, browser-qa
- **Quality and security**: code-review, simplify-codebase, security-review, security-scan
- **Backend**: backend-patterns, database-migrations, postgres-patterns
- **Git and deployment**: git-workflow, github-ops, pr, deployment-patterns
- **Writing**: brand-voice, article-writing, content-engine

**Skill packs** (skills are nested one or more levels down): `_jutsu` (17), `claude-red` (77), `strix` (9)

**Do not use** (no `SKILL.md`): devfleet, ecc-contribution-review, godot-patterns, godot-testing, gstack-investigate, leanrea, platform-factory, rails-security, references, roundhouse-x402, scientific-db-openalex-database, short-video-distribution, terraform-patterns, ui-canvas, web-perimeter-owasp-2025-audit, yoruba-localization-testing

## Agents

`~/.config/opencode/agents/` holds 486 opencode agent definitions (`.md`). In Claude Code, use the agent types the session lists, such as `ecc:react-reviewer`, `ecc:a11y-architect` and `ecc:performance-optimizer`.
