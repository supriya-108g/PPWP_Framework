@banner
Feature: SuiteCRM Banner 

  Background:
    Given I am logged in as a valid user

  @smoke @regression
  Scenario: Verify Dashboard Widgets are Loaded
    When The user is on Home page dashboard
    Then the dashboard widgets should be visible

  @regression
  Scenario: Log out from SuiteCRM
    When I click the logout button
    Then I should be redirected to the login page
