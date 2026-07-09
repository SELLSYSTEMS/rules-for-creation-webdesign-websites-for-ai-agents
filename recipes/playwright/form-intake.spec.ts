import { expect, test } from '@playwright/test';

const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
const formRoute = process.env.FORM_ROUTE ?? '';
const submitSelector = process.env.FORM_SUBMIT_SELECTOR ?? 'button[type="submit"],input[type="submit"]';
const apiPattern = process.env.INTAKE_API_PATTERN ?? '';
const successSelector = process.env.FORM_SUCCESS_SELECTOR ?? '';

function urlFor(route: string): string {
  return new URL(route, baseURL).toString();
}

function formFields(): Record<string, string> {
  if (!process.env.FORM_FIELDS) {
    return {
      'input[name="name"]': 'QA User',
      'input[name="email"]': 'qa@example.com',
      'textarea[name="message"]': 'Playwright intake QA message'
    };
  }
  return JSON.parse(process.env.FORM_FIELDS) as Record<string, string>;
}

test('intake form submits and exposes feedback', async ({ page }) => {
  test.skip(!formRoute, 'Set FORM_ROUTE to enable this recipe.');

  const response = await page.goto(urlFor(formRoute), { waitUntil: 'domcontentloaded' });
  expect(response?.ok(), `Form route did not load successfully: ${formRoute}`).toBeTruthy();

  for (const [selector, value] of Object.entries(formFields())) {
    const field = page.locator(selector).first();
    await expect(field, `Missing form field: ${selector}`).toBeVisible();
    await field.fill(value);
  }

  const submit = page.locator(submitSelector).first();
  await expect(submit, `Missing submit control: ${submitSelector}`).toBeVisible();
  await expect(submit).toBeEnabled();

  const apiRequestPromise = apiPattern
    ? page.waitForRequest((request) => request.url().includes(apiPattern), { timeout: 10000 }).catch(() => null)
    : Promise.resolve(null);

  await submit.click();

  if (apiPattern) {
    const request = await apiRequestPromise;
    expect(request, `Expected API request containing: ${apiPattern}`).not.toBeNull();
  }

  if (successSelector) {
    await expect(page.locator(successSelector).first(), `Missing success UI: ${successSelector}`).toBeVisible({ timeout: 10000 });
  } else {
    const possibleFeedback = page.locator('[role="status"],[aria-live],.success,.error,.form-message,.thank-you');
    await expect(possibleFeedback.first(), 'Expected visible form feedback after submit').toBeVisible({ timeout: 10000 });
  }
});
