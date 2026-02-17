// e2e/templates/templates.js
// Cucumber step definitions for templates.feature

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

const ACCOUNTS_ORIGIN = "https://accounts.master.mediagenix.io";
const PORTAL_ORIGIN = "https://productionportal.master.mediagenix.io";

// ---------- helpers ----------
function assertEnv(name) {
  const v = Cypress.env(name);
  expect(v, `assert${name}: expected ${name} to be a string`).to.be.a("string");
  expect(v, `assert${name}: expected ${name} not to be empty`).to.not.be.empty;
  return v;
}

function login() {
  const username = assertEnv("E2E_USERNAME");
  const password = assertEnv("E2E_PASSWORD");

  // ✅ Start on portal origin (NOT accounts) so cy.origin(accounts) is valid
  cy.visit(`${PORTAL_ORIGIN}/`);

  // Not logged in -> redirect to accounts
  cy.location("origin", { timeout: 120000 }).should("eq", ACCOUNTS_ORIGIN);

  cy.origin(
    ACCOUNTS_ORIGIN,
    { args: { username, password } },
    ({ username, password }) => {
      cy.get('input[name="username"]', { timeout: 60000 })
        .should("be.visible")
        .clear()
        .type(username, { log: false });

      cy.contains("button", /^Proceed$/i, { timeout: 30000 })
        .should("be.visible")
        .click();

      cy.get('input[name="password"]', { timeout: 60000 })
        .should("be.visible")
        .clear()
        .type(password, { log: false });

      cy.contains("button", /sign in/i, { timeout: 30000 })
        .should("be.visible")
        .click();
    }
  );

  // Back to portal after successful login
  cy.location("origin", { timeout: 120000 }).should("eq", PORTAL_ORIGIN);
}

function ensureLoggedIn() {
  // cache login across tests
  cy.session("portal-login", () => {
    login();
  });
}

function goToTemplatesPage() {
  cy.visit(`${PORTAL_ORIGIN}/configurations/templates?page=0&pageSize=25`);
  cy.location("origin", { timeout: 60000 }).should("eq", PORTAL_ORIGIN);
  cy.location("pathname", { timeout: 60000 }).should(
    "include",
    "/configurations/templates"
  );
}

/**
 * GIVEN
 */
Given("the user is on the Templates page", () => {
  cy.clearCookies();
  cy.clearLocalStorage();

  ensureLoggedIn();

  cy.visit(
    `${PORTAL_ORIGIN}/configurations/templates?page=0&pageSize=25`
  );

  cy.location("pathname", { timeout: 60000 }).should(
    "include",
    "/configurations/templates"
  );
});

/**
 * WHEN
 */
When('the user clicks the "+ Create template" button', () => {
  cy.get('[data-testing-name="add-Template-button"]', {
    timeout: 60000,
  })
    .should("be.visible")
    .and("not.be.disabled")
    .click();

  // wait for navigation
  cy.location("pathname", { timeout: 60000 }).should(
    "include",
    "/configurations/templates/add"
  );
});

/**
 * THEN
 */
Then("the Create Template page should be displayed", () => {
  cy.contains("Template name", { timeout: 60000 }).should(
    "be.visible"
  );
});

Then("the page should show sections of input fields", () => {
  cy.get(".ant-collapse-item", { timeout: 60000 }).should(
    "have.length.greaterThan",
    0
  );
});

Then("each section should contain field status toggles", () => {
  cy.get(".ant-collapse-item")
    .first()
    .find(".ant-switch")
    .should("exist");
});

Then(
  'each section should contain a three-dot menu with "Enable all" and "Disable all" options',
  () => {
    cy.get('[data-testing-name*="open-actions-button"]')
      .first()
      .click();

    cy.contains("Enable all").should("be.visible");
    cy.contains("Disable all").should("be.visible");
  }
);
