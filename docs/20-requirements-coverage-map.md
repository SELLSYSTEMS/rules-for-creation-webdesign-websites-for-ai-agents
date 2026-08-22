# Requirements Coverage Map

This file maps the requested future-agent capabilities to concrete repository artifacts. Status labels must stay implemented only while the referenced files exist and contain actionable instructions.

| Requirement | Artifact coverage | Evidence | Status |
| --- | --- | --- | --- |
| 1. From-scratch website creation playbook | `docs/10-from-scratch-website-playbook.md`, `checklists/from-scratch-master-checklist.md` | Phases from safety and brief through research, direction, IA, states, copy, implementation, QA, release, and handoff. | Implemented in v2 |
| 2. Research matrix | `docs/11-research-matrix-and-reference-analysis.md`, `templates/research-matrix.md` | Defines source types, matrix columns, extraction rules, minimum research output, and direction synthesis. | Implemented in v2 |
| 3. Premium design direction library | `docs/12-premium-design-direction-library.md` | Provides multiple visual directions with use cases, typography, color, layout, motion, proof, and avoid rules. | Implemented in v2 |
| 4. Component/state system | `docs/13-component-state-system.md`, `templates/component-state-inventory.md` | Defines state matrix and required checks for nav, hero, buttons, forms, cards, overlays, disclosures, and footer. | Implemented in v2 |
| 5. Page archetypes | `docs/14-page-archetypes.md` | Covers landing, portfolio, agency, SaaS, service business, contact/intake, case study, about, and pricing pages. | Implemented in v2 |
| 6. Copywriting rules | `docs/15-copywriting-and-conversion-rules.md` | Includes headline formulas, subhead rules, proof ladder, CTA strategy, microcopy, and anti-generic copy scan. | Implemented in v2 |
| 7. Playwright QA recipes | `docs/16-playwright-qa-recipes.md`, `recipes/playwright/` | Provides visual QA, overflow, axe accessibility, production smoke, and intake form test examples. | Implemented in v2 |
| 8. Visual scoring examples | `docs/17-visual-scoring-examples.md` | Defines release threshold, auto-fail issues, and 1/5, 3/5, 5/5 examples across quality categories. | Implemented in v2 |
| 9. Failure recovery protocols | `docs/18-failure-recovery-protocols.md` | Covers cheap design, broken mobile, contrast, forms, redirects/SSL, context limits, public safety, and flaky QA. | Implemented in v2 |
| 10. Agent handoff protocol | `docs/19-agent-handoff-protocol.md`, `templates/agent-handoff.md` | Defines required handoff fields, exclusions, compact restart prompt, and handoff quality test. | Implemented in v2 |
| 11. Signature motion, internationalization, discoverability, and asset provenance | `docs/23-signature-motion-i18n-seo-and-asset-provenance.md`, `templates/website-brief.md`, `checklists/from-scratch-master-checklist.md`, `checklists/production-release-gate.md` | Defines one-signature-moment discipline, reduced-motion equivalence, script/font/RTL release checks, technical SEO and semantic LLM-readable content, structured data, and media provenance. | Implemented in v3 |

## Maintenance rule

When adding new guidance, update this map if it changes where a future agent should look. If a referenced artifact is removed or made vague, downgrade the relevant status until it is fixed.
