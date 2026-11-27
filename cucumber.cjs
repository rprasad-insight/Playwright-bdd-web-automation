module.exports = {
    default: {

        paths: [
            'features/**/*.feature'
        ],

        requireModule: [
            'ts-node/register'
        ],

        require: [
            'support/world.ts',
            'support/hooks.ts',
            'step-definitions/**/*.ts'
        ],

        format: [
            'progress',
            'html:reports/cucumber-report.html'
        ],

        parallel: 1,

        retry: 0
    }
};