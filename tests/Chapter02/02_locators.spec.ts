import { test, expect } from '@playwright/test';

//write the test
test('locators', async ({ page }) => {

    //Navigate to URL
    //await page.goto('https://www.youtube.com/');

    await page.goto('https://www.youtube.com/');


    //getbyrole locator

    //await page.getByRole('link',{name:'Home'}).click();

    //await page.getByLabel('Guide',{exact:true}).first().click();

    //Grtby alt atribute


    //getby text ID

    //await page.getByTestId('yt-simple-endpoint style-scope ytd-mini-guide-entry-renderer').first().click();

    //Get by Text

    //await page.getByText('Sign in').click

    //Get by placeholder

    //Get by Xpath

    //await page.locator("//input[@name='search_query']").fill('ilaya raja songs');

    //Get by CSS
     //await page.locator('input[name="search_query"]').fill('ilaya raja songs');
});