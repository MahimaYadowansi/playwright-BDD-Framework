@Button-Interactions
Feature: Button Interactions

  Background:
    Given I am on section 2

  @smoke-positive
  Scenario: Verify section 2 - Button Interactions is displayed
    Then Button Interactions is visible

  @smoke-positive
  Scenario: Single click button is displayed
    Then single click button is visible

  @negative
  Scenario: Verify message when single click button is not clicked
    Then the single click message should show "No click yet"

  @positive
  Scenario: Verify single click is functional
    Then the single click message should show "No click yet"
    When I click the single click button
    Then the single click message should show "Single clicked!"

  @smoke-positive
  Scenario: Double click button is displayed
    Then double click button is visible

  @negative
  Scenario: Verify message when double click button is not clicked
    Then the double click message should show "Not double-clicked"

  @positive
  Scenario: Verify double click is functional
    Then the double click message should show "Not double-clicked"
    When I double click the button
    Then the double click message should show "Double clicked!"

  @smoke-positive
  Scenario: Right click button is displayed
    Then right click button is visible

  @negative
  Scenario: Verify message when right click button is not clicked
    Then the right click message should show "Not right-clicked"

  @positive
  Scenario: Verify right click is functional
    Then the right click message should show "Not right-clicked"
    When I right click the button
    Then the right click message should show "Right click captured (context menu blocked)"

  @negative
  Scenario: Verify message when button is disabled
    Then the disabled button should not be clickable
