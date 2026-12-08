import { test, expect } from '@playwright/test';

test('datepickertest', async ({ page }) => {
    await page.goto('https://jqueryui.com/datepicker/');
    //hardcoded code
     const iframe = page.frameLocator('[class="demo-frame"]');
     await iframe.locator('[class="hasDatepicker"]').fill('06/06/2022');

    //selecting dynamic date

    //const iframe = page.frameLocator('[class="demo-frame"]');
    //await iframe.locator('[class="hasDatepicker"]').click();
    //await iframe.locator('[class=" ui-datepicker-days-cell-over  ui-datepicker-today"]').click();

    //pastdate

    // const iframe = page.frameLocator('[class="demo-frame"]');
    // await iframe.locator('[class="hasDatepicker"]').click();
    // await iframe.locator('[title="Prev"]').click();
    // await iframe.locator('text=15').click();

    //Future date  

    await iframe.locator('[class="hasDatepicker"]').click();
    await iframe.locator('[data-handler="next"]').click();
    await iframe.locator('text=15').click();




});