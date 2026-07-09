# Research Basis

This ruleset is based on public standards and industry guidance. Agents should treat these sources as minimum standards, not as a ceiling.

## 99designs quality standard

Source: https://support.99designs.com/hc/en-us/articles/204862935-Quality-Standards

Distilled rules:

- Quality design requires execution of typography, visual hierarchy, composition, and color.
- A design must be visually appealing and functional for the client's purpose.
- Strong work shows conceptual thought and avoids generic execution.
- Deliverables must show technical competence and be usable in the expected format.
- Communication and guidance are part of professional design quality.

Agent implication:

- Do not ship generic templates.
- Do not rely on decoration without concept.
- Do not ignore technical deliverables, responsive behavior, or client use case.

## WCAG 2.2

Source: https://www.w3.org/TR/WCAG22/

Distilled rules:

- Accessibility must address perceivable, operable, understandable, and robust content.
- Success criteria are testable and apply across devices.
- Agents should target WCAG 2.2 AA unless the user defines a different standard.

Agent implication:

- Check contrast, semantic structure, keyboard access, focus visibility, labels, error identification, reduced motion, reflow, target size, and focus not obscured.
- Automated tools are useful but not sufficient.

## W3C accessibility evaluation guidance

Source: https://www.w3.org/WAI/test-evaluate/

Distilled rules:

- Evaluate accessibility early and throughout design and development.
- Tools alone cannot determine whether a site conforms.
- Human evaluation is required.

Agent implication:

- Run automated checks, then manually inspect keyboard paths, visual focus, labels, content meaning, and responsive behavior.

## Core Web Vitals

Source: https://web.dev/articles/vitals

Distilled rules:

- LCP target: at or below 2.5 seconds.
- INP target: at or below 200 milliseconds.
- CLS target: at or below 0.1.
- Measure the 75th percentile across mobile and desktop when using field data.

Agent implication:

- Avoid oversized media, layout shifts, blocking scripts, heavy animation, and expensive hydration.
- Do not optimize only for desktop screenshots.

## Nielsen Norman Group usability heuristics

Source: https://www.nngroup.com/articles/ten-usability-heuristics/

Distilled rules:

- Keep users informed about system status.
- Match real-world language and conventions.
- Provide user control and recovery paths.
- Maintain consistency and standards.
- Prevent errors before they happen.
- Prefer recognition over recall.
- Support efficient use.
- Keep interfaces focused and useful.
- Make errors clear and recoverable.
- Provide help where needed.

Agent implication:

- Form states, validation, loading states, confirmation messages, and navigation feedback are not optional details.

## GitHub secret scanning and sensitive-data guidance

Sources:

- https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning
- https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository

Distilled rules:

- Hardcoded credentials in repositories are targets.
- Public repositories may be scanned for secrets, but scanning is not a replacement for prevention.
- If a secret leaks, revoke or rotate it immediately.
- Rewriting history has side effects and should be handled carefully.
- `.gitignore`, environment variables, secret managers, and pre-commit scanning help prevent leaks.

Agent implication:

- Never commit secrets or private configuration.
- Never assume deletion from the current tree is enough after exposure.

## Playwright visual testing guidance

Source: https://playwright.dev/docs/test-snapshots

Distilled rules:

- Browser screenshots can be compared against expected baselines.
- Rendering can vary by operating system, browser, fonts, and hardware.
- Visual tests must run in a consistent environment.

Agent implication:

- Use screenshots for evidence, but inspect them with human judgment.
- Keep baselines environment-specific and avoid false confidence.
## Additional v2 references for from-scratch website creation

Use these sources as stable baseline material when creating a new website from zero:

- GOV.UK Service Manual and Design System: emphasizes user needs, clarity, accessibility, simple journeys, and evidence-based service quality.
- W3C WAI Forms Tutorial: establishes form labels, instructions, validation, grouping, and accessible error handling.
- MDN Accessibility and semantic HTML guidance: reinforces native controls, semantic structure, keyboard access, and accessible names.
- Material Design layout guidance: useful for responsive layout grids, adaptive behavior, spacing systems, and component state thinking.
- Playwright documentation for screenshots and assertions: supports repeatable viewport checks and visual regression workflows.

These are not aesthetic references by themselves. They are guardrails. Premium design still requires a distinctive concept, strong art direction, precise typography, intentional spacing, original composition, and real proof structure.
