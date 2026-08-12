const { createBdd } = require('playwright-bdd');
const { Given, When, Then } = createBdd();

Given('user navigates to the SuiteCRM login page', async ({}) => {
  // Step: Given user navigates to the SuiteCRM login page
  // From: features\login.feature:3:5
});

Given('user enters valid credentials "<Username>" and "<Password>"', async ({}, username, password) => {
  // Step: Given user enters valid credentials "<Username>" and "<Password>"
  // From: features\login.feature:8:5
});

When('user clicks on the Login button', async ({}) => {
  // Step: When user clicks on the Login button
  // From: features\login.feature:9:5
});

Then('user should be redirected to the Home page dashboard', async ({}) => {
  // Step: Then user should be redirected to the Home page dashboard
  // From: features\login.feature:10:5
});

Then('user should see a login error message containing "<ExpectedError>"', async ({}, expectedError) => {
  // Step: Then user should see a login error message containing "<ExpectedError>"
  // From: features\login.feature:17:5
});
