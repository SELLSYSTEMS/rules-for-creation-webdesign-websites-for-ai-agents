# From-Scratch Website Creation Playbook

This playbook is the default workflow for an AI agent creating a premium website from zero. It prevents the common failure mode where the agent codes a generic layout before it understands the business, market, offer, audience, proof, and production constraints.

## Operating rule

Do not start visual implementation until the brief, research matrix, design direction, page archetype, component inventory, and copy skeleton exist. Speed is useful only after the direction is correct.

## Phase 0: safety and project setup

Inputs:

- Repository visibility: public or private.
- Allowed domains, client names, API endpoints, analytics IDs, and assets.
- Hosting target and production URL.
- Stack constraints and package policy.

Actions:

- Check whether the repo is public before adding data.
- Add `.gitignore` rules for secrets, local env files, screenshots with private data, and build artifacts.
- Define public-safe placeholders for credentials and private endpoints.
- Create a short decision log for high-impact choices.

Exit criteria:

- No secrets or private customer data are needed to build locally.
- The agent knows which files are safe to publish.
- The launch environment is known, or unresolved deployment questions are explicit.

## Phase 1: brief and conversion definition

Inputs:

- Business model.
- Target audience.
- Primary conversion action.
- Secondary conversion action.
- Offer and proof.
- Brand constraints.

Actions:

- Fill `templates/website-brief.md`.
- Identify the one sentence the visitor must understand in the first viewport.
- Define what the visitor should do next and why they should trust it.
- Capture objections that the page must answer.

Exit criteria:

- The page has one primary job.
- The hero promise is specific enough that it could not fit any random competitor.
- The CTA strategy matches user intent and readiness.

## Phase 2: research and pattern extraction

Inputs:

- Direct competitors.
- Premium adjacent references.
- Functional references with strong UX.
- Bad references to avoid.

Actions:

- Fill `templates/research-matrix.md` using `docs/11-research-matrix-and-reference-analysis.md`.
- Extract patterns, not pixels.
- Identify what creates trust: proof, specificity, clarity, reputation, technical depth, or speed.
- Identify mobile behavior and accessibility risks.

Exit criteria:

- At least five reusable patterns are extracted.
- At least five do-not-copy risks are named.
- The agent can explain why the chosen direction is better than generic alternatives.

## Phase 3: design direction selection

Inputs:

- Brief.
- Research matrix.
- Brand tone.
- Audience sophistication.

Actions:

- Pick one primary direction from `docs/12-premium-design-direction-library.md`.
- Pick one backup direction in case the first one fails in implementation.
- Define typography, color, layout, motion, imagery, and proof treatment.
- List forbidden patterns before coding.

Exit criteria:

- The design has a clear visual thesis.
- The style can be described in one paragraph without using vague words like modern, clean, sleek, or premium.
- The direction has enough rules to guide every section.

## Phase 4: information architecture and page archetype

Inputs:

- Conversion job.
- Offer complexity.
- Required proof.
- Required routes.

Actions:

- Select the page archetype from `docs/14-page-archetypes.md`.
- Build the section order.
- Decide which sections are essential, optional, or banned.
- Define mobile section priority.

Exit criteria:

- Every section has a reason to exist.
- The above-the-fold content contains promise, relevance, proof cue, and action.
- The mobile order does not bury the primary action.

## Phase 5: component and state system

Inputs:

- Page archetype.
- Navigation model.
- Forms and interactions.
- Content types.

Actions:

- Fill `templates/component-state-inventory.md`.
- Define all interactive states before coding.
- Include keyboard, focus-visible, disabled, loading, success, error, empty, and reduced-motion states.
- Define long text behavior and small viewport behavior.

Exit criteria:

- No interactive component has only a default state.
- Primary CTA text remains readable in default, hover, active, and disabled states.
- Forms can fail gracefully and recover visibly.

## Phase 6: copywriting and proof

Inputs:

- Offer.
- Audience pains.
- Differentiators.
- Proof assets.

Actions:

- Use `docs/15-copywriting-and-conversion-rules.md`.
- Write the hero as a concrete promise with a mechanism.
- Build proof in layers: immediate cue, section-level proof, detailed proof, final reassurance.
- Replace generic claims with specifics.

Exit criteria:

- The copy can be understood without design decoration.
- The page answers why this, why now, why trust, and what next.
- CTA labels describe outcomes, not just actions.

## Phase 7: implementation

Inputs:

- Design direction.
- Component inventory.
- Copy skeleton.
- Asset plan.

Actions:

- Implement layout with real content early.
- Use semantic HTML and native controls where possible.
- Build mobile constraints first, then scale up.
- Keep CSS tokens explicit: color, spacing, radius, shadows, typography, motion.
- Do not hide layout problems behind overflow clipping unless intentionally masking decorative art.

Exit criteria:

- The page works without JavaScript for core reading and navigation where practical.
- Primary interaction paths work by keyboard.
- The design still looks intentional with real content lengths.

## Phase 8: browser QA

Inputs:

- Local or deployed URL.
- Route list.
- Form route and API target.
- Viewport list.

Actions:

- Run recipes from `docs/16-playwright-qa-recipes.md`.
- Capture screenshots at 320, 390, 768, 1366, and 1920.
- Check console errors, failed requests, overflow, contrast risks, forms, routes, and accessibility.
- Inspect screenshots manually because automation cannot judge taste by itself.

Exit criteria:

- No horizontal overflow at required widths.
- No unreadable text or invisible button states.
- No critical console errors or broken primary routes.
- Accessibility blockers are fixed or explicitly documented.

## Phase 9: visual scoring and recovery

Inputs:

- Screenshots.
- QA output.
- Visual rubric.

Actions:

- Score using `docs/17-visual-scoring-examples.md`.
- If score is too low, use `docs/18-failure-recovery-protocols.md`.
- Fix root causes before polishing details.

Exit criteria:

- The result meets the release threshold.
- The design has a coherent concept, not just styled components.
- Mobile is as deliberate as desktop.

## Phase 10: release and handoff

Inputs:

- Passing QA.
- Clean public safety scan.
- Deployment URL.
- Known residual risks.

Actions:

- Complete `checklists/from-scratch-master-checklist.md`.
- Complete `templates/release-gate-report.md`.
- Create `templates/agent-handoff.md` for continuation.
- Commit only safe files.

Exit criteria:

- A future agent can continue without reading the full old conversation.
- The production path, QA evidence, and open risks are clear.
- The repo does not expose private data.
