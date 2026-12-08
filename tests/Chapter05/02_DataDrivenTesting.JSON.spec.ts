 import {test,expect} from '@playwright/test';
 import testData from '../../test-data/qa/testdata.json';

 type TestData = {
    TestDataSet1: {
    Skill1: string,
    Skill2: string
  },
 
  TestDataSet2:{
    Skill1: string,
    Skill2: string
    
  },
}

   const typedTestData = testData as TestData;
   for (const dataSetName in typedTestData) {
    const skill = typedTestData[dataSetName as keyof TestData];
 
     //write the test
 test('Data Driven testing Json file', async ({ page }) => {
 
 //Navigate to URL
 await page.goto('https://www.youtube.com/');
 
 //search with keywords
 await page.getByRole('combobox', { name: 'Search' }).fill('Ilaya Raja Songs');
 await page.getByRole('combobox', { name: 'Search' }).press('Enter');
 
 //click the play list
 await page.getByRole('tab', { name: 'Videos' }).click();
 
 //click the video
 await page.getByRole('link', { name: 'Thendral varala vanthu ilai0909 Vandhu Video Song |' }).first().click();
  
 
 
 });