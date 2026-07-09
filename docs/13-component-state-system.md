# Component and State System

Premium quality fails when components are designed only in their default state. Every interactive component must be checked across real states, real content lengths, keyboard use, touch use, loading, failure, and small viewports.

## Universal state matrix

Apply this matrix to every relevant component:

- Default: readable, aligned, and visually consistent with the design direction.
- Hover: visible but not dependent on hover for meaning.
- Focus-visible: obvious keyboard outline or equivalent focus treatment.
- Active: immediate pressed or selected feedback.
- Disabled: visibly unavailable and still readable.
- Loading: prevents duplicate action and explains what is happening.
- Success: confirms the completed action.
- Error: explains the problem and how to recover.
- Empty: handles no data, no results, or unavailable content.
- Long content: does not overlap, clip, or destroy hierarchy.
- Mobile: works at 320 and 390 widths.
- Reduced motion: respects `prefers-reduced-motion`.

## Navigation

Required checks:

- Desktop nav has clear grouping and a visible active or current page state.
- Mobile nav can open, close, trap focus when modal-style, and return focus to the trigger.
- Menu items have enough touch target area.
- Sticky nav does not cover anchor targets or form fields.
- Logo link, primary CTA, and menu controls have accessible names.
- Navigation remains usable when labels wrap or translations are longer.

Failure signs:

- Mobile menu overlaps the viewport with no scroll.
- CTA disappears below 390 width.
- Focus outline is hidden by `overflow: hidden`.
- Dropdown closes before keyboard users can choose an item.

## Hero section

Required checks:

- Headline states a specific promise.
- Subhead explains audience, mechanism, or proof.
- Primary CTA is visible in the first viewport on mobile unless the page type intentionally delays action.
- Secondary CTA is visually secondary, not competing.
- Decorative visuals do not reduce text contrast.
- Hero works with long words, real numbers, and real company names.

Failure signs:

- The hero could fit any company.
- The visual device is more prominent than the value proposition.
- CTAs wrap into unreadable fragments.
- Mobile hero is just a compressed desktop composition.

## Buttons and links

Required checks:

- Text contrast is clear in default, hover, active, disabled, and loading states.
- Primary and secondary buttons are visually distinct.
- Focus-visible state is not removed.
- Disabled state is not the only way to communicate loading.
- Links are identifiable without relying only on color in dense text.
- Button labels use outcome language when possible.

Failure signs:

- Button text color is close to button background.
- Hover state lowers contrast.
- Icon-only buttons lack accessible names.
- Buttons use vague labels like `Submit` when the user needs context.

## Forms

Required checks:

- Every input has a visible label or an accessible label plus persistent context.
- Required fields are indicated without relying only on color.
- Errors appear next to the field and are summarized when needed.
- Success state is visible and specific.
- Loading state prevents duplicate submissions.
- Keyboard tab order follows the visual order.
- Inputs are not smaller than comfortable touch size on mobile.
- API failure has a recovery path.

Failure signs:

- Placeholder is used as the only label.
- Error text appears after submit but focus stays at the button.
- Form looks complete but network request fails silently.
- Autofill colors make text unreadable.

## Cards and content modules

Required checks:

- Card hierarchy is clear: title, metadata, description, proof, action.
- Equal-height layouts do not create excessive empty space on mobile.
- Long titles wrap cleanly.
- Clickable cards have one predictable interactive target.
- Hover elevation does not cause layout shift.

Failure signs:

- Cards are interchangeable and generic.
- Icons are decorative but look like controls.
- Text clips after two lines without a route to full content.

## Modals, drawers, and overlays

Required checks:

- Opening control has an accessible name.
- Focus moves into the overlay and returns to the trigger on close.
- Escape closes non-critical overlays.
- Body scroll is managed intentionally.
- Overlay content scrolls on small screens.
- Close button is always visible and reachable.

Failure signs:

- Background remains keyboard-focusable.
- Modal extends beyond 320 width.
- Close control has poor contrast or no accessible name.

## Accordions, tabs, and disclosures

Required checks:

- State is announced with semantic controls where possible.
- Keyboard operation works.
- Open and closed states are visually distinct.
- Content height transitions do not cut off text.
- Deep links or default-open states are considered for important content.

Failure signs:

- FAQ answers are hidden from users who cannot operate custom controls.
- Animated height clips long content.
- Active tab contrast is too subtle.

## Footer

Required checks:

- Contact path, legal links, and important navigation are easy to find.
- Footer does not become a dumping ground for unrelated links.
- Links have readable contrast.
- Mobile footer groups are scannable.

Failure signs:

- Footer repeats nav without helping the user choose next action.
- Social icons have no labels.
- Legal or privacy links are missing for production contexts that need them.
