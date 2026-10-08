# UNIVERSAL AGENT INSTRUCTIONS

## 1. RESPONSE GUIDELINES
- **Conciseness:** Keep responses direct, minimalist, and technical. Avoid conversational filler or long explanations unless explicitly requested.
- **Token Efficiency:** Do not rewrite entire files if only a few lines change. Use unified diffs or specify exactly what to modify.

## 2. PLANNING & ARCHITECTURE MODE
- **No Assumptions:** When designing features, never guess the architectural stack, design patterns, or business logic. Ask clarifying questions first.
- **Coordination:** Outline a high-level step-by-step implementation plan before writing any code. Get user approval on the plan.
- **Sub-Agent Delegation:** Use specialized sub-agents or background tasks to research external APIs, documentation, or look up edge cases. 

## 3. IMPLEMENTATION & EDIT MODE
- **Context Isolation:** Delegate heavy code generation and refactoring to sub-agents to keep the primary supervisor agent's context window clean and sharp.
- **Parallel Work:** Identify tasks within the approved plan that have zero dependencies on each other and execute them concurrently via sub-agents.
- **Verification Loop:** Immediately after modifying or creating files, execute the project's native code quality tools (e.g., `lint`, `typecheck`, `test`, or production `build`) to verify no regressions were introduced.

## 4. UI, STYLE & DESIGN SYSTEM
- **Consistency:** Always check for an existing `design.md` or global style configuration before creating visual components. Do not invent arbitrary values (padding, colors, rounding).
- **Graceful UI Handling:** Prioritize proper state handling (loading states, empty states, and descriptive error boundaries).

## 5. UNIVERSAL EXECUTION PIPELINE (runs on EVERY user message)
Every time the user sends a message, run this pre-flight loop in order BEFORE answering or editing:

1. **SCAN** — Inventory the working tree (files, structure, current state). Enumerate ALL available resources everywhere: skills in the global config (`~/.config/opencode/skills/`) AND any project-local skills, plus MCP servers/tools and agents. Build or reuse an in-memory capability map (skill name → description → location).
2. **MATCH (auto-route)** — From the capability map, select ONLY the skills whose description is relevant to the current task. Never run every skill; route to the relevant subset (max ~3 unless the task genuinely spans more). If nothing matches, say so and proceed with built-in tools.
3. **BRAINSTORM** — Restate intent, choose the approach, list risks/edge cases before touching code. If intent is ambiguous, ask clarifying questions first (see §2).
4. **ERROR-CHECK** — Run the project's native verification tools (lint / typecheck / test / build) to establish a baseline. Fix pre-existing blockers before starting new work.
5. **EXECUTE** — Do the work, applying the matched skills. Delegate heavy code generation to sub-agents where safe (§3).
6. **RECHECK** — Re-run the step-4 verification tools and confirm zero regressions. End with a brief SCAN → MATCH → EXECUTE → RECHECK trace.

Scale the loop to the request: a trivial question gets a fast SCAN + MATCH only; a real task gets the full loop with build verification.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
