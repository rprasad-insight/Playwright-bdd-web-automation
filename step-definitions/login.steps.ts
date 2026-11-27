import {
    Given,
    When,
    Then
} from '@cucumber/cucumber';

import { CustomWorld } from '../support/world';


Given(
    'the user launches the login page',

    async function (this: CustomWorld) {

        await this.loginPage.navigateToLoginPage();
    }
);


When(
    'the user enters username {string}',

    async function (
        this: CustomWorld,
        username: string
    ) {

        await this.loginPage.enterUsername(username);
    }
);


When(
    'the user enters password {string}',

    async function (
        this: CustomWorld,
        password: string
    ) {

        await this.loginPage.enterPassword(password);
    }
);


When(
    'the user clicks the login button',

    async function (this: CustomWorld) {

        await this.loginPage.clickLogin();
    }
);


Then(
    'the user should be redirected to the home page',

    async function (this: CustomWorld) {

        await this.homePage.verifyHomePage();
    }
);


Then(
    'the user should see the login success message',

    async function (this: CustomWorld) {

        await this.homePage.verifySuccessMessage();
    }
);


Then(
    'the user should see error message {string}',

    async function (
        this: CustomWorld,
        message: string
    ) {

        await this.loginPage.verifyErrorMessage(message);
    }
);


When(
    'the user logs in with username {string} and password {string}',

    async function (
        this: CustomWorld,
        username: string,
        password: string
    ) {

        await this.loginPage.login(
            username,
            password
        );
    }
);


When(
    'the user clicks the logout button',

    async function (this: CustomWorld) {

        await this.homePage.clickLogout();
    }
);


Then(
    'the user should be redirected to the login page',
    async function (this: CustomWorld) {
        await this.loginPage.verifyLoginPage();
    }
);
Then(
    'the user should see the logout confirmation',
    async function (this: CustomWorld) {
        await this.loginPage.verifyLogoutMessage();
    }
);