Feature: Templates Management

  Scenario: User can navigate to Create Template page
    Given the user is on the Templates page
    When the user clicks the "+ Create template" button
    Then the Create Template page should be displayed
    And the page should show sections of input fields
    And each section should contain field status toggles
    And each section should contain a three-dot menu with "Enable all" and "Disable all" options


