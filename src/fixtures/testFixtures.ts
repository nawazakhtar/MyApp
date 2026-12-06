import { test as base, expect} from '@playwright/test';
import { HomePage } from "../pages/HomePage"
import { MadlibsPage } from '@pages/MadlibsPage';

type QaFixtures = {
    homePage : HomePage;
    madlibsPage : MadlibsPage;
};

export const test = base.extend<QaFixtures>({
    homePage : async( { page }, use ) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await use(homePage);
    },

    madlibsPage : async( { page }, use ) => {
        const madlibsPage = new MadlibsPage(page);
        await use(madlibsPage);
    }
});