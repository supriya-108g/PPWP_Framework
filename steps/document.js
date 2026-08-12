const { createBdd } = require('playwright-bdd');
const { Given, When, Then } = createBdd();
Given('I navigate to the Documents page', async ({}) => {
  // Step: And I navigate to the Documents page
  // From: features\document.feature:6:5
});

Given('User is on Create Document', async ({}) => {
  // Step: Given User is on Create Document
  // From: features\document.feature:10:5
});

When('user clicks on Create Document', async ({}) => {
  // Step: When user clicks on Create Document
  // From: features\document.feature:11:5
});

Then('the create page is visible to the user', async ({}) => {
  // Step: Then the create page is visible to the user
  // From: features\document.feature:12:5
});

Given('User is on Create Page', async ({}) => {
  // Step: Given User is on Create Page
  // From: features\document.feature:15:5
});
