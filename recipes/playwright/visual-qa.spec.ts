import { expect, test } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const routes = (process.env.ROUTES ?? '/').split(',').map((route) => route.trim()).filter(Boolean);
const widths = (process.env.VIEWPORT_WIDTHS ?? '320,390,768,1366,1920').split(',').map((width) => Number(width.trim())).filter(Boolean);
const viewportHeight = Number(process.env.VIEWPORT_HEIGHT ?? '900');

function urlFor(route: string): string {
  return new URL(route, baseURL).toString();
}

function screenshotName(route: string, width: number): string {
  const cleanRoute = route.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home';
  return `${cleanRoute}-${width}.png`;
}

for (const route of routes) {
  for (const width of widths) {
    test(`visual QA ${route} at ${width}px`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: string[] = [];

      page.on('console', (message) => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('pageerror', (error) => pageErrors.push(error.message));
      page.on('requestfailed', (request) => {
        const failure = request.failure();
        failedRequests.push(`${request.method()} ${request.url()} ${failure?.errorText ?? 'request failed'}`);
      });

      await page.setViewportSize({ width, height: viewportHeight });
      const response = await page.goto(urlFor(route), { waitUntil: 'domcontentloaded' });
      expect(response?.ok(), `Route did not load successfully: ${route}`).toBeTruthy();
      await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);

      const overflowOffenders = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth;
        return Array.from(document.body.querySelectorAll<HTMLElement>('*'))
          .map((element) => {
            const rect = element.getBoundingClientRect();
            const text = (element.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
            return {
              tag: element.tagName.toLowerCase(),
              id: element.id,
              className: typeof element.className === 'string' ? element.className.slice(0, 120) : '',
              text,
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width)
            };
          })
          .filter((item) => item.width > 0 && (item.left < -1 || item.right > viewportWidth + 1))
          .slice(0, 20);
      });

      expect(overflowOffenders, JSON.stringify(overflowOffenders, null, 2)).toEqual([]);
      expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
      expect(pageErrors, `Page errors on ${route}`).toEqual([]);
      expect(failedRequests, `Failed requests on ${route}`).toEqual([]);

      await expect(page).toHaveScreenshot(screenshotName(route, width), {
        animations: 'disabled',
        caret: 'hide',
        fullPage: true,
        timeout: 15000
      });
    });
  }
}
