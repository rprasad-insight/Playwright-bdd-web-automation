import {
    Page,
    Locator,
    expect
} from '@playwright/test';

export class HomePage {

    readonly page: Page;

    readonly logoutButton: Locator;

    readonly successMessage: Locator;


    constructor(page: Page) {

        this.page = page;

        this.logoutButton =
            page.getByRole('link', {
                name: 'Logout'
            });

        this.successMessage =
            page.locator('#flash');
    }


    async verifyHomePage(): Promise<void> {
        await expect(this.page)
            .toHaveURL(/\/secure\/?$/);
        await expect(this.logoutButton)
            .toBeVisible();
        await expect(
            this.page.getByRole('heading', {
                name: /^Hi, .+!$/
            })
        ).toBeVisible();
    }


    async verifySuccessMessage(): Promise<void> {

        await expect(this.successMessage)
            .toContainText(
                'You logged into a secure area!'
            );
    }


    async clickLogout(): Promise<void> {

        await this.logoutButton.click();
    }
}