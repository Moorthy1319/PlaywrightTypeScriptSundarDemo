


import { expect, Locator, Page } from '@playwright/test';
import { title } from 'process';

export class PlayListPage {

    readonly page: Page;

    constructor (page:Page) {
        this.page = page;
    }
    
    //methods

    async validatePageTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
        
    }    
}