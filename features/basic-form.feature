@basic-form
Feature: Basic Form Elements

 Background:
  Given I am on the basic form page

 @smoke-positive
  Scenario: Verify basic form is displayed
   Then the basic form should be visible

 @positive
  Scenario: Submit the form with valid details
    When I enter name "mahima"
    And I enter password "mahima@123"
    And I enter email "mahima@example.com"
    And I enter phone "9876543210"
    And I submit the form
    Then the form should show successful submission 


  @regression
  Scenario: Reset the form
    When I enter name "Mahima"
    And I enter email "mahima@example.com"
    And I reset the form
    Then all form fields should be cleared  