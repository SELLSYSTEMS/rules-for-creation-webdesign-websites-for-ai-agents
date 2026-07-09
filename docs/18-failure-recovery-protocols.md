# Failure Recovery Protocols

When quality fails, diagnose before editing. Random polishing creates more inconsistency. Use the relevant protocol and fix root causes first.

## Failure: design looks cheap or generic

Symptoms:

- It looks like a template.
- Sections are interchangeable.
- Typography is default or weak.
- The hero promise is vague.
- Visual effects feel decorative instead of meaningful.

Recovery:

1. Stop CSS tweaking.
2. Re-open the brief and research matrix.
3. Write a one-sentence visual thesis.
4. Select or replace the design direction from `docs/12-premium-design-direction-library.md`.
5. Delete sections that do not support the thesis.
6. Rebuild hierarchy with type, spacing, proof, and CTA before adding decoration.
7. Re-score concept, typography, and hierarchy before continuing.

## Failure: mobile looks broken

Symptoms:

- Horizontal overflow.
- CTAs wrap poorly or disappear.
- Hero is too tall.
- Cards stack into repetitive noise.
- Decorative visuals cover content.

Recovery:

1. Test 320 first, not desktop.
2. Remove fixed widths, oversized min-widths, and unbounded absolute elements.
3. Prioritize message, proof, and CTA in the first mobile viewport.
4. Convert complex grids to purposeful single-column sequences.
5. Replace desktop-only visuals with mobile-specific crops or simplified art.
6. Re-check 320, 390, and 768 before desktop polish.

## Failure: contrast or button readability fails

Symptoms:

- Button text is close to background color.
- Hover state reduces readability.
- Disabled state is unreadable.
- Focus ring is invisible.

Recovery:

1. Define explicit tokens for button text, background, border, hover, active, focus, disabled, and loading.
2. Test primary, secondary, ghost, and link buttons on every surface they appear on.
3. Remove transparency if it harms readability.
4. Use focus-visible styles that survive overflow and dark or image backgrounds.
5. Re-run screenshots and accessibility checks.

## Failure: form or intake breaks

Symptoms:

- Submit does nothing.
- API request fails silently.
- Error message is unclear.
- Success state is missing.
- Keyboard user cannot complete the form.

Recovery:

1. Verify the route loads.
2. Verify labels and tab order.
3. Verify submit button enabled and loading states.
4. Watch the expected API request with Playwright.
5. Add field-level and form-level errors.
6. Add a visible success or next-step message.
7. Re-run the intake recipe against local and deployed URLs.

## Failure: route, SSL, or redirect breaks production

Symptoms:

- Too many redirects.
- HTTP/HTTPS loop.
- Default certificate worked before, then manual certificate changes broke routing.
- Subdomain points to wrong app.

Recovery:

1. Stop making certificate changes.
2. Identify the actual termination layer: platform SSL, proxy, CDN, nginx, app server.
3. Keep exactly one layer responsible for HTTP-to-HTTPS redirects.
4. Check host, scheme, and proxy headers.
5. Remove duplicate redirect rules.
6. Validate one route with curl and one real browser visit.
7. Document the final routing model in the release report.

## Failure: context gets too large

Symptoms:

- Agent loses important decisions.
- CLI reports context-window exhaustion.
- The agent repeats mistakes already discussed.

Recovery:

1. Stop broad exploration.
2. Write a compact handoff using `templates/agent-handoff.md`.
3. Include only current objective, files changed, decisions, open risks, commands run, and next exact actions.
4. Start a new thread with the handoff if the context is near exhaustion.
5. Avoid pasting large logs unless they are necessary evidence.
6. Use small, targeted file reads and small patches.

## Failure: public repo safety risk

Symptoms:

- `.env` file staged.
- Real tokens, client URLs, internal hostnames, or private logs appear in docs.
- Screenshots contain private data.

Recovery:

1. Stop before commit.
2. Remove or replace sensitive material with placeholders.
3. Scan for common secret patterns.
4. Check staged files only, then full tree.
5. If a secret was committed or pushed, rotate it. Removing it later is not enough.

## Failure: Playwright fails but the page looks okay manually

Symptoms:

- Screenshot diff due to animation.
- Networkidle waits forever.
- Axe flags hidden or duplicate content.
- Test selectors are too brittle.

Recovery:

1. Separate real product failures from test instability.
2. Disable or stabilize animation for screenshots.
3. Prefer role-based selectors for interactions.
4. Use explicit waits for the product event, not arbitrary timeouts.
5. Keep a manual review note when automation cannot judge taste.
6. Do not ignore a failing test until the cause is known.
