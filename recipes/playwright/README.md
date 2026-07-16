# Playwright QA Recipes

These files are copyable starter tests for future website projects. They assume Playwright Test and, for accessibility checks, `@axe-core/playwright`.

## Install example

```bash
npm install -D @playwright/test @axe-core/playwright
npx playwright install
```

## Common usage

```bash
BASE_URL=http://localhost:3000 ROUTES=/,/contact npx playwright test recipes/playwright/visual-qa.spec.ts
BASE_URL=https://example.com ROUTES=/,/contact npx playwright test recipes/playwright/production-smoke.spec.ts
BASE_URL=https://example.com ROUTES=/,/contact npx playwright test recipes/playwright/accessibility-axe.spec.ts
```

## Intake form example

```bash
BASE_URL=https://example.com \
FORM_ROUTE=/contact \
FORM_FIELDS='{"input[name=name]":"QA User","input[name=email]":"qa@example.com","textarea[name=message]":"Playwright QA message"}' \
FORM_SUBMIT_SELECTOR='button[type=submit]' \
INTAKE_API_PATTERN='/api/intake' \
npx playwright test recipes/playwright/form-intake.spec.ts
```

Adapt selectors to the target project. Do not treat passing automation as proof of visual excellence. Manual screenshot review and the scoring rubric are still required.

## State contract regression

state-contract-regression.spec.ts is the generic production-release baseline for route and state coverage. Copy it into the target project's Playwright suite, declare the state matrix, and add project-specific contracts without removing the generic accessibility, overflow, semantic, console, and tracking safeguards.
