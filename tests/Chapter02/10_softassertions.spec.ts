import { test, expect } from '@playwright/test';

test(' soft assertions', async ({ page }) => {
  await page.goto('https://www.youtube.com/'); 

  //visible,editable,enable,empty

  // await expect(page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first()).toBeVisible();

  // await expect(page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first()).toBeEditable();

  // await expect(page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first()).toBeEnabled();

  // await expect(page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first()).toBeEmpty();

  //verify URL,Title,GText,Count

  await page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first().click();

  await page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first().fill('ilaya raja songs');

  await page.locator('[class="ytSearchboxComponentInput yt-searchbox-input title"]').first().press('Enter');

  //await expect(page).toHaveURL('/youtube\.com\/results\?search_query=ilayaraja(\+|%20)songs/');

  await expect(page).toHaveTitle('ilaya raja songs - YouTube');

  await expect(page.getByText('Ilaiyaraaja song singing only').first()).toContainText('Ilaiyaraaja song singing only');

  await expect(page.getByText('Ilaiyaraaja song singing only').first()).toHaveCount(1);

});
