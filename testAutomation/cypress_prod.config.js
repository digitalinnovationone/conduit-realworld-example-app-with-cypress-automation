const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env: {
    emailDefault: process.env.CypressAccountEmail,
    passwordDefault: process.env.CypressAccountPassword,
    nameDefault: process.env.CypressAccountName
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Conduit-automation-tests',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    baseUrl: 'https://conduit-realworld-example-app.fly.dev/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});
