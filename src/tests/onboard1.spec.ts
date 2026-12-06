import { test } from "../../src/fixtures/testFixtures";

test.describe('Onboarding flow', () => {
    test('onboard user', async ( { homePage, madlibsPage }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('21', 'Intermediate', '50000', '10-20%', '70000', 'Moderate');
    });

    test('onboard user 1', async ( { homePage, madlibsPage }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('31', 'Intermediate', '60000', '10-20%', '80000', 'Moderate');
    });
});