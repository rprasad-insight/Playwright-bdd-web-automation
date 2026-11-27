import {
    defineConfig,
    devices
} from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    timeout: 60000,

    fullyParallel: true,

    retries: 0,

    reporter: 'html',

    use: {

        baseURL: 'https://practice.expandtesting.com',

        headless: false,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure'
    },

    projects: [

        {
            name: 'chromium',

            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',

            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',

            use: {
                ...devices['Desktop Safari']
            }
        }
    ]
});