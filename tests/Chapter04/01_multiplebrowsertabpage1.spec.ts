import {test,expect} from '@playwright/test';

//write the test
test('Multiple Browser/tabs', async ({ page, browser }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();

//click the video
await page.getByRole('link', { name: 'Thendral Vandhu Video Song |' }).first().click();

const context2 = await browser.newContext();
const page2 = await context2.newPage();

await page2.goto('https://www.youtube.com/');

//search with keywords
await page2.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page2.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page2.getByRole('tab', { name: 'Videos' }).click();


//click the video
await page2.getByRole('link', { name: 'Thendral Vandhu Video Song |' }).first().click();

const newTab =await context2.newPage();

//Navigate to URL
await newTab.goto('https://www.youtube.com/');

//search with keywords
await newTab.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await newTab.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await newTab.getByRole('tab', { name: 'Videos' }).click();

//click the video
await newTab.getByRole('link', { name: 'Thendral Vandhu Video Song |' }).first().click();

});