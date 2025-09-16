import { test, expect } from '@playwright/test';
import LoginPage from '../pages/loginPage';
import LaptopsPage from '../pages/laptopsPage';
import CartPage from '../pages/cartPage';
import CheckoutPage from '../pages/checkoutPage';

test('Flujo completo: login, navegar a laptops, agregar productos, gestionar carrito y checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const laptopsPage = new LaptopsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await test.step('Login en OpenCart', async () => {
    await loginPage.goto();
    await loginPage.login({
      email: 'karen04@gmail.com',
      password: 'Karen04'
    });
    await loginPage.assertLoginSuccess();
  });

  await test.step('Navegar a Laptops & Notebooks y agregar productos', async () => {
    await laptopsPage.goto();
    await laptopsPage.assertLaptopsPage();
    await laptopsPage.addMacbookPro();
    await laptopsPage.assertAddedToCart();
  });

  await test.step('Gestionar carrito de compras', async () => {
    
    await cartPage.searchAndAddSamsungGalaxy();
    await expect(page.locator('.alert-success')).toContainText('Samsung Galaxy Tab 10.1');

    await cartPage.goToCart();

    await cartPage.removeMacbookPro();

    await cartPage.addSamsungGalaxyAgain();

    await cartPage.goToCart();
    const productRow = page.locator('tr:has-text("Samsung Galaxy Tab 10.1")');
    const quantityInput = productRow.locator('input[name*="quantity"]');
    await expect(quantityInput).toHaveValue('2', { timeout: 10000 });
  });

    await test.step('Completar checkout', async () => {
    await checkoutPage.goto();
    await checkoutPage.continueBilling();
    await checkoutPage.continueShipping();
    await checkoutPage.selectShippingMethod();
    await checkoutPage.selectPaymentMethod();
    await checkoutPage.confirmOrder();
  });
});
