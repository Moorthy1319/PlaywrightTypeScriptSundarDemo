import {test,expect} from '@playwright/test';

test.beforeAll(async () => {
  console.log('Running Before all tests');
});

test.afterAll(async () => {
  console.log('Running After all tests');
}); 

test.beforeEach(async () => {
  console.log('Running Before each test');
});

test.afterEach(async () => {
  console.log('Running After each test');
});

//write the test
test('Test 1', async ({ page }) => {
    console.log(' Test 1 Executed');

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();

//click the video
await page.getByRole('link', { name: 'Thendral Vandhu Video Song |' }).first().click();



});


//write the test
test('Test2', async ({ page }) => {
    console.log(' Test 2 Executed');

//Navigate to URL
await page.goto('https://www.youtube.com/');

//search with keywords
await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
await page.getByRole('combobox', { name: 'Search' }).press('Enter');

//click the play list
await page.getByRole('tab', { name: 'Videos' }).click();

//click the video
await page.getByRole('link', { name: 'Thendral Vandhu Video Song |' }).first().click();



});