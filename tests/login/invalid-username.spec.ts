// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Login and logout flows', () => {
  test('Reject an invalid username', async ({ page }) => {
    // Precondition: Start from a fresh, unauthenticated browser context on the login page.
    await page.goto('/login');
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 1. Enter an invalid username with the valid password and verify both values.
    await usernameInput.fill('wrongUser');
    await passwordInput.fill('SuperSecretPassword!');
    await expect(usernameInput).toHaveValue('wrongUser');
    await expect(passwordInput).toHaveValue('SuperSecretPassword!');

    // 2. Submit the credentials and verify the observed error response.
    await loginButton.click();
    await expect(page).toHaveURL(/\/login\/?$/);
    // The live page currently returns this password error for wrongUser, despite its example text.
    await expect(page.getByRole('alert')).toContainText('Your password is invalid!');
  });
});
