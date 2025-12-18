class LoginPage {

  constructor(page) {
    this.page = page;
    this.logo = page.locator('.login__logo');
    this.logoImage = page.locator('.img-fluid');
    this.title = page.locator('.login__title');
    this.description = page.locator('.login__description');
    this.loginForm = page.locator('.login__form');
    this.usernameField = page.locator("input[type*='email']");
    this.passwordField = page.locator("input[type*='password']");
    this.submitButton = page.locator('.login__submit');
    this.footerCopyright = page.locator('.footer__copyright');
    this.footerLinks = page.locator('.footer__links');
    this.errorMessage = page.getByText('Invalid username or password');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };