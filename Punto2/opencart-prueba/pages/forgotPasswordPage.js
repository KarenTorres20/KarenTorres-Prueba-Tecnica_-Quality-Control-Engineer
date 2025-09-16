import { expect } from '@playwright/test';

export default class ForgotPasswordPage {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = page.locator('a[title="My Account"]');
    this.loginOption = page.locator('#top-links a:has-text("Login")');
    this.forgottenPasswordLink = page.locator('#content a:has-text("Forgotten Password")');
    this.emailInput = page.locator('#input-email');
    this.continueButton = page.locator('input[value="Continue"]');
    this.successMessage = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('/');
    await this.myAccountMenu.click();
    await this.loginOption.click();
    await this.forgottenPasswordLink.click();
  }

  async resetPassword(email) {
    await this.emailInput.fill(email);
    await this.continueButton.click();
  }

  async assertResetSuccess() {
    await this.successMessage.waitFor();
  }
}

