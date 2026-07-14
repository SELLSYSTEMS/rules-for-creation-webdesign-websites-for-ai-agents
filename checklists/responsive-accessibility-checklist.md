# Responsive and Accessibility Checklist

## Responsive

- [ ] 320px layout works.
- [ ] 390px layout works.
- [ ] 768px layout works.
- [ ] 1366px layout works.
- [ ] 1920px layout works.
- [ ] No horizontal overflow.
- [ ] No clipped content.
- [ ] No unreadable wrapped headings.
- [ ] Navigation works on mobile.
- [ ] Forms are usable on mobile.
- [ ] Tap targets are comfortable.

## Accessibility

- [ ] One clear `h1` exists.
- [ ] Heading order is logical.
- [ ] Landmarks are present.
- [ ] Links and buttons have names.
- [ ] Form fields have labels.
- [ ] Error messages are clear.
- [ ] Keyboard reaches every control.
- [ ] Focus order is logical.
- [ ] Focus indicator is visible.
- [ ] Focus is not hidden by sticky elements.
- [ ] Color contrast is checked.
- [ ] Reduced motion is respected.
- [ ] Images have appropriate alt text.
- [ ] Automated accessibility scan has no unresolved critical issues.
- [ ] Human accessibility review was performed.

## State-aware additions

- [ ] Repeat the checklist for query-selected, hash-targeted, expanded, error, and success states.
- [ ] Check 320, 390, 768, 1366, and 1920 widths.
- [ ] Assert critical heading line count or block height at each breakpoint.
- [ ] Check text over gradients, images, transparency, and filters manually.
- [ ] Treat serious or critical axe incomplete results as unresolved.
- [ ] Assert exactly one skip link and verify its focused geometry is fully visible.
- [ ] Reject aria-label on generic div or span without a valid role.
- [ ] Reject tabindex added to non-interactive visual cards.
- [ ] Keep responsive composition in CSS instead of inline-important script patches.
