# Responsive UX and Accessibility Rules

A site that fails mobile or accessibility is not premium.

## Required viewport matrix

Check at minimum:

- 320px width.
- 390px width.
- 768px width.
- 1366px width.
- 1920px width.

Use real content length where possible. Do not test only perfect short text.

## Responsive layout rules

- Start with mobile hierarchy, not desktop compression.
- Do not use fixed widths that exceed the viewport.
- Avoid hardcoded heights for text sections.
- Use fluid type carefully with minimum and maximum bounds.
- Ensure media scales without cropping important content.
- Keep CTA groups usable when they wrap.
- Keep card grids readable when reduced to one column.
- Check section padding at each breakpoint.
- Check sticky header height and safe-area behavior.
- Check orientation and small viewport height where relevant.

## Common mobile failures

- Hero headline too large and pushed below fold.
- CTA buttons wrap badly or become unreadable.
- Cards have uneven spacing or clipped content.
- Horizontal overflow from decorative elements.
- Fixed background or absolute art blocks content.
- Navigation drawer is taller than viewport and cannot scroll.
- Footer columns collapse without enough spacing.
- Forms use tiny inputs or cramped labels.

## Accessibility target

Default target: WCAG 2.2 AA intent.

Automated tools can find many issues, but manual checks are required.

## Manual accessibility checks

Check:

- Page has one clear `h1`.
- Heading order is meaningful.
- Landmarks exist: header, nav, main, footer where appropriate.
- Links and buttons have accessible names.
- Form fields have labels.
- Error messages identify the field and problem.
- Keyboard can reach every interactive element.
- Focus order follows visual order.
- Focus indicator is visible and not hidden under sticky UI.
- Modals trap focus and restore focus on close.
- Menus can be opened and closed with keyboard.
- Reduced motion is respected.
- Text can reflow without horizontal scrolling.
- Images have useful alt text or empty alt when decorative.

## Contrast rules

Check contrast for:

- Body text.
- Small labels.
- Text on buttons.
- Text over images.
- Text over gradients.
- Disabled states.
- Placeholder text.
- Focus rings.
- Error and success messages.

Button text that is close to the button background color is a critical defect.

## Interaction state rules

Every interactive component needs:

- Default state.
- Hover state when pointer is available.
- Focus-visible state.
- Active state where useful.
- Disabled state when applicable.
- Loading state when async.
- Error state when validation or request can fail.
- Success state when action completes.

## Content zoom and text resizing

The site should remain usable when users zoom or increase text size. Avoid layouts that depend on exact text length, fixed card height, or clipped containers.
