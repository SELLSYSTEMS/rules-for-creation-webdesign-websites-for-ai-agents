# State, Cascade, Accessibility, and Analytics Release Contract

A route is not a test case. A rendered state is the test case.

The minimum release matrix is:

route x state x viewport x input method x consent state x network outcome

This contract exists because a page can pass a default-route screenshot and still fail for a query-selected card, a hash target, a validation error, keyboard focus, a consent transition, or a successful conversion.

## 1. Required state inventory

For every conversion route, declare all states before implementation:

- Default.
- Query-selected.
- Hash-targeted.
- Expanded and collapsed.
- Loading.
- Empty.
- Validation error.
- Server error.
- Success.
- Long content and localization expansion.
- Keyboard focus.
- Reduced motion.
- Consent denied, pending, and granted where applicable.

Every state must have a stable URL or deterministic setup action. Hidden or difficult-to-reach states are not exempt from review.

## 2. One component, one visual owner

A component must have one authoritative selector or component layer for each visual responsibility.

Required rules:

- Use explicit variants such as Component--light and Component--dark.
- Do not combine unrelated legacy and new skin classes on one node.
- Maintain a forbidden-class-pair list for classes known to produce invalid cascades.
- Keep layout ownership in CSS. JavaScript may reveal, select, measure, or announce a state, but must not continuously fight CSS with inline important declarations.
- Do not use MutationObserver as a permanent responsive-layout engine.
- Delete or disable obsolete runtime patches when a stable CSS rule replaces them.
- Test computed styles in the browser, not the intended design-token values.

Load order is part of the interface. A correct declaration that loses the cascade is still a production defect.

## 3. Contrast is a state contract

Contrast must be checked for every visible state, not only the base component.

Blocking requirements:

- Normal text: at least 4.5:1.
- Large text: at least 3:1.
- Meaningful non-text boundaries and focus indicators: at least 3:1 against adjacent colors.
- CTA text must remain readable in default, hover, active, focus-visible, disabled, loading, and visited states.
- Selected cards, route summaries, notices, validation messages, and query-generated content receive explicit foreground and surface tokens.
- Text over gradients, images, transparency, filters, or blending requires visual or pixel-based review in addition to axe.
- Serious or critical axe incomplete results are treated as unresolved, not as passes.

Do not approve a component because its hex values look different. Approve the rendered contrast after the complete cascade, transparency, background, and state classes are applied.

## 4. Semantic and keyboard contract

- Provide exactly one skip link for the primary content target.
- Verify the skip link becomes fully visible inside the viewport when focused.
- Do not place aria-label on a generic div or span without a valid role.
- Do not add tabindex=0 merely to make a visual card appear interactive.
- Native controls and links are preferred over scripted generic elements.
- A scroll region may receive keyboard semantics only when it is truly scrollable and keyboard-operable.
- Every focusable control must have a visible focus indicator and a useful accessible name.
- Keyboard order must follow reading and task order.
- Do not suppress focus outlines unless an equal or stronger focus-visible treatment replaces them.

## 5. Responsive geometry contract

Use at least 320, 390, 768, 1366, and 1920 CSS-pixel widths.

At each width, check:

- No horizontal document overflow.
- No clipped text or controls.
- No CTA collision or inaccessible off-canvas control.
- Headings do not become disproportionate to their section.
- Expected line counts and maximum block heights are respected for critical headings.
- Form labels, help, errors, and controls remain associated and readable.
- Long labels and translated strings wrap without changing task order.
- Sticky elements do not obscure content or keyboard focus.
- Touch targets are usable without accidental overlap.
- The mobile layout is a deliberate composition, not a shrunken desktop layout.

CSS owns breakpoint composition. If a script changes inline grid, flex, width, order, role, or tabindex at breakpoints, require a written justification and a dedicated regression test.

## 6. Analytics and advertising preservation manifest

Before changing a conversion flow, record a tracking manifest:

- Approved Google tag identifiers.
- Loader count and config count.
- Consent default and update order.
- Event names and trigger conditions.
- Form success and failure hooks.
- UTM fields.
- Click identifiers including gclid, gbraid, and wbraid where used.
- Query-string and hash behavior.
- Payload field names and destination.
- PII exclusions.
- Exactly-once guarantees for conversion events.

Release checks must prove:

- Each approved Google tag loader is present exactly once.
- Each approved tag config is issued exactly once unless the documented architecture requires otherwise.
- The dataLayer exists before Google Tag Manager or gtag consumers use it.
- Consent defaults are set before measurement where the consent design requires it.
- Attribution parameters survive navigation and reach the intended hidden fields or payload.
- Success events fire only after confirmed success and no more than once.
- Validation and network failures do not report success.
- Tracked control names, IDs, data attributes, event schemas, and form actions are not renamed accidentally.
- No unapproved Advertising tag ID is invented or added.

A visual cleanup must never silently become a tracking migration.

## 7. Production-path and infrastructure boundary

Test the production form endpoint separately from visual QA.

Safe production checks:

- Confirm the expected method and status behavior.
- Use OPTIONS, a documented health check, or an explicitly marked non-converting test payload.
- Verify error handling without generating a real lead.
- Confirm redirects preserve approved attribution parameters.

Do not combine a UI task with TLS, certificate, DNS, CDN, proxy, or web-server changes. Infrastructure changes require a separate change set, owner, rollback plan, and validation procedure.

## 8. Evidence required for approval

A release package contains:

- Screenshot matrix for every critical route and state at required widths.
- Same-state before and after comparisons when fixing a visual defect.
- Axe report and unresolved incomplete review.
- Keyboard and skip-link evidence.
- Console and uncaught-error report.
- Overflow and geometry assertions.
- Tracking manifest and observed loader, config, attribution, and success-event results.
- Production endpoint result.
- Known limitations, owner, and expiration date for every waiver.

A screenshot alone is not proof of accessibility, behavior, analytics, or responsive correctness.

## 9. Context-safe agent workflow

Long-running agents must checkpoint before context pressure becomes a failure.

The checkpoint must contain:

- Objective and measurable release criteria.
- Current phase.
- Files already read.
- Files changed.
- Validation completed and exact outcomes.
- Validation still pending.
- Analytics invariants.
- Infrastructure boundaries.
- Known risks.
- The single next command or action.

Keep raw logs, axe JSON, and screenshots in files. Summarize them in the checkpoint instead of pasting them into conversation history. Start a fresh thread from the checkpoint before the context window is exhausted. Never solve context pressure by skipping validation or forgetting tracking constraints.

## 10. Failure pattern this contract prevents

Typical failure chain:

1. A query parameter adds a selected-state class.
2. The node also retains a legacy theme class.
3. A later stylesheet owns the legacy class and sets a light foreground.
4. The selected card uses a light background.
5. Default-route screenshots never render the selected state.
6. A broad axe run misses or incompletely evaluates the layered surface.
7. The issue ships despite a nominal visual and accessibility review.

The prevention is state enumeration, explicit variants, forbidden class pairs, computed-style checks, same-state screenshots, and blocking unresolved accessibility evidence.

## 11. Quality dimensions

A professional review evaluates all four dimensions together:

- Design execution: typography, hierarchy, composition, palette, consistency, and detail.
- Conceptual fit: choices are tailored to the brief and are not generic decoration.
- Technical execution: responsive behavior, accessibility, performance, behavior, and correct deliverables.
- Communication and handoff: decisions, evidence, limitations, and ownership are clear.

## Primary references

- 99designs Quality Standards: https://support.99designs.com/hc/en-us/articles/204862935-Quality-Standards
- W3C Web Content Accessibility Guidelines 2.2: https://www.w3.org/TR/WCAG22/
- Playwright accessibility testing: https://playwright.dev/docs/accessibility-testing
- Google tag configuration: https://developers.google.com/tag-platform/gtagjs/configure
- Google tag API reference: https://developers.google.com/tag-platform/gtagjs/reference
- Google dataLayer guidance: https://developers.google.com/tag-platform/tag-manager/datalayer
