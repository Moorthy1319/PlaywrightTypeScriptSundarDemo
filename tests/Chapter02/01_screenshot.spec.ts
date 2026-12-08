import { test, expect } from '@playwright/test';

test('capture screen shot in playwright', async ({ page }) => {
  await page.goto('https://www.youtube.com/@testerstalk');

  console.log ( "test statrted");


  

  //element screenshot

  await page.locator('#page-header-banner').screenshot({path:'tests/02Chapter/screenshot.png'});

  //page screenshot

  await page.screenshot({path:'tests/02Chapter/page_screenshot.png'});

  //full page screenshot

    await page.screenshot({path:'tests/02Chapter/full_page_screenshot.png', fullPage:true});



});