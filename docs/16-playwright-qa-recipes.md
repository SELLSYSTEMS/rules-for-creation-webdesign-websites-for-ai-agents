# Playwright QA Recipes

The recipes in `recipes/playwright/` are starter tests for rendered browser checks. They are intentionally generic so future agents can copy them into a project and adapt selectors, routes, and environment variables.

## Required viewport set

Use these widths for visual approval:

- 320: smallest practical mobile stress case.
- 390: common modern phone width.
- 768: tablet and narrow layout transition.
- 1366: common laptop.
- 1920: large desktop.

## Environment variables

Common variables:

- `BASE_URL`: deployed or local site root. Default in examples is `http://localhost:3000`.
- `ROUTES`: comma-separated route list, such as `/,/contact,/case-study`.
- `VIEWPORT_WIDTHS`: comma-separated widths. Default is `320,390,768,1366,1920`.
- `VIEWPORT_HEIGHT`: viewport height for screenshots. Default is `900`.
- `FORM_ROUTE`: route containing the main form.
- `FORM_FIELDS`: JSON object mapping selectors to values.
- `FORM_SUBMIT_SELECTOR`: submit button selector.
- `INTAKE_API_PATTERN`: URL substring expected during form submission.

## Recipe: visual QA and overflow

File:

- `recipes/playwright/visual-qa.spec.ts`

Checks:

- Route loads successfully.
- Console errors are absent.
- Critical request failures are absent.
- Horizontal overflow offenders are reported.
- Full-page screenshots are captured at required widths.

Manual review still required:

- Visual taste.
- Hierarchy.
- Cropping.
- Button contrast nuance.
- Whether the page feels premium or generic.

## Recipe: accessibility with axe

File:

- `recipes/playwright/accessibility-axe.spec.ts`

Checks:

- Common WCAG A and AA violations.
- Missing accessible names.
- Structural issues detected by axe.

Manual review still required:

- Whether focus order makes sense.
- Whether copy is understandable.
- Whether animation feels safe and respectful.
- Whether labels are useful, not merely present.

## Recipe: production smoke

File:

- `recipes/playwright/production-smoke.spec.ts`

Checks:

- Primary routes return success.
- Page title exists.
- Interactive elements have accessible names.
- Critical links are not empty or JavaScript-only placeholders.
- Basic tap target risks are reported.

## Recipe: intake form

File:

- `recipes/playwright/form-intake.spec.ts`

Checks:

- Form fields can be filled.
- Submit button is visible and enabled.
- Expected API request is observed when `INTAKE_API_PATTERN` is set.
- Success or thank-you UI appears when selectors are configured.

## Recommended QA sequence

1. Run visual QA locally before deployment.
2. Fix layout and console errors.
3. Run accessibility checks.
4. Run form and route smoke checks.
5. Deploy to production or staging.
6. Re-run the same checks against the deployed `BASE_URL`.
7. Store screenshots and the release-gate report.

## Non-negotiable failures

Do not approve release if any of these remain:

- Horizontal overflow at 320 or 390.
- Primary CTA text is hard to read in any state.
- Contact or intake form silently fails.
- Main navigation cannot be used by keyboard.
- Production route redirects incorrectly.
- Important text is hidden behind decorative layers.
- Console errors indicate broken functionality.
