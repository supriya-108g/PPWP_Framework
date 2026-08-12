@documents
Feature: SuiteCRM Documents Management

  Background:
    Given User is on document tab
    

  @smoke @regression
  Scenario: User to land on create page
    Given User is on Create Document
    When user clicks on Create Document 
    Then the create page is visible to the user

  Scenario:User can view the Overiew tab on the Create page
    Given User is on Create Page
    When user clicks on Overiew tab
    Then the Overview Tab details are visible to the user

 
  Scenario: Search for an Existing Document
    Given The user enters the text <"Document_Test1.txt"> in the search box
    When user searches the document
    Then the document "Document_Test1.txt" should appear in the search results