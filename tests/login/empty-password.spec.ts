// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Login and logout flows', () => {
  test('Reject an empty password', async ({ page }) => {
    // Precondition: Start from a fresh, unauthenticated browser context on the login page.
    await page.goto('/login');
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 1. Enter the valid username and leave Password empty, then verify both values.
    await usernameInput.fill('practice');
    await expect(usernameInput).toHaveValue('practice');
    await expect(passwordInput).toBeEmpty();

    // 2. Submit the form and verify the empty-password error response.
    await loginButton.click();
    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(page.getByRole('alert')).toContainText('Your password is invalid!');
  });
});
