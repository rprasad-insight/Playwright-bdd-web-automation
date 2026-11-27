// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Login and logout flows', () => {
  test('Reject an empty username', async ({ page }) => {
    // Precondition: Start from a fresh, unauthenticated browser context on the login page.
    await page.goto('/login');
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 1. Leave Username empty and enter the valid password, then verify both values.
    await expect(usernameInput).toBeEmpty();
    await passwordInput.fill('SuperSecretPassword!');
    await expect(usernameInput).toBeEmpty();
    await expect(passwordInput).toHaveValue('SuperSecretPassword!');

    // 2. Submit the form and verify the empty-username error response.
    await loginButton.click();
    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(page.getByRole('alert')).toContainText('Your username is invalid!');
  });
});
