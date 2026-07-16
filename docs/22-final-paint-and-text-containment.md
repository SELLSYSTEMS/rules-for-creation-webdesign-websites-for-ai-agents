# Final Paint and Text Containment

Passing a screenshot review is not enough. A release gate must prove that the final browser paint is stable, readable, contained, responsive, accessible, and analytics-safe.

## Why visual defects survive weak QA

Common causes are:

- A late stylesheet, inline hook, timeout, animation frame, or mutation observer repaints a component after the first assertion.
- A low-specificity selector such as `:where()` loses to an old rule even though the source order looks correct.
- Text contrast is checked from declared colors instead of final computed `color`, `background-color`, opacity, gradients, and `-webkit-text-fill-color`.
- A heading technically fits its own box but touches or crosses the containing border.
- Fluid typography keeps growing after a fixed shell or grid column stops growing.
- Mobile horizontal rails hide content and create unnamed scrollable regions.
- A hash route is tested only at page top, not at its real anchored scroll position.
- Interaction screenshots contain a focused skip link, hover state, sticky transition, or unfinished animation and are mistaken for clean approval evidence.
- Attribution is checked through hidden inputs even though the implementation submits JSON or `FormData`.
- A successful conversion event can fire twice after retries or rerenders.
- A CSS fix is correct locally but production serves an old asset URL.

## Mandatory final-paint procedure

1. Inventory every paint owner: linked stylesheets, inline styles, head/footer hooks, runtime class changes, timers, animation frames, observers, and third-party scripts.
2. Define the state tuple as route, query, hash, viewport, input mode, consent state, and network result.
3. Wait for navigation, fonts, required data, and reduced-motion settling. Sample critical computed styles at several times after load. A changed fingerprint is a release failure unless the change is intentional and documented.
4. Run axe and direct computed-contrast checks on normal, hover, focus-visible, selected, disabled, loading, success, and error states.
5. Measure text rectangles against their visible container. Text must not touch borders, clipping edges, rounded corners, badges, icons, or adjacent controls.
6. Test full-page screenshots and real viewport screenshots. Full-page capture cannot prove sticky, anchor, or above-the-fold behavior.
7. Open deep links with the production query and hash. Assert the target is visible below sticky navigation and the selected state remains readable.
8. Check 320, 390, 768, 1366, and 1920 widths unless the product has stricter breakpoint requirements.
9. Capture clean approval evidence separately from interaction evidence. Compare the same route, state, viewport, focus state, reduced-motion setting, and data fixture.
10. Verify the deployed asset URL changed when cache busting is required.

## Text containment contract

For every visible heading, eyebrow, badge, label, CTA, error, and selected-state title:

- Require a deliberate inset from the nearest container border. Use at least 12 CSS pixels for compact labels unless the design system specifies more.
- Require every child text rectangle to remain inside its parent line box.
- Require a non-negative gap from the next block and from neighboring controls.
- Permit wrapping when content or text zoom needs it. Do not solve collisions with clipping, ellipsis, or smaller unreadable type.
- Check rounded-corner regions separately because rectangular containment can still place text inside the corner cutout.
- Recheck at 200 percent zoom and with realistic long content when the component accepts user or CMS text.

## Responsive type contract

- Pair fluid type with the actual width of its containing column, not the viewport alone.
- Add an upper breakpoint when a shell or column reaches its maximum width.
- Test route-specific headings independently. Similar-looking headings can have different word lengths and geometry thresholds.
- Fail on clipped glyphs, single-word overflow, accidental one-word orphan lines, or a heading wider than its intended reading column.

## Final CSSOM and selector contract

- Diagnose the browser's winning declaration, not the stylesheet rule that appears intended to win. Record the final selector, specificity, source order, media condition, computed value, opacity, text fill, blend mode, and inherited value before patching.
- Sample computed styles after fonts, animations, observers, and late styles have settled. A source-code assertion does not prove the final paint.
- Verify normal, hover, focus-visible, active, visited, selected, disabled, loading, success, and error states wherever they exist. A readable default state cannot approve an unreadable interaction state.
- Treat gradients, images, transparency, filters, overlays, and blend modes as composite surfaces. If an automated contrast engine returns `incomplete`, the check remains open until direct pixel/computed analysis and human visual inspection resolve it.
- Reject fixes that rely only on adding a later low-specificity declaration. Confirm that the corrected declaration is the winning CSSOM rule in the deployed page.

## Generated-content and decoration contract

- Include `::before`, `::after`, badges, absolute-positioned ornaments, masks, sticky layers, and transformed descendants in overlap and occlusion geometry.
- Inspect generated `content`, display, position, inset, dimensions, transform, opacity, and stacking context at every release viewport. DOM-only scans miss pseudo-elements.
- Decorative content must never occupy a heading, paragraph, label, CTA, form control, or required reading path. Remove a non-semantic ornament when it competes with copy; do not squeeze, clip, or shrink the copy to preserve decoration.
- If decoration conveys required meaning, represent that meaning semantically and test it as content instead of hiding it in generated CSS.

## Before-and-after acceptance contract

- Capture the defect and the correction at the same route, query, hash, viewport, scroll position, state, focus state, motion setting, data fixture, and sticky-header condition.
- Put matched images side by side and inspect them together. Unmatched screenshots are context, not proof of improvement.
- Pair visual comparison with computed-style and DOM-geometry assertions. Screenshots can miss transient states; numeric checks can miss poor composition.
- Record the exact output paths, tested matrix, failure count, skipped checks, and residual risks. Never translate `incomplete`, skipped, or untested coverage into a pass.

## Analytics and Ads preservation contract

- Record the existing event names, form action, endpoint, consent behavior, data attributes, query parameters, hash, and success condition before editing UI code.
- Intercept the real request and inspect its final JSON, `FormData`, or URL-encoded payload. Do not assume attribution is stored in hidden inputs.
- Assert required UTM fields and click identifiers survive navigation and submission.
- Mock success and failure responses. A conversion event must fire exactly once after confirmed success and never on validation or server failure.
- Do not rename tracked controls or remove tracking attributes during visual cleanup without an explicit migration plan.

## Infrastructure boundary

Do not change TLS, certificates, DNS, CDN, reverse proxy, redirects, or web-server configuration while repairing CSS or component behavior. Treat infrastructure as a separate change with its own diagnosis, approval, rollback, and verification plan.

## Release evidence

A production-ready claim requires:

- Automated results for accessibility, contrast, overflow, containment, interaction, attribution, and endpoint behavior.
- Clean screenshots for every required viewport and critical state.
- Same-state before-and-after comparisons for every corrected visual defect.
- A list of residual risks. Never replace evidence with subjective labels such as "premium" or "perfect."
