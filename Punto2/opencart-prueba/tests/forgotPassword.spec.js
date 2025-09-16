import { test, expect } from '@playwright/test';
import ForgotPasswordPage from '../pages/forgotPasswordPage';

test('Restablecimiento de contraseña en OpenCart', async ({ page }) => {
  const forgotPasswordPage = new ForgotPasswordPage(page);

  await forgotPasswordPage.goto();
  await forgotPasswordPage.resetPassword('karen04@gmail.com'); 

  await forgotPasswordPage.assertResetSuccess();
  await expect(page.locator('.alert-success')).toContainText('An email with a confirmation link has been sent your email address.');
});
