import {
    test,
    expect
} from '@playwright/test';

test('seed', async ({ page }) => {

    await page.goto('/login');

    await expect(
        page.locator('#username')
    ).toBeVisible();

    await expect(
        page.locator('#password')
    ).toBeVisible();

    await expect(
        page.getByRole('button', {
            name: 'Login',
            exact: true
        })
    ).toBeVisible();
});