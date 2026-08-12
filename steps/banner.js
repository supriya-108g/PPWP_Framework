const { createBdd } = require('playwright-bdd');
const { Given, When, Then } = createBdd();

Given('I am logged in as a valid user', async ({}) => {
  // Step: Given I am logged in as a valid user
  // From: features\banner.feature:5:5
});

When('The user is on Home page dashboard', async ({}) => {
  // Step: When The user is on Home page dashboard
  // From: features\banner.feature:9:5
});

Then('the dashboard widgets should be visible', async ({}) => {
  // Step: Then the dashboard widgets should be visible
  // From: features\banner.feature:10:5
});

When('I click the logout button', async ({}) => {
  // Step: When I click the logout button
  // From: features\banner.feature:14:5
});

Then('I should be redirected to the login page', async ({}) => {
  // Step: Then I should be redirected to the login page
  // From: features\banner.feature:15:5
});
