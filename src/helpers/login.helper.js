const { expect } = require('@playwright/test');
const { TEXTS } = require('../utils/constants');
const { LoginPage } = require('../pages/loginPage');

async function verifyLoginLayout(page) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await expect(loginPage.logo).toBeVisible({timeout: 20000});
  await expect(loginPage.logoImage).toBeVisible();
  await expect(loginPage.title).toHaveText(TEXTS.LOGIN_TITLE);
  await expect(loginPage.description).toHaveText(TEXTS.LOGIN_DESCRIPTION);

  const formContent = await loginPage.loginForm.textContent();
  expect(formContent).toContain('Username');
  expect(formContent).toContain('Password');
  expect(formContent).toContain('Sign In');

  await expect(loginPage.footerCopyright).toHaveText(TEXTS.FOOTER_COPYRIGHT);
  const footerContent = await loginPage.footerLinks.textContent();
  expect(footerContent).toContain('Privacy');
  expect(footerContent).toContain('Cookie Settings');
}

module.exports = { verifyLoginLayout };