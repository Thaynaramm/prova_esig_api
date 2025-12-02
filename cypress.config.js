const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    assetsDir: "cypress/reports/assets",
    overwrite: true,
    html: true,
    json: true
  },

  e2e: {
    baseUrl: "https://dummyjson.com",
    setupNodeEvents(on, config) {
      // Não precisa de plugin nenhum aqui.
      return config;
    }
  }
});
