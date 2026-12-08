import {test, expect} from '@playwright/test';


//navigate to URL

test('dropdownpractice', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dropdown');

    //choose dropdown

    await page.locator('[id="dropdown"]').click();
    await page.getByRole('option',{ name : 'Option 2' }).click();



});