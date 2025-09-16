import { expect } from '@playwright/test';

export default class LaptopsPage {
  constructor(page) {
    this.page = page;
   
    this.laptopsMenu = page.locator('a.dropdown-toggle:has-text("Laptops & Notebooks")');
    this.showAllLaptops = page.locator('a.see-all:has-text("Show All Laptops & Notebooks")');
    this.macbookProAddToCartBtn = page.locator('div.product-thumb:has-text("MacBook Pro") button[onclick*="cart.add"]');
    this.successAlert = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('https://opencart.abstracta.us/');
    await this.laptopsMenu.hover();    
    await this.showAllLaptops.click(); 
  }

  async assertLaptopsPage() {
    await expect(this.page.locator('h2')).toContainText('Laptops & Notebooks');
  }

  async addMacbookPro() {
    await this.macbookProAddToCartBtn.scrollIntoViewIfNeeded();
    await this.macbookProAddToCartBtn.waitFor({ state: 'visible' });
    await this.macbookProAddToCartBtn.click();
  }

  async assertAddedToCart() {
    await expect(this.successAlert).toContainText('MacBook Pro');
  }
}
