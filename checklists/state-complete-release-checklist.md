# State-Complete Release Checklist

Use this checklist for every new website and every material redesign.

## Definition

- [ ] The release matrix covers route x state x viewport x input x consent x network.
- [ ] Every conversion-critical state has a stable URL or deterministic setup action.
- [ ] Success criteria include design, accessibility, behavior, tracking, and production-path checks.
- [ ] UI, analytics, and infrastructure scopes are separated.

## State and cascade

- [ ] Default, query, hash, expanded, loading, empty, error, success, and long-content states are covered.
- [ ] Each component has one visual owner per responsibility.
- [ ] Light and dark variants are explicit.
- [ ] Forbidden class combinations are declared and asserted.
- [ ] Computed styles are tested after all stylesheets and scripts load.
- [ ] No obsolete inline-important runtime patch competes with CSS.
- [ ] No responsive MutationObserver continuously rewrites layout.

## Visual quality

- [ ] Typography, hierarchy, composition, palette, and detail are reviewed together.
- [ ] Critical headings have width-specific line-count or geometry assertions.
- [ ] CTA labels are readable in every interactive state.
- [ ] Selected cards, notices, errors, and success states have explicit foreground and surface tokens.
- [ ] Same-state before and after screenshots are compared.
- [ ] No generic decoration substitutes for brief-specific concept work.

## Responsive

- [ ] 320 width approved.
- [ ] 390 width approved.
- [ ] 768 width approved.
- [ ] 1366 width approved.
- [ ] 1920 width approved.
- [ ] No document-level horizontal overflow.
- [ ] Long labels and translated content wrap safely.
- [ ] Sticky content does not obscure targets or focus.
- [ ] Touch targets do not overlap.
- [ ] Mobile composition is deliberately ordered and spaced.

## Accessibility

- [ ] Axe runs in every critical state and width.
- [ ] Serious and critical violations are zero.
- [ ] Serious and critical incomplete results are manually resolved.
- [ ] Text over gradients, images, or transparency is manually reviewed.
- [ ] Exactly one skip link becomes fully visible on focus.
- [ ] No generic div or span has aria-label without a valid role.
- [ ] No visual card receives fake tabindex.
- [ ] Keyboard order follows reading and task order.
- [ ] Every focusable control has a visible focus indicator and accessible name.

## Analytics and Google Ads preservation

- [ ] Approved Google tag IDs are recorded before edits.
- [ ] Google tag loader and config counts match the manifest.
- [ ] dataLayer and consent ordering are preserved.
- [ ] Event names, selectors, data attributes, form actions, and payload keys are preserved.
- [ ] utm_source, utm_medium, utm_campaign, utm_term, and utm_content are preserved where used.
- [ ] gclid, gbraid, and wbraid are preserved where used.
- [ ] Success conversion fires only after confirmed success.
- [ ] Success conversion fires exactly once.
- [ ] Error paths do not emit success.
- [ ] No PII is sent without an approved policy and implementation.
- [ ] No Advertising tag ID is guessed or invented.

## Production path

- [ ] Production URL has no redirect loop.
- [ ] Critical routes return expected status codes.
- [ ] Form endpoint is checked non-destructively.
- [ ] Query and hash state survive intended redirects.
- [ ] Console errors and uncaught exceptions are zero or explicitly waived.
- [ ] TLS, certificates, DNS, CDN, proxy, and web-server configuration were not changed as part of UI work.

## Evidence and handoff

- [ ] Screenshot matrix is stored as release evidence.
- [ ] Accessibility output is stored.
- [ ] Tracking observations are stored.
- [ ] Production endpoint result is stored.
- [ ] Every waiver has an owner and expiration date.
- [ ] Agent checkpoint records files read, files changed, completed checks, pending checks, invariants, risks, and next action.
