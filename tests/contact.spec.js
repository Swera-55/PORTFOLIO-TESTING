const { test, expect } = require('@playwright/test');

test('Verify Contact Form with Valid Data', async ({ page }) => {

 await page.goto('file:///C:/portfolio-testing/index.html');

  await page.locator('#contact').scrollIntoViewIfNeeded();

  await page.fill('#name', 'Swera Zahid');

  await page.fill('#email', 'swerazahid65@gmail.com');

  await page.fill('#subject', 'Internship Opportunity');

  await page.fill('#message', 'I am testing this portfolio using Playwright Automation.');

  await page.click('button[type="submit"]');

  await expect(page.locator('#form-status')).toBeVisible();

});

test('Verify Contact Form Validation with Invalid Data', async ({ page }) => {

 await page.goto('file:///C:/portfolio-testing/index.html');

  await page.locator('#contact').scrollIntoViewIfNeeded();

  await page.fill('#name', '');

  await page.fill('#email', 'abc@');

  await page.fill('#subject', '');

  await page.fill('#message', 'abc');

  await page.click('button[type="submit"]');

  await expect(page.locator('#field-name .error-msg')).toBeVisible();

  await expect(page.locator('#email-error')).toBeVisible();

});