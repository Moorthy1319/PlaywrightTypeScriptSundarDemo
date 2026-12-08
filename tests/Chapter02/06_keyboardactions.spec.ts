import { test, expect } from '@playwright/test';

test('keyboard actions', async ({ page }) => {


  await page.goto('https://www.youtube.com/');

  // //enter
  // await page.getByPlaceholder('Search', { exact: true }).first().click();

  // await page.getByPlaceholder('Search', { exact: true }).first().fill('Ilaya Raja Songs');

  // await page.getByPlaceholder('Search', { exact: true }).first().press('Enter');

  // //control + a
  // await page.getByPlaceholder('Search', { exact: true }).first().press('Control+a');

  // //delete  
  // await page.getByPlaceholder('Search', { exact: true }).first().press('Delete');

  //Press Tab and Enter

  await page.getByPlaceholder('Search', { exact: true }).first().click();

  await page.getByPlaceholder('Search', { exact: true }).first().fill('Ilaya Raja Songs');

  await page.getByPlaceholder('Search', { exact: true }).first().press('Tab');    
  
  await page.getByPlaceholder('Search', { exact: true }).first().press('Enter');






   

})
