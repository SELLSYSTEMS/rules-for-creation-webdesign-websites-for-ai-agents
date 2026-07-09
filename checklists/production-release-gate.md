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

## Technical checks

- [ ] No blocking console errors.
- [ ] No unexpected failed network requests.
- [ ] Form submission works or graceful error appears.
- [ ] Production API path works if applicable.
- [ ] Core Web Vitals risk is acceptable.

## Safety

- [ ] No unrelated infrastructure changes.
- [ ] Public repository safety checklist passes.
- [ ] Deployment configuration changes were explicitly scoped.
- [ ] Remaining risks are documented.

## Decision

- [ ] Ready.
- [ ] Ready with accepted risks.
- [ ] Blocked.
