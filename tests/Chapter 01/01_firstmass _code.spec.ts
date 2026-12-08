import {test,expect} from '@playwright/test';

//write the test
test('you tube log in', { tag: ['@PlaywrightwithJenkins'] }, async ({ page }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();

//click the video
await page.getByRole('link', { name: 'Thendral varala vanthu ilai0909 Vandhu Video Song |' }).first().click();



});
