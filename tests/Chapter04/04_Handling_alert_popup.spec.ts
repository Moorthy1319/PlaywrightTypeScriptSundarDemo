import { test, expect } from '@playwright/test';

// test('Handeling Alert in playwright', async ({ page }) => {
//   await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
//    page.once('dialog',dialog =>{
//     dialog.accept();
//     console.log(`Alert message is : ${dialog.message()}`)
//    })
//   await page.getByText('See an example alert',{exact : true }).click();


//   test('Handeling Popup in playwright', async ({ page }) => {
//   await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');
//    page.once('dialog',dialog =>{
//     //dialog.accept();
//     dialog.dismiss();
//     console.log(`Alert message is : ${dialog.message()}`)
//    await page.getByText('See a sample confirm ',{exact : true }).click();

//    })

  

  //handeling prompts in URL

test('Handling prompts in URL', async ({ page }) => {

    //Go to URL

    await page.goto('https://www.selenium.dev/documentation/webdriver/interactions/alerts/');

  page.once('dialog',dialog =>{
   
    console.log(`Alert message is : ${dialog.message()}`)
    dialog.accept('test playwright');

})

await page.getByText('See a sample prompt ',{exact : true }).click();

})