import {expect} from '@playwright/test'
import { createBdd } from 'playwright-bdd';

const {Given, When, Then} = createBdd();

Given('I am on the login page', async ({page}) => {
  page.goto('https://ecommerce-playground.lambdatest.io/');
  const altTextLogo = page.getByAltText('LambdaTest Playground');
  expect (altTextLogo).toBeVisible();
});

When('I log in as a registered customer', async ({page}) => {

  // Step: When I log in as a registered customer
  // From: tests\ui-tests\feature\login.feature:12:5
});

Then('I should see the My Account page', async ({page}) => {
  

});

When('I log in with email {string} and password {string}', async ({page}, emailAddress : string, password : string) => {
 await   page.getByRole('button', {name: 'My account'}).hover();
  await  page.getByRole('link', {name:'Login'}).click();
  await page.getByPlaceholder('E-Mail Address').fill(emailAddress);
 await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', {name: 'Login'}).click();
  expect (page.getByText('Warning: No match for E-Mail')).toBeVisible()
});

Then('I should see the login error {string}', async ({page}, arg) => {
  // Step: Then I should see the login error "Warning: No match for E-Mail Address and/or Password."
  // From: tests\ui-tests\feature\login.feature:18:5
});

Then('I should remain on the login page', async ({page}) => {
  // Step: And I should remain on the login page
  // From: tests\ui-tests\feature\login.feature:19:5
});