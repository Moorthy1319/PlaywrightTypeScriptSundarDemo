import {test, expect} from '@playwright/test';

test ('dropdown test', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await page.getByLabel('Create new account').click();


//using visible text

await page.getByLabel('Select month').click();
await page.getByRole('option', { name: 'Jan' }).click();

await page.locator('//div[@aria-label="Select day"]').click();
await page.getByRole('option', { name: '1' ,exact: true}).click();

});

