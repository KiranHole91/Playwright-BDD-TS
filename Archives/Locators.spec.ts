import { test, expect } from '@playwright/test';

test('test for Locators', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator("//*[@id='user-name']").click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('#password').click();
  await page.locator('#password').fill('secret_sauce');
  await page.locator('text=Login').click();
});

test('test locators with options to filter the locator further', async ({
  page,
}) => {
  await page.goto('https://www.saucedemo.com/');
  await page
    .locator('.form-group', { has: page.locator('input#user-name') })
    .click();
  await page
    .locator('.form-group', { hasNot: page.locator('div#submit') })
    .hover();
  await page.locator('.form-group', { hasText: 'password' }).hover();
  await page.locator('.form-group', { hasNotText: 'password' }).hover();
});

test('Locators by playwright', async ({ page }) => {});
