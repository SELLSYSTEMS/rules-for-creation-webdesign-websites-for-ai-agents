import { expect, test } from '@playwright/test';

const baseURL = process.env.QA_BASE_URL ?? 'http://127.0.0.1:3000';
const path = process.env.QA_PATH ?? '/contact/';
const regionSelector = process.env.QA_REGION ?? '[data-qa="process-rail"]';
const headingSelector = process.env.QA_HEADING ?? '[data-qa="process-rail-heading"]';
const widths = [320, 390, 768, 1366, 1920] as const;

test.use({ reducedMotion: 'reduce' });

for (const width of widths) {
  test(`visible rail text is contained at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
    await page.goto(new URL(path, baseURL).toString(), { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts?.ready;
      (document.activeElement as HTMLElement | null)?.blur();
    });

    const metrics = await page.locator(regionSelector).evaluate((region, selector) => {
      const heading = region.querySelector<HTMLElement>(selector);
      if (!heading) throw new Error(`Missing heading: ${selector}`);
      const outer = region.getBoundingClientRect();
      const inner = heading.getBoundingClientRect();
      const textRects = [...heading.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE ? node.textContent?.trim() : true)
        .map((node) => {
          const range = document.createRange();
          range.selectNode(node);
          return range.getBoundingClientRect();
        })
        .filter((rect) => rect.width > 0 && rect.height > 0);

      return {
        top: inner.top - outer.top,
        left: inner.left - outer.left,
        right: outer.right - inner.right,
        textContained: textRects.every((rect) =>
          rect.left >= inner.left - 0.5 && rect.right <= inner.right + 0.5 &&
          rect.top >= inner.top - 0.5 && rect.bottom <= inner.bottom + 0.5
        ),
      };
    }, headingSelector);

    expect(metrics.top).toBeGreaterThanOrEqual(12);
    expect(metrics.left).toBeGreaterThanOrEqual(12);
    expect(metrics.right).toBeGreaterThanOrEqual(12);
    expect(metrics.textContained).toBe(true);
  });
}
