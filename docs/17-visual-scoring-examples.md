# Visual Scoring Examples

Use this rubric after screenshots exist. Do not score only from code. Score 320, 390, 768, 1366, and 1920 separately, then average only after noting critical failures.

## Release threshold

A website can be called production-ready only if:

- Overall score is 4.5/5 or higher.
- No category is below 4/5.
- Mobile 320 and 390 are both 4.5/5 or higher.
- There are no critical auto-fail issues.

## Critical auto-fail issues

Any of these makes the result not production-ready regardless of average score:

- Primary CTA text is unreadable or nearly invisible.
- Horizontal overflow at 320 or 390.
- Main nav or form cannot be operated by keyboard.
- Contact or intake form fails silently.
- Production route has redirect loops or wrong protocol behavior.
- Important text overlaps, clips, or disappears.
- Accessibility scan finds blocker-level issues that affect core use.
- Public repo contains secrets or private production credentials.

## Category: concept and originality

1/5:

- Looks like a template or default AI layout.
- No clear visual idea.
- Could belong to any company.
- Decorative shapes do not support the message.

3/5:

- Has a direction, but it is familiar and inconsistently applied.
- Some sections feel intentional, others are generic.
- Visual details are pleasant but not distinctive.

5/5:

- The page has a recognizable thesis.
- Typography, layout, copy, motion, and proof all support the same idea.
- The design feels specific to the business and audience.
- It is not a copy of a reference.

## Category: hierarchy and composition

1/5:

- Everything competes for attention.
- Section spacing is random.
- CTA and proof are hard to find.
- Mobile stack order feels accidental.

3/5:

- Main hierarchy works, but some sections are flat or over-dense.
- Responsive transitions are acceptable but not elegant.
- Important proof may be too low or too weak.

5/5:

- The visitor always knows what matters next.
- Spacing rhythm is consistent and purposeful.
- Desktop and mobile compositions are both designed, not merely resized.
- Proof and action are placed where trust changes.

## Category: typography

1/5:

- Default font choices with weak scale.
- Long lines, cramped leading, or poor contrast.
- Headings are oversized without rhythm.

3/5:

- Readable and mostly consistent.
- Some expressive moments exist but are not fully integrated.
- Mobile type scale needs refinement.

5/5:

- Type choices match the concept.
- Scale, line length, weight, and spacing create clear reading rhythm.
- Dense information remains scannable.
- Mobile typography feels deliberate.

## Category: color, contrast, and material

1/5:

- Palette is generic or mismatched.
- CTA contrast fails.
- Surfaces and shadows feel cheap.
- Background effects reduce readability.

3/5:

- Palette is coherent but safe.
- Most contrast is acceptable.
- Material treatment is consistent but lacks refinement.

5/5:

- Color system reinforces brand and hierarchy.
- Interactive states remain readable.
- Surfaces, borders, shadows, gradients, and images feel calibrated.
- Contrast is strong without feeling crude.

## Category: interaction and motion

1/5:

- Motion is random, excessive, or absent where feedback is needed.
- Hover/focus states are missing.
- Forms provide poor feedback.

3/5:

- Basic states exist.
- Motion is pleasant but not meaningful.
- Some edge states are incomplete.

5/5:

- Motion explains structure or progress.
- State changes are clear, fast, and accessible.
- Reduced-motion users are respected.
- Forms and nav feel reliable under failure and loading.

## Category: content and conversion

1/5:

- Copy is generic.
- Visitor cannot tell who the site is for.
- CTA strategy is vague.
- Proof is missing or decorative.

3/5:

- Message is understandable but not sharp.
- Proof exists but may be shallow.
- CTA path works but could be more persuasive.

5/5:

- Copy is specific, credible, and buyer-aware.
- Proof appears at the exact moments of hesitation.
- CTA labels and microcopy reduce uncertainty.
- Every section has a job.

## Category: responsive execution

1/5:

- Mobile is broken, clipped, cramped, or horizontally scrolls.
- Desktop art direction collapses on small screens.
- Touch targets are unreliable.

3/5:

- Mobile is usable but not premium.
- Some sections are too long, too stacked, or visually repetitive.
- Tablet transition needs polish.

5/5:

- Every required viewport feels intentionally composed.
- Mobile keeps the core promise, proof, and CTA accessible.
- Tablet and desktop have distinct strengths.
- No content or interaction is sacrificed by breakpoint changes.
