# Production Release Gate

Do not mark a website production-ready until this gate is complete.

## Routes and navigation

- [ ] Home route loads.
- [ ] All primary nav links work.
- [ ] CTA destinations work.
- [ ] Anchor links land correctly.
- [ ] 404 route is acceptable.
- [ ] No redirect loops.

## Visual QA

- [ ] 320px screenshot approved.
- [ ] 390px screenshot approved.
- [ ] 768px screenshot approved.
- [ ] 1366px screenshot approved.
- [ ] 1920px screenshot approved.
- [ ] No critical visual defects remain.

## Accessibility and UX

- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Contrast is acceptable.
- [ ] Forms have labels and errors.
- [ ] Reduced motion is respected.
- [ ] Required language scripts and RTL layouts have been visually checked.
- [ ] Long translated labels do not clip, overlap, or resize the layout unexpectedly.

## Technical checks

- [ ] No blocking console errors.
- [ ] No unexpected failed network requests.
- [ ] Form submission works or graceful error appears.
- [ ] Production API path works if applicable.
- [ ] Core Web Vitals risk is acceptable.
- [ ] One signature visual moment works, stays within its motion/performance budget, and has a reduced-motion equivalent.
- [ ] Titles, descriptions, canonical URLs, robots behavior, sitemap coverage, and social metadata match the intended public surface.
- [ ] Structured data validates and agrees with visible content.
- [ ] Important page meaning remains semantic and crawlable without executing decorative animation or playing media.

## Safety

- [ ] No unrelated infrastructure changes.
- [ ] Public repository safety checklist passes.
- [ ] Deployment configuration changes were explicitly scoped.
- [ ] Remaining risks are documented.
- [ ] Asset provenance and usage rights are recorded for supplied, generated, and third-party media.
- [ ] Generated media contains no invented proof, private data, or misleading product states.

## Decision

- [ ] Ready.
- [ ] Ready with accepted risks.
- [ ] Blocked.

## State, analytics, and infrastructure additions

- [ ] State matrix includes default, query, hash, validation error, network error, success, and long-content states.
- [ ] Forbidden class combinations are asserted.
- [ ] Computed foreground, surface, focus, and CTA states are reviewed after the final cascade.
- [ ] Serious or critical axe incomplete results are resolved.
- [ ] Google tag loader, config, consent, attribution, and success-event observations match the pre-edit manifest.
- [ ] gclid, gbraid, wbraid, and approved UTM fields survive the intended journey.
- [ ] Conversion success is confirmed before an exactly-once success event.
- [ ] Production endpoint is checked without creating an unintended lead.
- [ ] No TLS, certificate, DNS, CDN, proxy, or web-server change is bundled with UI remediation.
- [ ] Release evidence and context checkpoint are stored outside conversation history.
