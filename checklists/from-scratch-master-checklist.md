# From-Scratch Master Checklist

Use this checklist before claiming a new website is production-ready.

## Brief and strategy

- [ ] Audience, offer, primary conversion, secondary conversion, and constraints are documented.
- [ ] The hero promise is specific to the business and buyer.
- [ ] Buyer objections are listed and answered in the page structure.
- [ ] Public/private repo safety constraints are known.

## Research

- [ ] Direct competitors were analyzed.
- [ ] Premium adjacent references were analyzed.
- [ ] UX and accessibility references were considered.
- [ ] Reusable patterns were extracted without copying protected expression.
- [ ] Do-not-copy risks are documented.

## Design direction

- [ ] A primary design direction is selected.
- [ ] Typography, color, layout, motion, imagery, and proof rules are defined.
- [ ] Forbidden generic patterns are listed.
- [ ] The direction works on mobile, not only desktop.

## Page and content

- [ ] Correct page archetype is selected.
- [ ] Every section has a conversion job.
- [ ] Copy passes the anti-generic scan.
- [ ] Proof is placed near decision points.
- [ ] CTA labels describe outcomes.

## Components and states

- [ ] Navigation states are complete.
- [ ] Button states are complete and readable.
- [ ] Form labels, errors, loading, success, and failure states are complete.
- [ ] Cards handle long content.
- [ ] Overlays, tabs, accordions, and disclosures are keyboard-usable where present.
- [ ] Reduced-motion behavior is considered.

## Responsive and visual QA

- [ ] 320 screenshot reviewed.
- [ ] 390 screenshot reviewed.
- [ ] 768 screenshot reviewed.
- [ ] 1366 screenshot reviewed.
- [ ] 1920 screenshot reviewed.
- [ ] No horizontal overflow at required widths.
- [ ] No clipped or overlapping important content.
- [ ] Mobile hierarchy feels designed, not compressed.

## Accessibility

- [ ] Semantic HTML is used for structure and controls.
- [ ] Interactive elements have accessible names.
- [ ] Keyboard flow works for primary paths.
- [ ] Focus-visible styles are clear.
- [ ] Text and controls have sufficient contrast.
- [ ] Axe or equivalent automated accessibility scan has no blocker issues.

## Production behavior

- [ ] Primary routes load in the target environment.
- [ ] Contact or intake API path is verified if present.
- [ ] Redirect and SSL behavior is owned by the correct layer.
- [ ] Console has no critical errors.
- [ ] Critical requests do not fail.
- [ ] Analytics and third-party scripts do not block core use.

## Public repo safety

- [ ] No `.env` or secret files are committed.
- [ ] No tokens, credentials, private URLs, or private logs are committed.
- [ ] Screenshots and examples contain only public-safe data.
- [ ] The final commit contains only intentional files.

## Handoff

- [ ] Handoff template is complete.
- [ ] Known risks are documented.
- [ ] Next actions are explicit.
- [ ] Future agent can continue without the old conversation.
