import { expect } from '@playwright/test';

export default class CartPage {
  constructor(page) {
    this.page = page;

    this.searchInput = page.locator('input[name="search"]');
    this.searchButton = page.locator('div#search button[type="button"].btn-default');
    this.addToCartButton = page.locator('button#button-cart');
    this.cartLink = page.locator('#top-links a[title="Shopping Cart"]');
  }
  
  async goToCart() {
    await this.cartLink.click();
    const table = this.page.locator('table.table tbody').first();
    await expect(table).toHaveCount(1, { timeout: 10000 });

    const rows = table.locator('tr');
    const count = await rows.count();
    if (count > 0) {
      await expect(rows).toHaveCount(count, { timeout: 10000 });
    }
  }

  async searchAndAddSamsungGalaxy() {
    await this.searchInput.fill('Samsung Galaxy Tab 10.1');
    await this.searchButton.click();

    const firstProduct = this.page.locator('.product-layout').first();
    await firstProduct.waitFor({ state: 'visible', timeout: 10000 });
    await firstProduct.locator('h4 a').click();

    await this.addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.addToCartButton.click();
  }

  async addSamsungGalaxyAgain() {
    await this.page.goto('http://opencart.abstracta.us/index.php?route=product/product&product_id=49');

    await this.addToCartButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.addToCartButton.click();
  }

  async removeMacbookPro() {
    const productRow = this.page.locator('tr:has-text("MacBook Pro")');
    const removeButton = productRow.locator('button[data-original-title="Remove"]');
    await removeButton.click();
    await expect(productRow).toHaveCount(0, { timeout: 10000 });
  }
}
