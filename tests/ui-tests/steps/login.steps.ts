import { expect } from '@playwright/test';
import { Given, When, Then } from '../fixture/POMFixtures';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
  await expect(
    loginPage.page.getByAltText('LambdaTest Playground')
  ).toBeVisible();
});

When('I log in as a registered customer', async ({ loginPage }) => {
  await loginPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
});

When(
  'I log in with email {string} and password {string}',
  async ({ loginPage }, email: string, password: string) => {
    await loginPage.login(email, password);
  }
);

Then('I should see the My Account page', async ({ page }) => {
  await expect(page).toHaveURL(/route=account\/account/);
  await expect(page.getByRole('heading', { name: 'My Account' })).toBeVisible();
});

Then(
  'I should see the login error {string}',
  async ({ loginPage }, error: string) => {
    await expect(loginPage.errorAlert).toContainText(error);
  }
);

Then('I should remain on the login page', async ({ page }) => {
  await expect(page).toHaveURL(/route=account\/login/);
});
