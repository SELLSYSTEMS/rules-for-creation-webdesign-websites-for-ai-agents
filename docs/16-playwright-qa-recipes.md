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

## Micro UI control gate: test the painted result, not only color

A DOM assertion such as getComputedStyle(control).color can report a passing
foreground while the browser paints different glyphs through
-webkit-text-fill-color. Full-page screenshots also make small controls easy
to miss, and an axe incomplete contrast result is not a pass.

For every important control family, combine all of these checks:

1. Scope the exact component and assert the expected control count.
2. Resolve the effective painted foreground, preferring
   -webkit-text-fill-color when it is non-transparent.
3. Calculate normal and hover contrast against a deterministic solid surface.
4. Fail closed when contrast cannot be resolved; route the case to pixel or
   manual review instead of marking it passed.
5. Assert font size, target height, border radius, container fit, and
   center-point occlusion.
6. Assert a measurable hover change and a visible keyboard focus indicator.
7. Capture component-level screenshots at release widths, not only full pages.
8. Exercise one real navigation path and confirm path, query string, and hash.
9. Compare normal, hover, focus, and visited-return states.
10. Treat console warnings, console errors, page errors, clipped labels, and
    overlays as release blockers.

The repository includes a reusable fail-closed runner. Run:

    BASE_URL=https://example.com \
    ROUTE=/ \
    ROOT_SELECTOR='#service-menu .offer-grid' \
    CONTROL_SELECTOR=':scope > article > a' \
    EXPECTED_CONTROL_COUNT=6 \
    EXPECTED_FOREGROUND='rgb(255, 250, 240)' \
    MIN_FONT_SIZE=14 \
    MIN_TARGET_HEIGHT=44 \
    MAX_RADIUS=16 \
    node tools/micro-ui-control-gate.mjs

Run it from an environment where the playwright package and Chromium are
installed. The command writes per-viewport component screenshots and a
machine-readable report.json, then exits non-zero for any failed gate.

This gate does not replace axe or human visual review. It closes the gap between
CSSOM intent and browser paint, while matched component crops make micro defects
large enough for deliberate visual inspection.

### Occlusion checks must normalize the viewport first
\n> Deterministic automation requirement: temporarily force `scroll-behavior: auto !important` on `html` and `body`, wait for two animation frames, restore the original inline values, and only then call `elementFromPoint()`. An arbitrary sleep is not an acceptable substitute.
> State-sampling requirement: after every reset, hover, focus, active, or disabled transition, wait until no CSS animation is pending/running and the painted signature is identical across two consecutive frames. Do not certify colors or geometry from an in-between frame.

Never call elementFromPoint with a control rect that may be outside the current
viewport. That produces null and falsely reports an overlay or obstruction.
The required sequence is:

1. Scroll the exact control with block center and inline nearest.
2. Wait for layout and sticky UI to settle.
3. Assert the complete control rect is inside the viewport.
4. Sample the control center with elementFromPoint.
5. Pass only when the returned node is the control or one of its descendants.
6. Report viewport-normalization and center-occlusion as separate failures.

This separation prevents a checker defect from being misreported as a product
defect and makes the failure actionable for future agents.
