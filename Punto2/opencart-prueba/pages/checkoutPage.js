import { expect } from '@playwright/test';

export default class CheckoutPage {
  constructor(page) {
    this.page = page;

 
    this.billingContinueBtn = page.locator('#button-payment-address');
    this.shippingContinueBtn = page.locator('#button-shipping-address');
    this.shippingMethodContinueBtn = page.locator('#button-shipping-method');
    this.paymentMethodContinueBtn = page.locator('#button-payment-method');
    this.termsCheckbox = page.locator('input[name="agree"]');
    this.confirmOrderBtn = page.locator('#button-confirm');
  }

  async goto() {
    await this.page.goto('http://opencart.abstracta.us/index.php?route=checkout/checkout');
    const checkoutHeader = this.page.locator('h1', { hasText: 'Checkout' });
    await expect(checkoutHeader).toBeVisible({ timeout: 10000 });
  }

  async continueBilling() {
    await this.billingContinueBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.billingContinueBtn.click();
  }

  async continueShipping() {
    await this.shippingContinueBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.shippingContinueBtn.click();
  }

  async selectShippingMethod() {
    await this.shippingMethodContinueBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.shippingMethodContinueBtn.click();
  }

  async selectPaymentMethod() {
  
    await this.termsCheckbox.waitFor({ state: 'visible', timeout: 10000 });
    await this.termsCheckbox.check({ force: true });
    await this.paymentMethodContinueBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.paymentMethodContinueBtn.click();
  }

  async confirmOrder() {
    await this.confirmOrderBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.confirmOrderBtn.click();
    const orderHeader = this.page.locator('h1', { hasText: 'Your order has been placed!' });
    await expect(orderHeader).toBeVisible({ timeout: 10000 });
  }
}
