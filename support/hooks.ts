import {
    Before,
    After,
    setDefaultTimeout
} from '@cucumber/cucumber';

import { chromium } from '@playwright/test';

import { CustomWorld } from './world';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

setDefaultTimeout(60000);


Before(async function (this: CustomWorld) {

    this.browser = await chromium.launch({

        headless: false,

        slowMo: 200
    });

    this.context =
        await this.browser.newContext({

            baseURL: 'https://practice.expandtesting.com',

            viewport: {
                width: 1280,
                height: 720
            }
        });

    this.page =
        await this.context.newPage();

    this.loginPage =
        new LoginPage(this.page);

    this.homePage =
        new HomePage(this.page);
});


After(async function (this: CustomWorld) {

    try {

        await this.context?.close();

    } finally {

        await this.browser?.close();
    }
});