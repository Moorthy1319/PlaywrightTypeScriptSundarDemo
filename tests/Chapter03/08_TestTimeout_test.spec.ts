import {test,expect} from '@playwright/test';

//write the test
test('you tube log in', async ({ page }) => {

//Navigate to URL

test.setTimeout( 1*60*1000);
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos454545' }).click({timeout:5000});

//click the video
//await expect(page).toHaveTitle('Thendral Vandhu Video Song |');



});