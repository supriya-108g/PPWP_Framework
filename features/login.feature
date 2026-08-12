Feature: SuiteCRM Login functionality
  Background:
    Given user navigates to the SuiteCRM login page
   

  @Supriya 
  Scenario: Successful Login with Valid Credentials
    Given user enters valid credentials "<Username>" and "<Password>"
    When user clicks on the Login button
    Then user should be redirected to the Home page dashboard
    

  @Supriya
  Scenario Outline: Unsuccessful Login with Invalid Credentials
    Given user enters valid credentials "<Username>" and "<Password>"
    When user clicks on the Login button
    Then user should see a login error message containing "<ExpectedError>"