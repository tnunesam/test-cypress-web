const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const { NodeModulesPolyfillPlugin } = require("@esbuild-plugins/node-modules-polyfill");

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/features/*.feature",  // 👈 corrige caminho dos .feature
    supportFile: "cypress/support/e2e.js",
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config), NodeModulesPolyfillPlugin()],
      }));
      return config;
    },
  },
  env: {
    stepDefinitions: "cypress/e2e/step_definitions/*.js" // 👈 caminho exato dos steps
  },
  viewportWidth: 1920,
  viewportHeight: 1280
});
