# Agent Operating Model

The agent must run website work as a controlled production process, not as a single creative guess.

## Phase 0: Scope and safety

Define:

- Repository or project path.
- Public or private status.
- Pages and routes in scope.
- Infrastructure in scope or explicitly out of scope.
- Required browsers and viewport widths.
- Accessibility target.
- Performance target.
- Release environment.
- Prohibited actions.

Default prohibited actions:

- SSL, certbot, nginx, DNS, reverse proxy, Cloudflare, deployment, payment, auth, database, or production API changes unless explicitly requested.
- Destructive git operations.
- Secret or `.env` handling in chat.
- Copying private project artifacts into public repositories.

## Phase 1: Brief

Use `templates/website-brief.md`.

A brief must answer:

- Who is the page for?
- What action should they take?
- What must they believe before taking that action?
- What proof is available?
- What objections must be handled?
- What tone should the brand communicate?
- What pages, forms, and API paths must work?

No brief means no reliable definition of premium.

## Phase 2: Research and references

Research must produce patterns, not copying.

Capture:

- Navigation structure.
- Hero composition.
- Proof and trust devices.
- CTA strategy.
- Case-study structure.
- Use of motion.
- Responsive behavior.
- Accessibility risks.
- Performance tradeoffs.

Do not copy a competitor's visual identity. Extract principles.

## Phase 3: Design direction

Before implementation, define:

- Positioning sentence.
- Visual metaphor or layout idea.
- Typography direction.
- Color logic.
- Spacing scale.
- Component style.
- Motion principle.
- Image and icon style.
- Conversion path.

A strong direction can be described before code exists.

## Phase 4: Design system

Create or identify:

- Design tokens: color, type, spacing, radius, shadow, motion, z-index.
- Component inventory: buttons, links, cards, navigation, forms, modals, accordions, badges, stats, testimonials, case cards.
- State inventory: default, hover, focus, active, disabled, loading, success, error, empty, long text, small screen.
- Breakpoint behavior: 320, 390, 768, 1366, 1920.

Do not style sections independently without a system.

## Phase 5: Implementation

Implementation must be mobile-first unless the user explicitly requests otherwise.

Rules:

- Use semantic landmarks and headings.
- Keep visual hierarchy explicit.
- Use CSS variables for tokens.
- Keep content readable before animation.
- Use progressive enhancement.
- Avoid unnecessary JavaScript.
- Do not hide layout bugs with global overflow clipping.
- Avoid hardcoded heights for content-heavy sections.

## Phase 6: QA

Required checks:

- Screenshots at 320, 390, 768, 1366, and 1920 widths.
- Header, nav, hero, CTAs, forms, footer, and any sticky elements.
- No horizontal overflow.
- Keyboard navigation.
- Focus visibility.
- Contrast of text, buttons, links, and overlays.
- Reduced motion behavior.
- Console errors.
- Failed network requests.
- Route and anchor behavior.
- API and form behavior in intended environment.

## Phase 7: Report

The final report must state:

- What changed.
- What was checked.
- What remains risky or unchecked.
- Exact files changed.
- Whether the site is release-ready or blocked.

Do not use vague claims like "looks good" without evidence.
