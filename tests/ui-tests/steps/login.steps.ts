import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('I am on the login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(loginPage.logo).toBeVisible();
});

When('I log in as a registered customer', async ({ page }) => {
  const email = process.env.USER_EMAIL;
  const password = process.env.USER_PASSWORD;
  if (!email || !password) {
    throw new Error('Set USER_EMAIL and USER_PASSWORD to run the valid-login scenario');
  }
  await new LoginPage(page).login(email, password);
});

When('I log in with email {string} and password {string}', async ({ page }, emailAddress: string, password: string) => {
  await new LoginPage(page).login(emailAddress, password);
});

Then('I should see the My Account page', async ({ page }) => {
  await expect(page).toHaveURL(/route=account\/account/);
  await expect(new LoginPage(page).myAccountHeading).toBeVisible();
});

Then('I should see the login error {string}', async ({ page }, error: string) => {
  await expect(new LoginPage(page).errorAlert).toContainText(error);
});

Then('I should remain on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/route=account\/login/);
});
