// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Login and logout flows', () => {
  test('Valid login with published practice credentials', async ({ page }) => {
    // Precondition: Start from a fresh, unauthenticated browser context on the login page.
    await page.goto('/login');
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 1. Enter the published practice credentials and verify both field values.
    await usernameInput.fill('practice');
    await passwordInput.fill('SuperSecretPassword!');
    await expect(usernameInput).toHaveValue('practice');
    await expect(passwordInput).toHaveValue('SuperSecretPassword!');

    // 2. Submit the credentials and verify the authenticated page.
    await loginButton.click();
    await expect(page).toHaveURL(/\/secure\/?$/);
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hi, practice!' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
  });
});
