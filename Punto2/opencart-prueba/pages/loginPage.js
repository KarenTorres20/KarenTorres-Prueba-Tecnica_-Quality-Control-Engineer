import { expect } from '@playwright/test';

export default class LoginPage {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = page.locator('a[title="My Account"]');
    this.loginOption = page.locator('#top-links a:has-text("Login")');
    this.emailInput = page.locator('#input-email');
    this.passwordInput = page.locator('#input-password');
    this.loginButton = page.locator('input[value="Login"]');
    this.accountHeader = page.locator('#content h2:has-text("My Account")');
  }

  async goto() {
    await this.page.goto('/');
    await this.myAccountMenu.click();
    await this.loginOption.click();
  }

  async login(user) {
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  async assertLoginSuccess() {
    await expect(this.accountHeader).toBeVisible({ timeout: 10000 });
  }
}
