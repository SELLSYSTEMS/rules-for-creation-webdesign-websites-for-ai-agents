# Anti-Patterns and Failure Modes

This file lists common failures and the rule that prevents each one.

## Design anti-patterns

### Generic premium skin

Failure: The page uses gradients, blur, and big type but has no specific concept.

Prevention: Define audience, proof, visual metaphor, and section purpose before design.

### Invisible CTA text

Failure: Button text color is too close to the button background.

Prevention: Check contrast for every button state at every viewport.

### Desktop-only design

Failure: Desktop looks acceptable but mobile is cramped, clipped, or visually weak.

Prevention: Design and inspect 320 and 390 widths as first-class layouts.

### Decoration fights content

Failure: Shapes, gradients, images, or motion reduce readability.

Prevention: Content hierarchy wins over decoration.

### Same section repeated

Failure: Every section is a centered heading plus cards.

Prevention: Vary rhythm based on content purpose: proof, explanation, comparison, process, case narrative, CTA.

## UX anti-patterns

### CTA without user readiness

Failure: Every button asks for the same commitment even when the user needs more proof.

Prevention: Match CTAs to stage: learn, compare, see proof, contact, start.

### Hidden form failure

Failure: Submit fails but the user sees no useful message.

Prevention: Implement loading, success, error, retry, and duplicate-submit prevention.

### Sticky header collision

Failure: Anchors or focus targets hide under fixed navigation.

Prevention: Test anchor navigation and focus with sticky UI active.

### Keyboard trap or dead end

Failure: Menus or modals cannot be exited by keyboard.

Prevention: Test keyboard path manually.

## Implementation anti-patterns

### Global overflow masking

Failure: `overflow-x: hidden` hides a broken layout.

Prevention: Find and fix the overflowing element.

### Fixed-height content cards

Failure: Long content clips or overlaps.

Prevention: Use flexible layout and test long content.

### Unbounded observers and timers

Failure: Scroll or resize logic hurts performance.

Prevention: Bound, debounce, clean up, and avoid if CSS can solve it.

### Infrastructure overreach

Failure: Agent changes SSL, nginx, certbot, DNS, CDN, redirects, or proxy while doing design work.

Prevention: Infrastructure is out of scope unless explicitly requested.

## Process anti-patterns

### Claiming premium without evidence

Failure: Agent says the site is ready without screenshots, accessibility checks, or route verification.

Prevention: Use release gates and reports.

### Context flooding

Failure: Agent pastes huge outputs and triggers context overflow.

Prevention: Write artifacts to files, summarize, and chunk work.

### Public repo contamination

Failure: Agent copies private project files into a public rules repo.

Prevention: Start from a clean directory and scan before commit.
