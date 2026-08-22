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
- [ ] One product-relevant signature visual moment is defined.
- [ ] The signature moment has a no-motion or reduced-motion equivalent.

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

## Language, script, and directionality

- [ ] Supported languages and locale-routing behavior are documented.
- [ ] Every required script renders with an intentional font fallback.
- [ ] RTL layout is verified for every supported RTL language.
- [ ] Navigation, headings, buttons, forms, and cards survive real long translated strings.
- [ ] Locale switching preserves the intended route and user state.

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

## Search and LLM-readable content

- [ ] Every indexable route has a unique, factual title and meta description.
- [ ] Canonical URLs, robots rules, and sitemap entries match the intended index surface.
- [ ] Important meaning is present in semantic HTML and does not depend on images, canvas, or video.
- [ ] Heading hierarchy, entity names, offers, authorship, proof, and update dates are clear where relevant.
- [ ] Structured data is valid, visible-content-aligned, and uses the narrowest correct type.
- [ ] Open Graph/social preview metadata is complete.
- [ ] Authenticated, private, duplicate, parameter, and test routes are handled intentionally.
- [ ] Optional `llms.txt` content, when present, matches public canonical content and makes no unsupported discovery promises.

## Asset provenance and performance

- [ ] Every supplied, generated, commissioned, or third-party asset has a recorded source and usage basis.
- [ ] Generated-asset prompts/tool/model and human review outcome are recorded outside public secrets.
- [ ] No asset contains unintended trademarks, invented proof, private data, or misleading UI states.
- [ ] Raster assets have explicit dimensions, responsive sources where useful, modern formats, and compression checks.
- [ ] Alt text or decorative treatment matches the asset's real information role.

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
