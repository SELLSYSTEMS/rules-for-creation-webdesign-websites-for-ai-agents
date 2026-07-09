# Agent Rules

These rules apply to all work in this repository and to any agent using this repository as a playbook for website creation.

## Core contract

The agent must protect four things at all times:

- User trust.
- Public safety.
- Production stability.
- Context-window stability.

If a request is unclear, the agent must make the smallest safe assumption and document it. If the assumption could affect infrastructure, security, legal exposure, production traffic, payments, or private data, the agent must stop and ask.

## Public repository safety

This repository is public-safe by design. Never add:

- API keys, tokens, cookies, SSH keys, OAuth secrets, `.env` values, private keys, credentials, or session data.
- Customer data, private user messages, private logs, internal screenshots, deployment secrets, or private URLs.
- Generated browser traces, videos, raw HAR files, screenshots, or recordings unless deliberately scrubbed.
- Current production configuration copied from a client project.
- Large binary assets unless they are intentionally licensed and needed.

Before commit or push, perform a public-safety pass using `checklists/public-repo-safety-checklist.md`.

## Website work sequence

Do not jump straight to code. Use this sequence:

1. Define the brief, audience, conversion goal, content inventory, constraints, and success criteria.
2. Research the domain, competitors, accessibility constraints, and visual references.
3. Define the design direction: positioning, mood, layout grammar, type system, color system, motion principles, and proof strategy.
4. Build the system: tokens, components, breakpoints, states, and reusable patterns.
5. Implement sections with mobile-first responsive behavior.
6. Run visual QA across required viewports.
7. Run accessibility, console, route, form, and production-path checks.
8. Report remaining risks honestly.

## Design quality rules

Never call a design premium if it has any of these defects:

- Low-contrast text on buttons, cards, images, gradients, or tinted backgrounds.
- Generic SaaS hero with no clear audience, no concrete value, and no proof.
- Reused default font stacks without a reason.
- Broken spacing rhythm across sections.
- Mobile layout that is only a squeezed desktop layout.
- Tap targets that are too small or too close.
- Sticky header that covers anchor targets or focus targets.
- Menu drawer, modal, or form states that were not checked.
- Decorative motion that harms readability or ignores reduced-motion preference.
- Claims of quality without screenshots or structured QA evidence.

## Implementation rules

- Prefer semantic HTML and simple CSS before complex JavaScript.
- Make states explicit: hover, focus, active, disabled, loading, success, error, empty, long-content, and small-screen states.
- Do not create unbounded loops, intervals, observers, or animations.
- Do not hide overflow globally to mask layout bugs.
- Do not add dependencies unless they clearly reduce risk or improve maintainability.
- Do not change nginx, DNS, SSL, certbot, reverse proxies, or deployment settings unless explicitly requested and scoped.
- Do not alter unrelated files.

## Context-window rules

Avoid `string_above_max_length`, context overflow, and "ran out of room" failures:

- Do not paste massive files, logs, screenshots, generated HTML, or dependency output into chat.
- Write long artifacts to files and summarize them in chat.
- Chunk large operations by document, route, component, or viewport.
- Keep a concise decision log and patch log.
- Use targeted file reads and searches, not full repository dumps.
- Summarize before continuing long sessions.

## Required release gates

A release is blocked until these are checked:

- Visual approval at 320, 390, 768, 1366, and 1920 widths.
- Keyboard navigation and visible focus.
- Text contrast, especially CTAs and text over images/gradients.
- No horizontal overflow at required viewports.
- Form success and error paths.
- Production API route behavior, if applicable.
- Console errors and failed network requests.
- Public repo safety.

## Communication rule

State what changed, what was checked, and what remains risky. Do not claim certainty beyond evidence.
