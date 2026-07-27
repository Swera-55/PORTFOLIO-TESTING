const { test, expect } = require('@playwright/test');

test('Verify Responsive Layout', async ({ page }) => {

  await page.setViewportSize({ width: 375, height: 812 });

  await page.goto('file:///C:/portfolio-testing/index.html');

  await expect(page.locator('#home')).toBeVisible();

  await expect(page.locator('#hamburger')).toBeVisible();

  await expect(page.locator('text=Hire Me')).toBeVisible();

  await page.setViewportSize({ width: 1366, height: 768 });

  await expect(page.locator('#site-nav')).toBeVisible();

  await expect(page.locator('#contact')).toBeVisible();

});