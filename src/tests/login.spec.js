const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { verifyLoginLayout } = require('../helpers/login.helper');
const { CREDENTIALS, TEXTS } = require('../utils/constants');

test('Customer Portal Login Page Layout Test', async ({ page }) => {
  await verifyLoginLayout(page);
});

test('Customer Portal Successful Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(CREDENTIALS.VALID.username, CREDENTIALS.VALID.password);
  await page.waitForURL('**/orders');
  await expect(page.url()).toContain('/orders');
});

test('Customer Portal Failure Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(CREDENTIALS.INVALID.username, CREDENTIALS.INVALID.password);
  await expect(loginPage.errorMessage).toBeVisible();
});
