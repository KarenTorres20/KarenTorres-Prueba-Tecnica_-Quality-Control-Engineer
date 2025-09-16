import { test, expect } from '@playwright/test';
import RegisterPage from '../pages/registerPage';

test('Registro de usuario en OpenCart', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.goto();
  await registerPage.register({
    firstName: 'Alejandra',
    lastName: 'Diaz',
    email: `alejandra${Date.now()}@mail.com`, 
    telephone: '3001234567',
    password: 'Password123!'
  });

  await expect(page.locator('#content h1')).toHaveText('Account');
  await expect(page.locator('#content')).toContainText('Congratulations! Your new account has been successfully created!');
});
