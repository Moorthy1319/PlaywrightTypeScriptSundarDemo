import { test, expect } from '@playwright/test';

test('get attribute', async ({ page }) => {
  await page.goto('https://www.youtube.com/');
  const icon = page.locator('[class="yt-icon-shape style-scope yt-icon ytSpecIconShapeHost"]');
  const className = await icon.getAttribute('class');
  console.log(`Name is: ${className}`);
}); 