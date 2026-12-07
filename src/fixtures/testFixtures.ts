import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { MadlibsPage } from '@pages/MadlibsPage';
import { InvestmentPlanPage } from '@pages/InvestmentPlanPage';
import { InlineSignupPage } from '@pages/InlineSignupPage';

type QaFixtures = {
    screenshotOnFailure: void;
    homePage: HomePage;
    madlibsPage: MadlibsPage;
    investmentPlanPage: InvestmentPlanPage;
    inlineSignupPage: InlineSignupPage;
};

export const test = base.extend<QaFixtures>({
    screenshotOnFailure: [
        async ({ page }, use, testInfo) => {
            await use();
            if (testInfo.status !== testInfo.expectedStatus && !page.isClosed()) {
                const screenshot = await page.screenshot({ fullPage: true });
                await testInfo.attach('failure-screenshot', {
                    body: screenshot,
                    contentType: 'image/png',
                });
            }
        },
        { auto: true },
    ],

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await use(homePage);
    },

    madlibsPage: async ({ page }, use) => {
        const madlibsPage = new MadlibsPage(page);
        await use(madlibsPage);
    },

    investmentPlanPage: async ({ page }, use) => {
        const investmentPlanPage = new InvestmentPlanPage(page);
        await use(investmentPlanPage);
    },

    inlineSignupPage: async ({ page }, use) => {
        const inlineSignupPage = new InlineSignupPage(page);
        await use(inlineSignupPage);
    },
});

export { expect };