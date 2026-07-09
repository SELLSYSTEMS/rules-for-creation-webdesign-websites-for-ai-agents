import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const routes = (process.env.ROUTES ?? '/').split(',').map((route) => route.trim()).filter(Boolean);

function urlFor(route: string): string {
  return new URL(route, baseURL).toString();
}

for (const route of routes) {
  test(`axe accessibility ${route}`, async ({ page }) => {
    const response = await page.goto(urlFor(route), { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), `Route did not load successfully: ${route}`).toBeTruthy();
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.description,
      nodes: violation.nodes.map((node) => ({
        target: node.target,
        failureSummary: node.failureSummary
      }))
    }));

    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });
}
