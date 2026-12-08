import { test, expect } from '@playwright/test';

test('testjenkins', {tag:['@PlaywrightwithJenkins']} , async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('ilaya');
  await page.getByRole('link', { name: 'View Channel' }).click();
  await page.getByRole('tab', { name: 'Playlists' }).click();
  await expect(page.getByRole('link', { name: 'Ilaiyaraaja Background Scores' })).toBeVisible();
});
