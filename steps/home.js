const { createBdd } = require('playwright-bdd');
const { Given, When, Then } = createBdd();

Given('The user is on home page', async ({}) => {
  // Step: Given The user is on home page
  // From: features\home.feature:7:5
});

Then('The SuitCRMDashBoard button is visible', async ({}) => {
  // Step: Then  The SuitCRMDashBoard button is visible
  // From: features\home.feature:8:5
});

Then('the Actions dropdown is visible', async ({}) => {
  // Step: Then the Actions dropdown is visible
  // From: features\home.feature:12:5
});
