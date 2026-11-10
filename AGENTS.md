# AGENTS.md — SAHILWEBAI

Operating instructions for any agent working in this repository. Read this file before changing code, copy, or configuration.

Existing preferences in `.commandcode/taste/` remain in force and are not replaced by this file.

## Brand identity

- **SAHILWEBAI** is the independent software engineering practice of **Sahil Swain**.
- Primary identity: **Java Backend Engineer**. Secondary identity: **Applied AI Builder** and technical storyteller.
- Audience: software development agencies, product studios, and B2B product teams with existing software.
- Primary offer: Java and Spring Boot backend engineering support (features, REST APIs, integrations, debugging, SQL, testing, documentation and handover).
- Secondary offer: deterministic spreadsheet and data-workflow automation.
- Voice: first person, direct, technically specific, evidence-led. No hype, no growth-marketing claims.

## Engineering principles

- Preserve the existing stack: Next.js App Router, React, TypeScript (strict), Tailwind v4, static export (`output: "export"`).
- No new dependencies without explicit approval. Prefer existing components, tokens, and utilities.
- Keep static-export compatibility, keyboard accessibility, and `prefers-reduced-motion` behaviour intact.
- Content lives in typed modules (`src/content/`, `content/*.json`). Never scatter copy across components.
- Project `truthLabel` and `notClaimed` fields are product features. Never remove or weaken them.
- Never invent clients, testimonials, metrics, revenue, certifications, availability, or deployments.

## Design principles

- Editorially restrained: dark-first, a single amber accent, existing grid motifs, type scale, and spacing system.
- Reuse `Section`, `Reveal`, and the design tokens in `src/app/globals.css`. No redesign without approval.
- Mobile-first. Any navigation or CTA change must cover both desktop and mobile.
- No decorative 3D, animation, or stock imagery added without an explicit request.
- Keep cards scannable; avoid long prose inside cards.

## Testing requirements

- Before any handover, all four must pass: `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.
- Unit tests live in `src/**/*.test.ts` (Vitest, node environment) and cover deterministic logic and content integrity.
- Playwright is for browser screenshots and visual regression only. Use **one worker**; the machine has 8 GB RAM.
- Do not commit failing or flaky snapshot baselines. Record known environment limitations instead of hiding them.
- Never claim a check passed unless it was actually executed and its output observed.

## Git safety rules

- Verify branch, HEAD, and working-tree status before any edit.
- Never reset, rebase, force-push, stash, or clean without explicit human approval.
- Never commit build artifacts (`.next`, `out`, `*.tsbuildinfo`) or secrets (`.env*`).
- Do not modify, prune, or delete the linked worktrees under `~/Projects/sahil-portfolio-public-*`.
- Stage explicit paths; never `git add -A` blindly.
- Leave work reviewable: no commits, pushes, merges, or deployments unless explicitly instructed.

## Human approval gates

STOP → REPORT → REQUEST APPROVAL before any of the following:

1. Installing dependencies or downloading browser binaries.
2. Changing the package manager or lockfile strategy.
3. Modifying client names, internal service identifiers, employment dates, or claim wording pending verification.
4. Visual redesigns, new sections, or new dependencies.
5. Any commit, push, merge, deploy, or destructive Git operation.
6. Resolving an ambiguity by guessing — report it and ask instead.

## Repository map

- `src/app/` — routes, metadata, static export entry points.
- `src/components/` — shared UI; `src/components/home/` for homepage sections.
- `src/content/` — typed copy and project data. `content/` — JSON registries.
- `src/lib/` — deterministic demo engines and their unit tests.
- `docs/design/`, `docs/architecture/`, `docs/qa/` — design notes, architecture records, QA and browser-capture evidence.
- `tests/e2e/` — Playwright specs (Chromium only, desktop and mobile projects).
