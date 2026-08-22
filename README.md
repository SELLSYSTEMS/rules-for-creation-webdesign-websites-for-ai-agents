# Rules for Creation Webdesign and Websites for AI Agents

A public ruleset for AI agents that design, build, test, and release websites. The goal is simple: prevent generic, broken, inaccessible, untested, unsafe, or context-breaking website work.

This repository is written for agents that must produce premium-quality web experiences under real constraints: limited context windows, public repository safety, responsive QA, accessibility requirements, production routes, and demanding design review.

## What this repository solves

AI agents often fail website work for predictable reasons:

- They start implementation before strategy, audience, and quality criteria are clear.
- They treat "premium" as gradients, shadows, and generic hero sections instead of strong concept, hierarchy, proof, usability, and finish.
- They check desktop only and miss 320px, 390px, tablet, large desktop, keyboard, focus, error states, forms, sticky headers, and contrast.
- They change infrastructure, SSL, DNS, redirects, or deployment settings without explicit scope.
- They paste too much raw output into chat and trigger context-window failures or `string_above_max_length` errors.
- They use public repositories carelessly and risk committing secrets, client details, logs, generated artifacts, or private URLs.

## Non-negotiable outcomes

An agent may not call a website "premium-ready" unless all of these are true:

- The concept is specific, differentiated, and tied to the audience and business goal.
- The visual system has deliberate typography, color, spacing, composition, imagery, iconography, and motion.
- The site works at 320, 390, 768, 1366, and 1920 CSS pixels without horizontal overflow or broken hierarchy.
- CTA text, button contrast, link states, focus states, forms, menus, cards, and section transitions are visually checked.
- Accessibility is evaluated with automated tools and human review against WCAG 2.2 AA intent.
- Core Web Vitals targets are protected: LCP at or below 2.5s, INP at or below 200ms, CLS at or below 0.1 at the 75th percentile.
- Production paths, redirects, API routes, and form submissions are checked in the intended environment.
- Public repository safety is checked before every commit or push.
- The agent keeps context usage under control and writes large artifacts to files instead of chat.

## How agents should use this repo

1. Read `AGENTS.md` first.
2. Use `templates/website-brief.md` to define the task before design or code.
3. Use `docs/01-agent-operating-model.md` to sequence work.
4. Use `docs/03-premium-webdesign-standard.md` before creating visuals.
5. Use `checklists/design-approval-checklist.md` and `checklists/responsive-accessibility-checklist.md` before claiming quality.
6. Use `checklists/production-release-gate.md` before release.
7. Use `docs/23-signature-motion-i18n-seo-and-asset-provenance.md` for modern motion, multilingual/RTL delivery, search and LLM discoverability, and visual-asset provenance.
8. Use `docs/08-context-budget-and-error-prevention.md` whenever the task is large.

## Repository map

- `AGENTS.md`: mandatory operating rules for AI agents.
- `docs/00-research-basis.md`: source-backed principles behind the rules.
- `docs/01-agent-operating-model.md`: end-to-end workflow from brief to release.
- `docs/02-brief-strategy-and-concept.md`: strategy and concept rules.
- `docs/03-premium-webdesign-standard.md`: visual quality standard.
- `docs/04-responsive-ux-and-accessibility.md`: responsive and accessibility rules.
- `docs/05-implementation-quality-rules.md`: code and implementation rules.
- `docs/06-visual-qa-and-release-gates.md`: visual QA and release gates.
- `docs/07-public-repo-safety.md`: public repository safety rules.
- `docs/08-context-budget-and-error-prevention.md`: context, token, and tool-payload safety.
- `docs/09-anti-patterns-and-failure-modes.md`: common mistakes and prevention.
- `docs/23-signature-motion-i18n-seo-and-asset-provenance.md`: signature motion, reduced motion, localization/RTL, technical SEO, LLM-readable content, and asset provenance.
- `checklists/`: pass/fail checklists for design, accessibility, release, and public safety.
- `templates/`: reusable brief, plan, audit, and release report templates.

## Quality standard in one sentence

Premium website work is not decoration. It is a deliberate, tested, accessible, responsive, technically safe, business-aligned experience with no known critical or obvious micro-detail defects.

## License

MIT. See `LICENSE`.
## From-scratch premium website workflow

If an agent starts with an empty project, it must use the v2 workflow in this order:

1. Read `AGENTS.md` and accept the operating contract.
2. Fill `templates/website-brief.md` and `templates/research-matrix.md` before writing UI code.
3. Use `docs/10-from-scratch-website-playbook.md` as the master phase plan.
4. Use `docs/11-research-matrix-and-reference-analysis.md` to study references without copying them.
5. Pick one primary and one backup direction from `docs/12-premium-design-direction-library.md`.
6. Build the component and state inventory with `docs/13-component-state-system.md` and `templates/component-state-inventory.md`.
7. Select the correct page archetype from `docs/14-page-archetypes.md`.
8. Write conversion copy with `docs/15-copywriting-and-conversion-rules.md`.
9. Run the visual, responsive, accessibility, route, form, and production smoke checks from `docs/16-playwright-qa-recipes.md`.
10. Score the result with `docs/17-visual-scoring-examples.md` and do not call it production-ready below the release threshold.
11. If anything fails, follow `docs/18-failure-recovery-protocols.md` instead of patching randomly.
12. Finish with `docs/19-agent-handoff-protocol.md` and `templates/agent-handoff.md`.

The coverage map in `docs/20-requirements-coverage-map.md` proves where each required future-agent capability is implemented.

## v2 documentation map

Core from-scratch creation:

- `docs/10-from-scratch-website-playbook.md` - phase-by-phase workflow from brief to launch.
- `docs/11-research-matrix-and-reference-analysis.md` - competitor/reference analysis method.
- `docs/12-premium-design-direction-library.md` - reusable high-taste visual directions.
- `docs/13-component-state-system.md` - required component states and failure checks.
- `docs/14-page-archetypes.md` - landing, portfolio, agency, SaaS, service, contact, and case-study structures.
- `docs/15-copywriting-and-conversion-rules.md` - headline, proof, CTA, and anti-generic copy rules.
- `docs/16-playwright-qa-recipes.md` - browser QA recipes for real rendered pages.
- `docs/17-visual-scoring-examples.md` - what 1/5, 3/5, and 5/5 quality means.
- `docs/18-failure-recovery-protocols.md` - recovery paths for cheap design, broken mobile, contrast, routes, forms, SSL, and context overflow.
- `docs/19-agent-handoff-protocol.md` - compact continuation protocol for future agents.
- `docs/20-requirements-coverage-map.md` - requirement-to-artifact evidence map.
- `docs/23-signature-motion-i18n-seo-and-asset-provenance.md` - modern visual signature, multilingual and RTL contract, technical SEO, LLM-readable content, and asset provenance.

Operational assets:

- `checklists/from-scratch-master-checklist.md` - master release gate for new websites.
- `templates/research-matrix.md` - research capture template.
- `templates/component-state-inventory.md` - component state inventory template.
- `templates/agent-handoff.md` - continuation template for context-safe restarts.
- `recipes/playwright/` - reusable Playwright examples for visual QA, axe accessibility, production smoke, and intake forms.

## State-complete visual and tracking QA

A default-route screenshot is not sufficient release evidence. The repository now includes a state, cascade, accessibility, analytics, and production-path contract:

- docs/21-state-cascade-and-analytics-release-contract.md
- checklists/state-complete-release-checklist.md
- recipes/playwright/state-contract-regression.spec.ts

The contract covers query and hash states, cascade ownership, contrast, keyboard semantics, responsive geometry, GA4 and Google Ads attribution preservation, safe production endpoint checks, infrastructure boundaries, and context-safe agent handoff.
