# Implementation Quality Rules

Good visual design can still fail through poor implementation. These rules prevent that.

## HTML and semantics

- Use semantic elements before generic containers.
- Use buttons for actions and links for navigation.
- Keep heading levels logical.
- Use lists for lists.
- Use labels for inputs.
- Use descriptive alt text for meaningful images.
- Avoid empty interactive elements.

## CSS rules

- Use design tokens through CSS variables or equivalent theme primitives.
- Use mobile-first media queries unless there is a clear reason not to.
- Avoid magic numbers that only work for one screenshot.
- Avoid `overflow: hidden` on `body` or large wrappers as a bug mask.
- Avoid fixed heights for copy-heavy blocks.
- Use `min()`, `max()`, `clamp()`, and container-aware layouts carefully.
- Keep z-index values organized.
- Respect `prefers-reduced-motion`.

## JavaScript rules

- Avoid JavaScript for layout that CSS can handle.
- Keep event listeners bounded and cleaned up.
- Avoid unbounded observers and intervals.
- Debounce expensive resize or scroll handlers.
- Make async state visible: loading, success, error, retry.
- Do not block page usability with decorative scripts.

## Forms and API paths

For forms, check:

- Required fields.
- Input type correctness.
- Label association.
- Validation before submit.
- Server error handling.
- Network failure handling.
- Success confirmation.
- Duplicate submit prevention.
- Real production path, not only local mock.

If the site has `/api/intake` or another production endpoint, verify the exact deployed path before release.

## Routing and redirects

Check:

- Canonical route loads.
- Trailing slash behavior.
- Navigation links.
- CTA destinations.
- Anchor offsets.
- 404 behavior.
- Redirect loops.
- HTTP to HTTPS behavior only when explicitly in scope.

Do not change SSL, certbot, nginx, DNS, proxy, or CDN settings unless the user explicitly requests infrastructure work.

## Performance implementation

Protect Core Web Vitals:

- Optimize hero media.
- Avoid layout shifts from late-loading images or fonts.
- Use explicit image dimensions where appropriate.
- Keep JavaScript small.
- Avoid blocking third-party scripts.
- Lazy-load below-fold heavy media.
- Preload only truly critical assets.
- Avoid large animation libraries for simple effects.

## Error handling

Every user-facing request needs clear recovery:

- What happened.
- Whether the user's data is preserved.
- What the user can do next.
- How to retry or contact support.

Never hide failures in the console only.
