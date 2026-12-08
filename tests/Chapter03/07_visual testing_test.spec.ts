import {test,expect} from '@playwright/test';

//write the test
//test('visual comparison test ', async ({ page }) => {

//Navigate to URL
//await page.goto('https://www.github.com/login');

//await expect(page).toHaveScreenshot ('Githublogin page.png');

//await page.locator('#login_field').fill('playwright with type script ');

//await expect(page).toHaveScreenshot ('Githublogin page.png');

//write the test
test('visual element comparison test ', async ({ page }) => {

//Navigate to URL
await page.goto('https://www.github.com/login');

await expect(page).toHaveScreenshot ('Githublogin page.png');

await page.locator('[class=auth-form-body mt-3]')

await expect(page).toHaveScreenshot ('Githublogin page element.png');



});