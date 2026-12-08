import {test,expect} from '@playwright/test';

//write the test
test('drag and drop', async ({ page }) => {

//Navigate to URL
await page.goto('https://jqueryui.com/droppable/');

const iframe = page.frameLocator('[class="demo-frame"]');

//dragelement and drop element
const dragElement = iframe.locator('[id="draggable"]');
const dropElement = iframe.locator('[id="droppable"]');

await dragElement.dragTo(dropElement);
})
