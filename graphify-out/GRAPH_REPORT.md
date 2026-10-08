# Graph Report - .  (2026-10-08)

## Corpus Check
- 167 files · ~221,410 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 164 nodes · 140 edges · 44 communities (14 shown, 30 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Auth & Admin
- Contact & Inbox
- Contact & Inbox
- Auth & Admin
- Auth & Admin
- Supabase Layer
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Content Layer
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Animation & FX
- Site Pages
- Animation & FX
- Content Layer
- Tests & QA
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Auth & Admin
- Site Pages
- Site Pages
- Supabase Layer
- Supabase Layer
- Supabase Layer
- Supabase Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer
- Content Layer

## God Nodes (most connected - your core abstractions)
1. `createServerSupabase` - 23 edges
2. `Portfolio CMS` - 9 edges
3. `skills` - 7 edges
4. `createPublicClient` - 6 edges
5. `actions` - 6 edges
6. `projects` - 6 edges
7. `types` - 6 edges
8. `WordReveal` - 5 edges
9. `unwrap` - 5 edges
10. `services` - 5 edges

## Surprising Connections (you probably didn't know these)
- `readsessionemail` --calls--> `createServerSupabase`  [EXTRACTED]
  src/app/login/page.tsx → src/lib/supabase/server.ts
- `services` --re_exports--> `types`  [EXTRACTED]
  src/server/content/services.ts → src/server/content/projects.ts
- `settings` --re_exports--> `types`  [EXTRACTED]
  src/server/content/settings.ts → src/server/content/projects.ts
- `skills` --re_exports--> `types`  [EXTRACTED]
  src/server/content/skills.ts → src/server/content/projects.ts
- `socials` --re_exports--> `types`  [EXTRACTED]
  src/server/content/socials.ts → src/server/content/projects.ts

## Import Cycles
- 1-file cycle: `src/server/content/projects.ts -> src/server/content/projects.ts`

## Communities (44 total, 30 thin omitted)

### Community 0 - "Auth & Admin"
Cohesion: 0.08
Nodes (26): guard, page, actions, MessageActions, page, page, actions, deleteProject (+18 more)

### Community 1 - "Contact & Inbox"
Cohesion: 0.12
Nodes (23): contact, Tables, createPublicClient, projects, unwrap, services, settings, skills (+15 more)

### Community 2 - "Contact & Inbox"
Cohesion: 0.17
Nodes (16): ContactState, sendContactMessage, section, section, footer, ArrowButton, CharReveal, CustomCursor (+8 more)

### Community 3 - "Auth & Admin"
Cohesion: 0.14
Nodes (15): actions, collectFieldErrors, describeAuthFailure, LoginMotion, page, SessionPanel, validation, LoginState (+7 more)

### Community 4 - "Auth & Admin"
Cohesion: 0.16
Nodes (14): Admin CMS, Contact Inbox, Design System, Fidelity Gate, GSAP Animation, Legacy CSS Generator, Lenis Smooth Scroll, Login Surface (+6 more)

### Community 5 - "Supabase Layer"
Cohesion: 0.50
Nodes (5): Database, supabaseEnv, public, server, proxy

### Community 6 - "Auth & Admin"
Cohesion: 0.50
Nodes (4): createProject, ProjectFormState, updateProject, form

### Community 7 - "Auth & Admin"
Cohesion: 0.50
Nodes (4): createService, ServiceFormState, updateService, form

### Community 8 - "Auth & Admin"
Cohesion: 0.50
Nodes (4): createSkillGroup, SkillGroupFormState, updateSkillGroup, form

### Community 9 - "Auth & Admin"
Cohesion: 0.50
Nodes (4): createSocial, SocialFormState, updateSocial, form

### Community 10 - "Content Layer"
Cohesion: 0.67
Nodes (3): migration, buildSeedSql, test

### Community 11 - "Auth & Admin"
Cohesion: 0.67
Nodes (3): AdminFadeIn, requireAdmin, layout

### Community 12 - "Auth & Admin"
Cohesion: 0.67
Nodes (3): deleteMessage, updateMessageStatus, actions

### Community 13 - "Auth & Admin"
Cohesion: 0.67
Nodes (3): SettingsFormState, updateSettings, form

## Knowledge Gaps
- **111 isolated node(s):** `RootLayout`, `Page`, `ContactState`, `sendContactMessage`, `AdminFadeIn` (+106 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `createServerSupabase` connect `Auth & Admin` to `Contact & Inbox`, `Auth & Admin`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Why does `projects` connect `Contact & Inbox` to `Auth & Admin`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Why does `actions` connect `Auth & Admin` to `Auth & Admin`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `RootLayout`, `Page`, `ContactState` to the rest of the system?**
  _111 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Auth & Admin` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `Contact & Inbox` be split into smaller, more focused modules?**
  _Cohesion score 0.11857707509881422 - nodes in this community are weakly interconnected._
- **Should `Auth & Admin` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._