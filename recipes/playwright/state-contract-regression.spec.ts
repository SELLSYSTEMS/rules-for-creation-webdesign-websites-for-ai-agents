import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

type StateCase = {
  name: string;
  path: string;
  actions?: Array<{ type: 'click' | 'fill'; selector: string; value?: string }>;
  waitFor?: string;
  requiredSelectors?: string[];
  forbiddenClassPairs?: Array<[string, string]>;
};

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const GOOGLE_TAG_ID = process.env.GOOGLE_TAG_ID || '';
const CAPTURE_APPROVAL = process.env.CAPTURE_APPROVAL === '1';
const widths = [320, 390, 768, 1366, 1920];

const defaultStates: StateCase[] = [
  { name: 'home-default', path: '/' },
  { name: 'contact-default', path: '/contact/' },
  { name: 'contact-selected', path: '/contact/?service=example&utm_source=release-gate&gclid=test-click#contact-form' },
];

const states: StateCase[] = process.env.STATE_MATRIX_JSON
  ? JSON.parse(process.env.STATE_MATRIX_JSON)
  : defaultStates;

const isBlockingImpact = (impact: string | null) =>
  impact === 'serious' || impact === 'critical';

for (const state of states) {
  for (const width of widths) {
    test(state.name + ' at ' + width, async ({ page }, testInfo) => {
      const consoleErrors: string[] = [];
      page.on('console', message => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('pageerror', error => consoleErrors.push(error.message));

      const response = await page.goto(new URL(state.path, BASE_URL).toString(), {
        waitUntil: 'networkidle',
      });

      expect(response, 'Navigation must return a response').not.toBeNull();
      expect(response?.status(), 'Critical route must not return an HTTP error').toBeLessThan(400);

      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(() => document.fonts.ready);

      for (const action of state.actions || []) {
        if (action.type === 'click') await page.locator(action.selector).click();
        if (action.type === 'fill') await page.locator(action.selector).fill(action.value || '');
      }

      if (state.waitFor) await page.locator(state.waitFor).waitFor();
      for (const selector of state.requiredSelectors || []) {
        await expect(page.locator(selector)).toBeVisible();
      }

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth, 'No document-level horizontal overflow').toBeLessThanOrEqual(
        overflow.clientWidth + 1
      );

      const invalidGenericAria = page.locator(
        'div[aria-label]:not([role]), span[aria-label]:not([role])'
      );
      await expect(invalidGenericAria, 'Generic labeled nodes need valid semantics').toHaveCount(0);

      const fakeTabStops = page.locator(
        '[tabindex="0"]:not(a[href]):not(button):not(input):not(select):not(textarea):not(summary):not([contenteditable="true"]):not([role])'
      );
      await expect(fakeTabStops, 'Do not make non-interactive visual nodes keyboard stops').toHaveCount(0);

      const skipLinks = page.locator('a[href^="#"][class*="skip"]');
      await expect(skipLinks, 'Provide exactly one skip link').toHaveCount(1);
      await skipLinks.first().focus();
      const skipBox = await skipLinks.first().boundingBox();
      expect(skipBox, 'Focused skip link must have visible geometry').not.toBeNull();
      expect(skipBox!.x).toBeGreaterThanOrEqual(0);
      expect(skipBox!.y).toBeGreaterThanOrEqual(0);
      expect(skipBox!.x + skipBox!.width).toBeLessThanOrEqual(width + 1);

      for (const pair of state.forbiddenClassPairs || []) {
        await expect(
          page.locator('.' + pair[0] + '.' + pair[1]),
          'Forbidden class combination: ' + pair.join(' + ')
        ).toHaveCount(0);
      }

      const axe = await new AxeBuilder({ page }).analyze();
      const blockingViolations = axe.violations.filter(item => isBlockingImpact(item.impact));
      const blockingIncomplete = axe.incomplete.filter(item => isBlockingImpact(item.impact));
      expect(blockingViolations, 'Serious and critical axe violations block release').toEqual([]);
      expect(
        blockingIncomplete,
        'Serious and critical axe incomplete results require resolution'
      ).toEqual([]);

      if (GOOGLE_TAG_ID) {
        const observed = await page.evaluate(tagId => {
          const loaders = Array.from(document.scripts)
            .map(script => script.src)
            .filter(src => src.includes('googletagmanager.com/gtag/js') && src.includes(tagId));
          const layer = (window as Window & { dataLayer?: ArrayLike<unknown>[] }).dataLayer || [];
          const configs = Array.from(layer).filter(entry => {
            const row = entry as unknown as { 0?: unknown; 1?: unknown };
            return row && row[0] === 'config' && row[1] === tagId;
          });
          return { loaderCount: loaders.length, configCount: configs.length };
        }, GOOGLE_TAG_ID);

        expect(observed.loaderCount, 'Approved Google tag loader must exist exactly once').toBe(1);
        expect(observed.configCount, 'Approved Google tag config must exist exactly once').toBe(1);
      }

      if (CAPTURE_APPROVAL) {
        await page.screenshot({
          path: testInfo.outputPath(state.name + '-' + width + '.png'),
          fullPage: true,
        });
      }

      expect(consoleErrors, 'Console and uncaught errors must be resolved').toEqual([]);
    });
  }
}
