import {
    World,
    setWorldConstructor
} from '@cucumber/cucumber';

import {
    Browser,
    BrowserContext,
    Page
} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

export class CustomWorld extends World {

    browser?: Browser;

    context?: BrowserContext;

    page!: Page;

    loginPage!: LoginPage;

    homePage!: HomePage;
}

setWorldConstructor(CustomWorld);