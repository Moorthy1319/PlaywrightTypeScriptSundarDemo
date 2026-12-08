import { test, expect } from '@playwright/test';

test('mouse actions', async ({ page }) => {

    //navigate to URL
    await page.goto('https://jqueryui.com/droppable/')

    await page.getByRole('link', { name: 'Draggable', exact: true }).click({ button: 'middle' });

    await page.getByRole('link', { name: 'Draggable', exact: true }).click({ button: 'right' });

    await page.getByLabel('Search jQuery UI').hover();

    //double click

    await page.getByLabel('Search jQuery UI').dblclick();

}); 