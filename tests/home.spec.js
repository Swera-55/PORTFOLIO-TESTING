const { test, expect } = require('@playwright/test');

test('Verify Website Loads Successfully', async ({ page }) => {

  await page.goto('file:///C:/portfolio-testing/index.html');

  await expect(page).toHaveTitle('Swera Zahid | Software Quality Assurance Intern');

  await expect(page.locator('#home')).toBeVisible();

  await expect(page.locator('text=Hire Me')).toBeVisible();

});