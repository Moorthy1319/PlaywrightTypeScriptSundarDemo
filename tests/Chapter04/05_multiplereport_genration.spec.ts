import {test,expect} from '@playwright/test';

//write the test
test('test1', async ({ page }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();
});



//write the test
test('test2', async ({ page }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();
});

//write the test
test('test3', async ({ page }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();
});

//write the test
test('test4', async ({ page }) => {

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: '123Videos456' }).click();


});
