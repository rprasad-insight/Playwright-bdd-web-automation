import {
    Page,
    Locator,
    expect
} from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    readonly usernameInput: Locator;

    readonly passwordInput: Locator;

    readonly loginButton: Locator;

    readonly errorMessage: Locator;


    constructor(page: Page) {

        this.page = page;

        this.usernameInput =
            page.locator('#username');

        this.passwordInput =
            page.locator('#password');

        this.loginButton =
            page.getByRole('button', {
                name: 'Login',
                exact: true
            });

        this.errorMessage =
            page.locator('#flash');
    }


    async navigateToLoginPage(): Promise<void> {

        await this.page.goto('/login');
    }


    async enterUsername(
        username: string
    ): Promise<void> {

        await this.usernameInput.fill(username);
    }


    async enterPassword(
        password: string
    ): Promise<void> {

        await this.passwordInput.fill(password);
    }


    async clickLogin(): Promise<void> {

        await this.loginButton.click();
    }


    async login(
        username: string,
        password: string
    ): Promise<void> {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLogin();
    }


    async verifyErrorMessage(
        expectedMessage: string
    ): Promise<void> {

        await expect(this.errorMessage)
            .toContainText(expectedMessage);
    }


    async verifyLoginPage(): Promise<void> {
        await expect(this.page)
            .toHaveURL(/\/login\/?$/);
        await expect(this.usernameInput)
            .toBeVisible();
        await expect(this.passwordInput)
            .toBeVisible();
        await expect(this.loginButton)
            .toBeVisible();
        await expect(
            this.page.getByRole('heading', {
                name: /Secure Area page/
            })
        ).toHaveCount(0);
    }

    async verifyLogoutMessage(): Promise<void> {
        await expect(this.errorMessage)
            .toContainText(
                'You logged out of the secure area!'
            );
    }
}