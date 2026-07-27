const { test, expect } = require('@playwright/test');

test('Verify Navigation Menu', async ({ page }) => {

  await page.goto('file:///C:/portfolio-testing/index.html');

  await page.click('a[href="#about"]');
  await expect(page.locator('#about')).toBeVisible();

  await page.click('a[href="#education"]');
  await expect(page.locator('#education')).toBeVisible();

  await page.click('a[href="#skills"]');
  await expect(page.locator('#skills')).toBeVisible();

});