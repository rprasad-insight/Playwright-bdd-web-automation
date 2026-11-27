// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';

test.describe('Login and logout flows', () => {
  test('Logout from the secure area', async ({ page }) => {
    // Precondition: Start from a fresh, unauthenticated browser context on the login page.
    await page.goto('/login');
    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const loginButton = page.getByRole('button', { name: 'Login', exact: true });
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // 1. Log in with the published practice credentials and verify the secure area.
    await usernameInput.fill('practice');
    await expect(usernameInput).toHaveValue('practice');
    await passwordInput.fill('SuperSecretPassword!');
    await expect(passwordInput).toHaveValue('SuperSecretPassword!');
    await loginButton.click();
    await expect(page).toHaveURL(/\/secure\/?$/);
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    const logoutLink = page.getByRole('link', { name: 'Logout' });
    await expect(logoutLink).toBeVisible();

    // 2. Log out and verify the login page is restored without secure-area content.
    await logoutLink.click();
    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(page.getByRole('alert')).toContainText('You logged out of the secure area!');
    await expect(usernameInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Secure Area page for Automation Testing Practice' })
    ).toHaveCount(0);
  });
});
