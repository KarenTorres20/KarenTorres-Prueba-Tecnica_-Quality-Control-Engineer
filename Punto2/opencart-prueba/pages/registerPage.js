import { expect } from '@playwright/test';

export default class RegisterPage {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = page.locator('a[title="My Account"]');
    this.registerOption = page.locator('a:has-text("Register")');
    this.firstNameInput = page.locator('#input-firstname');
    this.lastNameInput = page.locator('#input-lastname');
    this.emailInput = page.locator('#input-email');
    this.telephoneInput = page.locator('#input-telephone');
    this.passwordInput = page.locator('#input-password');
    this.passwordConfirmInput = page.locator('#input-confirm');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.locator('input[value="Continue"]');
    this.successMessage = page.locator('#content h1');
  }

  async goto() {
    await this.page.goto('/');
    await this.myAccountMenu.click();
    await this.registerOption.click();
  }

  async register(user) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.telephoneInput.fill(user.telephone);
    await this.passwordInput.fill(user.password);
    await this.passwordConfirmInput.fill(user.password);
    await this.privacyPolicyCheckbox.check();
    await this.continueButton.click();
  }

  async assertRegistrationSuccess() {
    await this.successMessage.waitFor();
  }
}

