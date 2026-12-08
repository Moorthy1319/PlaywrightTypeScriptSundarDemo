//import {test,expect} from '@playwright/test';

import { test } from '../../src/fixture/testfixture';

import { Homepage } from '../../src/Pages/Homepage';
import {ResultPage} from '../../src/Pages/ResultPage';
import { PlayListPage } from '../../src/Pages/PlaylistPage';




//write the test
test('POM', async ({ page }) => {

    //object of the homepage

    const homePage = new Homepage(page);
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);
    


      //object of the result page

    const resultPage = new ResultPage(page);
    await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`);

    // oblect of the playlist page

    const playlistPage = new PlayListPage(page);
    await playlistPage.validatePageTitle(`${process.env.SEARCH_KEYWORDS}`);

});
     


