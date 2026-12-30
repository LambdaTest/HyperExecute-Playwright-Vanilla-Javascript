const { test } = require('../lambdatest-setup')
const { expect } = require('@playwright/test')

test.describe('PlayWright Vanilla JS - 4', () => {
  test('Navigate PlayWright Documentation', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
    await expect(page.locator('text=Get Started').first()).toHaveAttribute('href', '/docs/intro');
    await page.click('text=Get Started');
    await expect(page.locator('text=Installation').first()).toBeVisible();
    const sidebar = page.getByRole('navigation', { name: 'Docs sidebar' });
    const links = [
      ['Writing tests', /\/docs\/writing-tests$/],
      ['Running and debugging tests', /\/docs\/running-tests$/],
      ['Trace viewer', /\/docs\/trace-viewer-intro$/],
      ['Setting up CI', /\/docs\/ci-intro$/],
      ['Release notes', /\/docs\/release-notes$/],
    ];
    for (const [name, url] of links) {
      await sidebar.getByRole('link', { name, exact: true }).first().click();
      await expect(page).toHaveURL(url);
    }
  })
})
