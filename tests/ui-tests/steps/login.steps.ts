import {expect} from '@playwright/test'
import { createBdd } from 'playwright-bdd';

const {Given, When, Then} = createBdd();

Given('I am on the login page', async ({}) => {
  console.log('test1')
});

When('I log in as a registered customer', async ({}) => {
  // Step: When I log in as a registered customer
  // From: tests\ui-tests\feature\login.feature:12:5
});

Then('I should see the My Account page', async ({}) => {
  // Step: Then I should see the My Account page
  // From: tests\ui-tests\feature\login.feature:13:5
});

When('I log in with email {string} and password {string}', async ({}, arg : string, arg1 : string) => {
  // Step: When I log in with email "registered@test.com" and password "Wrong@123"
  // From: tests\ui-tests\feature\login.feature:17:5
});

Then('I should see the login error {string}', async ({}, arg) => {
  // Step: Then I should see the login error "Warning: No match for E-Mail Address and/or Password."
  // From: tests\ui-tests\feature\login.feature:18:5
});

Then('I should remain on the login page', async ({}) => {
  // Step: And I should remain on the login page
  // From: tests\ui-tests\feature\login.feature:19:5
});