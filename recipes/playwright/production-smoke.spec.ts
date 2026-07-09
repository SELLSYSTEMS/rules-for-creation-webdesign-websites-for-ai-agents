import { expect, test } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const routes = (process.env.ROUTES ?? '/').split(',').map((route) => route.trim()).filter(Boolean);

function urlFor(route: string): string {
  return new URL(route, baseURL).toString();
}

for (const route of routes) {
  test(`production smoke ${route}`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });

    const response = await page.goto(urlFor(route), { waitUntil: 'domcontentloaded' });
    expect(response?.ok(), `Route did not load successfully: ${route}`).toBeTruthy();
    await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);

    await expect(page).toHaveTitle(/\S/);

    const badLinks = await page.locator('a[href]').evaluateAll((links) => links
      .map((link) => {
        const anchor = link as HTMLAnchorElement;
        const label = (anchor.textContent ?? anchor.getAttribute('aria-label') ?? anchor.title ?? '').replace(/\s+/g, ' ').trim();
        return { href: anchor.getAttribute('href') ?? '', label };
      })
      .filter((link) => !link.label || link.href === '#' || link.href.toLowerCase().startsWith('javascript:'))
    );

    const unnamedControls = await page.locator('button,input,select,textarea,[role="button"],[role="link"]').evaluateAll((nodes) => nodes
      .map((node) => {
        const element = node as HTMLElement;
        const label = (
          element.getAttribute('aria-label') ??
          element.getAttribute('aria-labelledby') ??
          element.getAttribute('title') ??
          (element as HTMLInputElement).value ??
          element.textContent ??
          ''
        ).replace(/\s+/g, ' ').trim();
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          type: element.getAttribute('type') ?? '',
          label,
          visible: rect.width > 0 && rect.height > 0
        };
      })
      .filter((item) => item.visible && !item.label)
    );

    const smallTargets = await page.locator('a,button,input,select,textarea,[role="button"],[role="link"]').evaluateAll((nodes) => nodes
      .map((node) => {
        const element = node as HTMLElement;
        const rect = element.getBoundingClientRect();
        const label = (element.textContent ?? element.getAttribute('aria-label') ?? element.getAttribute('title') ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
        return {
          tag: element.tagName.toLowerCase(),
          label,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          visible: rect.width > 0 && rect.height > 0
        };
      })
      .filter((item) => item.visible && (item.width < 24 || item.height < 24))
      .slice(0, 20)
    );

    expect(badLinks, JSON.stringify(badLinks, null, 2)).toEqual([]);
    expect(unnamedControls, JSON.stringify(unnamedControls, null, 2)).toEqual([]);
    expect(smallTargets, JSON.stringify(smallTargets, null, 2)).toEqual([]);
    expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
  });
}
