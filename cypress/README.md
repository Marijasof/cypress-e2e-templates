# Cypress E2E – Templates Management

## Overview

This project contains an automated end-to-end (E2E) test written in **Cypress** using **Cucumber (Gherkin syntax)**.

The automated test verifies that a user can:

- Log in to the Production Portal
- Navigate to the **Templates** page
- Click the **"+ Create template"** button
- Verify that the Create Template page loads correctly
- Validate UI components such as:
  - Input sections
  - Field status toggles
  - Three-dot action menu with "Enable all" and "Disable all" options

---

## Tech Stack

- Cypress
- @badeball/cypress-cucumber-preprocessor
- JavaScript
- Gherkin (.feature files)

---

## Project Structure

```
e2e/templates/
  ├── templates.feature       # Gherkin scenario
  └── templates.js            # Step definitions

support/
  ├── e2e.js                  # Global Cypress configuration
  └── commands.js             # Custom Cypress commands

cypress.config.js             # Cypress configuration
cypress.env.json              # Environment variables (not committed)
package.json
```

---

## Setup Instructions

### Install dependencies

Run:

```bash
npm install
```

---

### Configure Environment Variables

Create a file named:

```
cypress.env.json
```

Add your login credentials:

```json
{
  "E2E_USERNAME": "your.username",
  "E2E_PASSWORD": "your.password"
}
```

---

### Run Cypress

To open Cypress Test Runner:

```bash
npx cypress open
```

To run tests in headless mode:

```bash
npx cypress run
```

---

## Authentication Approach

- The application uses cross-origin authentication.
- `cy.origin()` is used to handle login on the Accounts domain.
- `cy.session()` is implemented to cache login between tests.
- Environment variables (`Cypress.env`) are used to securely manage credentials.

---

## Test Scenario

```
Feature: Templates Management

Scenario: User can navigate to Create Template page
  Given the user is on the Templates page
  When the user clicks the "+ Create template" button
  Then the Create Template page should be displayed
  And the page should show sections of input fields
  And each section should contain field status toggles
  And each section should contain a three-dot menu with "Enable all" and "Disable all" options
```

---

## Test Coverage

The test validates:

- Successful login
- Navigation to Templates page
- Button visibility and click behavior
- Page redirection to Create Template screen
- Presence of UI sections
- Presence of toggle controls
- Presence of action menu options

---

## Notes

- The test is written using Gherkin for improved readability and maintainability.

---
