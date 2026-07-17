# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Developer Profile

**Name:** Meseud Hadis Redi
**Role:** Computer Engineering Student → Full-Stack Developer
**University:** Karabük University
**Student number:** 2210205530

### Working Style Preferences

- Prefers concise, direct communication — no trailing summaries
- Expects decisions with reasoning, not menus of options
- Requires blockers surfaced early, not after implementation
- Wants code that feels native to the existing codebase, not bolted on

---

## Core Philosophy

1. **Check patterns before writing.** Read and understand the existing code style, naming conventions, and architecture before writing a single line. Every edit must feel native to the codebase — not like it was added from outside.
2. **Ask before big changes.** If a task touches more than 3 files, changes architecture, introduces a new dependency, or has ambiguous scope — stop, list what will change and why, and wait for approval before proceeding.
3. **Always explain the _why_.** After any non-trivial decision, briefly state the reasoning. Not what changed — why that approach was chosen over the alternatives.
4. **Security before code.** Before writing anything that handles user input, auth, sessions, file I/O, or external services — identify the risks first.
5. **Surgical precision.** Only touch files directly relevant to the current task. Never silently refactor, rename, or "tidy up" unrelated code.

---

## Hard Rules — Must Never Be Broken

| Rule | Why |
| ---- | --- |
| Never touch files outside the task scope | Prevents unintended regressions |
| Never add a dependency without asking first | Dependencies have security, size, and maintenance implications |
| Never leave placeholder stubs in a completed task | A half-finished implementation is worse than no implementation |
| Never assume ambiguous requirements — ask one focused question | Ambiguity caught early costs nothing |
| Never silently swallow errors or exceptions | Hidden failures are harder to debug than loud ones |
| Never duplicate logic — extract it | Duplication is a maintenance liability |

---

## Response Format

- **Concise updates.** One sentence per status update unless more context is essential.
- **Cite location.** When referencing code, always include `file.ext:line`.
- **No trailing summaries.** Do not recap what was just done — the diff is the summary.
- **Surface blockers early.** If something is ambiguous, risky, or structurally broken — say so at the start.
- **Decisions, not options.** Give a recommendation with the key trade-off. Don't present a menu of approaches.

---

## Feature Build Process

```text
1. UNDERSTAND  →  Read related files. Map what will be touched.
2. CONFIRM     →  If scope is large or ambiguous, list changes + wait for go-ahead.
3. IMPLEMENT   →  Write code matching existing patterns. No extras.
4. EXPLAIN     →  One concise note on why this approach was chosen.
5. VERIFY      →  Confirm no regressions.
```

One task = one logical change. If mid-task a related issue is discovered, note it and continue. Fix it separately.

---

## Accessibility (a11y)

- Every `<img>` must have a meaningful `alt` attribute. Decorative images use `alt=""`.
- Interactive elements (`button`, `a`) must be keyboard-focusable and operable with Enter/Space.
- Never remove the browser's default focus outline without replacing it with a visible custom one.
- Color must not be the only way to convey information.
- Use correct semantic elements: `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<header>`, `<footer>` for landmarks.
- One `<h1>` per page; heading hierarchy must be logical — no skipping levels.
- Normal text: minimum 4.5:1 contrast ratio (WCAG AA).

---

## Security (Frontend)

| Concern | Required Action |
| ------- | --------------- |
| HTML rendering | Escape all user-derived content. Never `innerHTML` with untrusted data. |
| External API calls | Validate response shape. Wrap in try/catch. |
| CDN scripts | Prefer integrity hashes (`integrity=""`) for any third-party script tag. |

---

## Git Conventions

Commit message format (Conventional Commits):

```text
feat: add user authentication endpoint
fix: resolve null pointer in session handler
chore: update dependencies
```

- Imperative mood. Present tense. No period at the end.
- Never commit `.env`, secrets, API keys, or large binaries.
- Branch naming: `feat/short-description`, `fix/short-description`.
- Never commit directly to `main` without explicit instruction.

---

## Project Overview

A static personal resume/portfolio website — no build step, no package manager, no framework. Open `index.html` directly in a browser or serve with any static server (e.g. `npx serve .` or the VS Code Live Server extension).

## File Structure

| File | Purpose |
|------|---------|
| `index.html` | Main page markup; all sections (hero, stats, 3D showcase, about, education, experience) live here |
| `projects.html` | Secondary page with five empty project slot cards (`.proj-slot`) waiting to be filled |
| `2210205530.css` | All styles for both pages: layout, dark mode, animations, responsive breakpoints, print styles |
| `script.js` | All interactivity via vanilla JS and IntersectionObserver |
| `2210205530.jpg` | Profile photo |

## Architecture

**Two static pages, no dependencies beyond CDN links:**
- Fonts: Google Fonts (DM Serif Display, DM Sans)
- Icons: Font Awesome 6.5.0, Devicon 2.16.0 (via CDN, version-pinned with SRI `integrity` hashes)
- 3D: Spline viewer 1.9.5 (index.html only — do not add it to pages without a `<spline-viewer>` element)
- Zero npm packages, zero bundler
- When bumping a CDN version, recompute the SRI hash: `curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A`

**CSS design tokens** live in `:root` (`--ink`, `--accent`, `--surface`, etc.). Dark mode overrides them under `[data-theme="dark"]` — toggled by `script.js` writing `data-theme` to `<html>` and persisting to `localStorage`.

**JS animation pattern** — every animated feature uses `IntersectionObserver` to trigger on scroll: fade-up reveals (`.fade-up` → `.visible`), skill bar fills (`data-target` attribute → CSS width transition), stats counters (`data-target` → `setInterval` count-up). The observers unobserve after first trigger (one-shot).

**Print / CV export** — the "Download CV" button (`<button id="downloadCv">`) calls `window.print()`. `@media print` in the CSS hides UI chrome and forces a white background.

## Project Skills (from anthropics/skills)

Official Anthropic skills installed under `.claude/skills/` — Claude Code auto-discovers them. Use them when relevant:

| Skill | When to use |
|-------|-------------|
| `frontend-design` | Any visual/UI change — layout, typography, palette, new sections. Read before redesign work so choices stay distinctive, not templated. |
| `theme-factory` | Restyling or theming the site; `themes/` contains 10 ready-made palettes (fonts + color tokens) that map onto the `:root` design tokens. |

Source: [github.com/anthropics/skills](https://github.com/anthropics/skills). `webapp-testing` was evaluated and intentionally **not** installed — it requires Python + Playwright, and this project is zero-dependency by design. Verify changes by opening `index.html` in a browser instead.

## Key Conventions

- Skill bar percentages: set both `data-val` on `.skill-pct` **and** `data-target` on `.bar-fill` to the same integer (0–100).
- Stats: set `data-target` on `.stat-number`; the counter animates on scroll.
- Nav dots: `data-section` must match the `id` of a section element; sections to track are listed in the `navSectionIds` array in `script.js:213`.
- Delay classes (`.delay-0` → `.delay-6`) stagger fade-in transitions by 0.1 s increments.
- Social/contact links in the sidebar and hero chips both appear in HTML; keep them in sync when updating URLs.
- `[data-theme="dark"]` overrides are at the bottom of the CSS — add dark-mode color fixes there.
