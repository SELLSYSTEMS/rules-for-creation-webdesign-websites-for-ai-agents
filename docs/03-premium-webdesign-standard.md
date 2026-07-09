# Premium Webdesign Standard

Premium means there are no known obvious defects and the experience feels intentional at macro and micro levels.

## Premium is not

- Expensive-looking gradients.
- Huge typography with no hierarchy.
- Dark mode by default.
- Purple accents by default.
- Generic glassmorphism.
- Template sections with replaced text.
- Animation everywhere.
- Desktop screenshots only.

## Premium is

- Clear positioning.
- Strong composition.
- Distinct visual language.
- Excellent typography.
- Controlled color and contrast.
- Responsive layouts that feel designed, not compressed.
- Useful motion.
- Fine details checked.
- Trust-building proof.
- Fast, stable, accessible implementation.

## Visual system rules

### Typography

- Choose typefaces intentionally.
- Define display, heading, body, label, and numeric styles.
- Use line height for readability, not visual density only.
- Avoid tiny uppercase labels unless contrast and spacing are strong.
- Test headings and body copy at 320px.
- Prevent orphaned single words in major headlines when possible.

### Color

- Define tokens before styling components.
- Check text on every background state.
- Never assume white text works on a saturated button.
- Use accent colors for meaning and focus, not random decoration.
- Test light and dark sections separately.

### Composition

- Use a deliberate grid.
- Vary section rhythm while preserving system consistency.
- Create focal points.
- Avoid equal-weight blocks everywhere.
- Use whitespace as structure, not leftover space.
- Align CTAs, proof, and copy with the user's reading flow.

### Imagery and iconography

- Images must support the offer or mood.
- Avoid generic stock images unless heavily art-directed.
- Icons must share stroke, fill, radius, and metaphor style.
- Decorative graphics must not reduce readability.

### Motion

- Motion must explain hierarchy, state, or progression.
- Keep animation duration short enough to avoid blocking use.
- Respect `prefers-reduced-motion`.
- Avoid scroll-jacking.
- Avoid infinite decorative motion near text-heavy areas.

## Micro-detail inspection list

Inspect every page for:

- Button text contrast.
- Link contrast and underline or clear affordance.
- Hover state readability.
- Focus ring visibility and clipping.
- Active and disabled states.
- Form label association.
- Placeholder contrast and meaning.
- Error message placement.
- Success confirmation clarity.
- Long names, long emails, long company names, and long headlines.
- Empty states.
- Loading states.
- Sticky header overlap.
- Anchor offset.
- Footer link spacing.
- Card heights and alignment.
- Text over image or gradient contrast.
- Mobile menu scroll behavior.
- Modal scroll lock and close behavior.
- Z-index conflicts.
- Horizontal overflow.

## Visual approval matrix

Minimum screenshot widths:

- 320: smallest practical mobile.
- 390: common modern mobile.
- 768: tablet portrait.
- 1366: common laptop.
- 1920: large desktop.

For each width, review:

- Full page.
- Header and navigation state.
- Hero.
- CTA group.
- Forms.
- Dense card sections.
- Footer.

## Scoring rubric

Use a 1 to 5 score for each category:

- Concept and differentiation.
- Visual hierarchy.
- Typography.
- Color and contrast.
- Layout and spacing.
- Responsive behavior.
- Interaction states.
- Accessibility.
- Performance risk.
- Production readiness.

Release standard:

- No category below 4.
- No critical accessibility, contrast, route, form, or mobile issue.
- All known high-severity issues fixed or explicitly accepted by the user.
