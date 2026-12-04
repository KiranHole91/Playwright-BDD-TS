import { test, expect } from '@playwright/test';

test('Assertion test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('text=Login')).toBeEnabled();
  await expect(page.locator('text=Login')).toBeVisible();
  await expect(page.locator('text=Login')).toHaveCount(1);
  await expect(page.locator('text=Login')).toHaveText('Login');
  await expect(page.locator('text=Login')).toHaveId('login');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page).toHaveTitle('Test');
  // await page.locator("//*[@id='user-name']").click();
  // await page.locator('[data-test="username"]').fill('standard_user');
  // await page.locator('#password').click();
  // await page.locator('#password').fill('secret_sauce');
  // await page.locator("text=Login").click();
});
