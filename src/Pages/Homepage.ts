


import { Locator, Page } from '@playwright/test';

export class Homepage {

    readonly page:Page;

    readonly searchTextbox:Locator;

    constructor (page:Page) {
        this.page = page;

        //elements
 
        this.searchTextbox =page.locator('#_woEWa6L0Fqe_seMPrLz18Qo_78');  

    }

    //methods

    async goToURL () {
    await this.page.goto(`${process.env.GOOGLE_URL}`);

    }

    async searchWithKeywords (keywords:string) {
        await this.searchTextbox.click();
        await this.searchTextbox.fill(keywords);
        await this.searchTextbox.press('Enter');
    }    
}