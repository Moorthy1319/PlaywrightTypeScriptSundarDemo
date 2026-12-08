import { test, expect } from '@playwright/test'


//Navigate to URL

test('screenshot practice', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dropdown')

    //element ss

    await page.getByLabel('Main navigation').screenshot({ path: 'tests/sundarss_element_screenshot33.png' })

    await page.screenshot({ path: 'test-results.page_screenshot33.png' })

    await page.screenshot({ path: 'test-results.full_page_screenshot33.png', fullPage: true })



})





