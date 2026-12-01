import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/login');
  await page.getByRole('textbox', { name: 'E-Mail Address' }).click();
  await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('xy@bb.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('1213');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByText('Warning: No match for E-Mail').click();
  await page.locator('div').nth(2).click();
  await page.getByRole('link', { name: 'Continue' }).click();
});