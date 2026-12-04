import { chromium, test } from '@playwright/test';

test('kick start with playwright', async () => {
  //Create page manually
  // const browser = await chromium.launch()
  // const context = await browser.newContext()
  // const page = await context.newPage()

  await page.goto('https://www.google.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
});
