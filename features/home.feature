@Home
Feature: SuiteCRM Home Page Navigation and Dashboard

  Background:
    Given user is logged in as a valid user

  @smoke @regression
  Scenario: Verify SuitCRM DashBoard is visible
    Given The user is on home page
    Then  The SuitCRMDashBoard button is visible

  @regression
    Scenario: Verify Actions dropdown is visible
    Given The user is on home page
    Then the Actions dropdown is visible
