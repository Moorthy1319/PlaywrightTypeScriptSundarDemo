 // TestFixture - Import JsonHelper, interface






 import { loadTestData } from '../utils/Json.helper';



import { TestData } from '../interface/module1TestData.interface';

 
 import { test as base } from '@playwright/test';

export const test = base.extend<{ 
  
  testData: TestData;
  
  saveLogs: void }>({

  
  saveLogs: [async ({}, use) => {
    console.log('Global before is running...');

    await use();

    console.log('Global afterEach is running...');
  },
  { auto: true }],

  testData: async ({}, use) => {
    const testData = await loadTestData();
    await use(testData);
  }

});

export { expect } from '@playwright/test';