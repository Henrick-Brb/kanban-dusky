const { defineConfig } = require('cypress');
const { allureCypress } = require('allure-cypress/reporter');
const os = require('os')

module.exports = defineConfig({
  viewportHeight:880,
  viewportWidth:1280,
  video: true,
  videosFolder: 'cypress/videos',
  screenshotOnRunFailure: false,
  e2e: {
    setupNodeEvents(on, config) {
      allureCypress(on, config, {
        resultsDir: 'allure-results',
        environmentInfo: {
          Tester: "Henrick de Lima Borba",
          Email: "Henrickborba11@gmail.com",
          Telefone: "(61) 98651-7657",
          os_platform: os.platform(),
          node_version: process.version,

        }
      });
      return config;
    }
  },
});