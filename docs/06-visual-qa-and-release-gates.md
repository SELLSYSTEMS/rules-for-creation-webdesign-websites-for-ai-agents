# Visual QA and Release Gates

Quality must be proven, not guessed.

## Minimum visual QA

Capture and inspect screenshots at:

- 320px.
- 390px.
- 768px.
- 1366px.
- 1920px.

For each viewport, inspect:

- Full-page composition.
- First viewport impression.
- Header and navigation.
- Hero and primary CTA.
- Dense content sections.
- Cards and grids.
- Forms.
- Footer.
- Sticky and fixed elements.

## Automated checks

Use automation where possible for:

- Screenshot capture.
- Console errors.
- Failed requests.
- Status codes.
- Horizontal overflow.
- Empty links or buttons.
- Missing labels.
- Obvious accessibility violations.
- Visual regression against known baselines.

Automation cannot replace human design review.

## Human review prompts

Ask these questions while looking at screenshots:

- Is the page instantly understandable?
- Does the design feel specific to this business and audience?
- Is the hierarchy obvious without reading everything?
- Are CTAs visually clear and readable?
- Is any section cramped, over-spaced, or visually dead?
- Does mobile feel intentionally designed?
- Are there awkward line breaks?
- Are there alignment mistakes?
- Is any decorative element fighting content?
- Does the footer feel finished?

## Release blocking issues

Block release for:

- Unreadable CTA or button text.
- Broken mobile navigation.
- Horizontal overflow.
- Invisible focus state.
- Missing labels on forms.
- Form submission failure.
- Production route failure.
- Redirect loop.
- Major console error affecting UX.
- Critical contrast failure.
- Content clipped or inaccessible.
- Secret or private data in repo.

## Release report

Use `templates/release-gate-report.md`.

A release report must include:

- Routes checked.
- Viewports checked.
- Accessibility checks performed.
- Console/network findings.
- Form/API checks.
- Public safety checks.
- Open risks.
- Final decision: ready, ready with accepted risks, or blocked.
