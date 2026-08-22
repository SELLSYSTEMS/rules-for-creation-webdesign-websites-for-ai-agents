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
4. Lock internationalization, script/font coverage, RTL behavior, technical SEO, structured data, and asset provenance requirements.
5. Build the system: tokens, components, breakpoints, states, and reusable patterns.
6. Implement sections with mobile-first responsive behavior.
7. Run visual QA across required viewports.
8. Run accessibility, console, route, form, discoverability, and production-path checks.
9. Report remaining risks honestly.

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
## From-scratch premium workflow requirement

When creating a new website from zero, the agent must not jump straight into implementation. The required path is:

1. Define the business goal, audience, offer, conversion action, constraints, and launch environment.
2. Complete reference research with a matrix: patterns, proof structures, layout grammar, CTA strategy, accessibility risks, mobile risks, and do-not-copy notes.
3. Choose a concrete design direction before coding. A direction must specify typography, color behavior, layout rhythm, motion, imagery, proof treatment, and what cheap patterns are banned.
4. Build the component inventory before implementation. Every interactive element needs default, hover, focus-visible, active, disabled, loading, error, success, empty, long-content, mobile, and reduced-motion handling where applicable.
5. Write page copy as a conversion system: headline, proof, objection handling, primary CTA, secondary CTA, microcopy, and form feedback.
6. Implement mobile-first, then inspect 320, 390, 768, 1366, and 1920 widths with real browser screenshots.
7. Run accessibility, console, overflow, route, form, and production smoke checks before claiming readiness.
8. Score the result using the visual scoring rubric. Anything below release threshold is unfinished work, not a production-ready result.
9. If the design feels cheap or broken, use the recovery protocols. Do not keep making small random CSS tweaks without diagnosing the root cause.
10. Produce a handoff that lets a future agent continue without reading the entire conversation history.

Use `docs/10-from-scratch-website-playbook.md` as the execution plan and `docs/20-requirements-coverage-map.md` as the proof that required future-agent knowledge is covered.

## Claiming production readiness

An agent may only say a website is production-ready when all of these are true:

- The master checklist in `checklists/from-scratch-master-checklist.md` is complete.
- The visual score is at or above the threshold in `docs/17-visual-scoring-examples.md`.
- Mobile screenshots at 320 and 390 have no hidden text, horizontal overflow, clipped CTAs, or unreadable controls.
- Primary buttons and links pass visible contrast checks in all states.
- Forms have visible labels, useful errors, success states, keyboard operation, and verified API behavior where applicable.
- Browser QA has no console errors, failed critical requests, broken primary routes, or accessibility blockers.
- Public repo safety checks confirm there are no secrets, private URLs, credentials, local-only assumptions, or client-identifying private data.
- Required languages render with correct script coverage and directionality.
- Search metadata, canonical behavior, structured data, and crawlable page meaning are verified where the project is public.
- Generated and third-party assets have a recorded source, usage basis, dimensions, and optimization result.

## Signature motion, internationalization, and discoverability

Before approving a new public website, follow `docs/23-signature-motion-i18n-seo-and-asset-provenance.md`.

- Choose one signature visual moment tied to the product or story. Do not assemble a trend-effects catalogue.
- Respect `prefers-reduced-motion`; essential information and actions must remain available without animation.
- Define supported languages, scripts, font fallbacks, directionality, and long-text behavior before implementation.
- Keep important page meaning in semantic, crawlable HTML rather than images, canvas, or video alone.
- Verify titles, descriptions, canonical URLs, robots behavior, social metadata, sitemap coverage where applicable, and valid structured data.
- Treat `llms.txt` as optional supporting documentation, never as a substitute for crawlable content or established search controls.
- Record provenance and rights for generated, licensed, commissioned, and supplied assets.

## State-complete release contract

Before approving a website or redesign, follow docs/21-state-cascade-and-analytics-release-contract.md and checklists/state-complete-release-checklist.md.

Non-negotiable agent rules:

- Treat a route and a rendered state as different test dimensions.
- Test query, hash, error, success, long-content, keyboard, consent, and network states.
- Give each component one visual owner and assert forbidden class combinations.
- Test computed styles after the final cascade.
- Preserve the analytics and advertising manifest before editing conversion UI.
- Keep CSS responsible for responsive layout.
- Do not mix UI changes with TLS, DNS, CDN, proxy, certificate, or web-server work.
- Store raw evidence in files and checkpoint before context exhaustion.
