const { defineConfig } = require("cypress");

const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
  e2e: {
    specPattern: "e2e/**/*.feature",
    supportFile: "support/e2e.js",

    chromeWebSecurity: false,
    experimentalSessionAndOrigin: true,

    env: {
      "cypress-cucumber-preprocessor": {
        stepDefinitions: "e2e/[filepath].js",
      },
    },

    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config; // <-- MUST be here
    },
  },
});
