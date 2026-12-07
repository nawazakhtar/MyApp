import { test, expect } from '../fixtures/testFixtures';

test.describe('SigFig Onboarding - Happy Path', () => {
    test('OB-HP-01: completes full questionnaire via Invest with SigFig and renders Investment Plan', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await expect(homePage.getStartedTitle).toBeVisible();
        await homePage.navigateToMadlibsPage();

        await madlibsPage.expectFormEditable();
        await madlibsPage.fillAge('30');
        await madlibsPage.selectInvestmentHorizon('Intermediate');
        await madlibsPage.expectFullFormVisible();
        await madlibsPage.fillIncome('75000');
        await madlibsPage.selectSavingsPercent('10-20%');
        await madlibsPage.fillLiquidAssets('100000');
        await madlibsPage.selectRiskTolerance('Moderate');
        await madlibsPage.submit();

        await investmentPlanPage.expectLoaded();
        await madlibsPage.expectFormLocked();
    });

    test('OB-HP-02: toggles between Standard and Tax-Sheltered allocation views', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('30', 'Intermediate', '75000', '10-20%', '100000', 'Moderate');
        await investmentPlanPage.expectLoaded();

        await expect(investmentPlanPage.standardAllocationHeading).toBeVisible();
        await investmentPlanPage.toggleToTaxShelteredAllocation();
        await investmentPlanPage.toggleToStandardAllocation();
    });

    test('OB-HP-03: adjusts risk tolerance via inline slider and resets to recommended allocation', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('30', 'Intermediate', '75000', '10-20%', '100000', 'Moderate');
        await investmentPlanPage.expectLoaded();

        await investmentPlanPage.openRiskToleranceSlider();
        const initialSplit = await investmentPlanPage.allocationSplitHeading.innerText();
        const initialSliderValue = await investmentPlanPage.riskSlider.getAttribute('aria-valuenow');
        expect(initialSliderValue).not.toBeNull();

        await investmentPlanPage.shiftRiskSlider('left', 35);
        await expect(investmentPlanPage.riskSlider).not.toHaveAttribute(
            'aria-valuenow',
            initialSliderValue!
        );
        await expect(investmentPlanPage.allocationSplitHeading).not.toHaveText(initialSplit);

        await investmentPlanPage.resetRiskTolerance();
        await expect(investmentPlanPage.riskSlider).toHaveAttribute(
            'aria-valuenow',
            initialSliderValue!
        );
        await expect(investmentPlanPage.allocationSplitHeading).toHaveText(initialSplit);
    });

    test('OB-HP-04: proceeds from Investment Plan to Inline Sign-Up form', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
        inlineSignupPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('30', 'Intermediate', '75000', '10-20%', '100000', 'Moderate');
        await investmentPlanPage.expectLoaded();

        await investmentPlanPage.proceedToInlineSignup();
        await inlineSignupPage.expectLoaded();
    });

    test('OB-HP-05: unlocks questionnaire via Change button and recalculates Investment Plan', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('35', 'Short', '60000', '0-10%', '50000', 'Very Low');
        await investmentPlanPage.expectLoaded();

        const initialSplit = await investmentPlanPage.allocationSplitHeading.innerText();

        await madlibsPage.unlockForEditing();
        await madlibsPage.selectInvestmentHorizon('Long');
        await madlibsPage.selectRiskTolerance('Very High');
        await madlibsPage.submit();

        await investmentPlanPage.expectLoaded();
        await expect(investmentPlanPage.allocationSplitHeading).not.toHaveText(initialSplit);
    });

    test('OB-HP-06: enters active questionnaire from bottom Lets Get Started CTA', async ({
        homePage,
        madlibsPage,
    }) => {
        await homePage.navigateFromLetsGetStarted();
        await madlibsPage.expectFormEditable();
    });
});

test.describe('SigFig Onboarding - Validation & Boundary Cases', () => {
    test('OB-VB-01: accepts lower and upper valid age boundaries (18 and 120)', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('18', 'Short', '50000', '0-10%', '25000', 'Low');
        await investmentPlanPage.expectLoaded();

        await madlibsPage.unlockForEditing();
        await madlibsPage.fillAge('120');
        await madlibsPage.submit();
        await investmentPlanPage.expectLoaded();
    });

    test('OB-VB-02: rejects out-of-range ages (17 and 121) with age range alert', async ({
        homePage,
        madlibsPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('17', 'Short', '50000', '0-10%', '25000', 'Low');

        await expect(madlibsPage.yourAge).toHaveAttribute('aria-invalid', 'true');
        await expect(madlibsPage.ageErrorAlert).toContainText(
            'Please enter a valid age between 18 and 120.'
        );
        await madlibsPage.expectFormEditable();

        await madlibsPage.fillAge('121');
        await madlibsPage.submit();

        await expect(madlibsPage.yourAge).toHaveAttribute('aria-invalid', 'true');
        await expect(madlibsPage.ageErrorAlert).toContainText(
            'Please enter a valid age between 18 and 120.'
        );
    });

    test('OB-VB-03: accepts zero Net Liquid Assets when Age and Income are valid', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('25', 'Intermediate', '50000', '10-20%', '0', 'Moderate');

        await investmentPlanPage.expectLoaded();
    });

    test('OB-VB-04: formats currency with commas and rejects non-numeric input in Net Liquid Assets', async ({
        homePage,
        madlibsPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillAge('30');
        await madlibsPage.selectInvestmentHorizon('Intermediate');
        await madlibsPage.expectFullFormVisible();

        await madlibsPage.fillLiquidAssets('88000');
        await expect(madlibsPage.liquidAssets).toHaveValue('88,000');

        await madlibsPage.liquidAssets.click();
        await madlibsPage.liquidAssets.pressSequentially('abc');
        await expect(madlibsPage.liquidAssets).toHaveValue('88,000');

        await madlibsPage.fillIncome('125000');
        await expect(madlibsPage.householdIncome).toHaveValue('125,000');
    });

    test('OB-VB-05: enforces password minimum length and shows live complexity requirements', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
        inlineSignupPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('30', 'Intermediate', '75000', '10-20%', '100000', 'Moderate');
        await investmentPlanPage.expectLoaded();
        await investmentPlanPage.proceedToInlineSignup();
        await inlineSignupPage.expectLoaded();

        await inlineSignupPage.fillCredentials('validuser123', '123', 'valid.qa@example.com');
        await expect(inlineSignupPage.passwordWeakLabel).toBeVisible();
        for (const hint of inlineSignupPage.passwordChecklistHints) {
            await expect(hint).toBeVisible();
        }

        await inlineSignupPage.submit();
        await expect(inlineSignupPage.passwordMinLengthError).toBeVisible();

        await inlineSignupPage.passwordInput.fill('Str0ng!Pass99');
        await expect(inlineSignupPage.passwordMinLengthError).toBeHidden();
    });

    test('OB-VB-06: validates short username and invalid email format on Sign-Up', async ({
        homePage,
        madlibsPage,
        investmentPlanPage,
        inlineSignupPage,
    }) => {
        await homePage.navigateToMadlibsPage();
        await madlibsPage.fillMadlibsPage('30', 'Intermediate', '75000', '10-20%', '100000', 'Moderate');
        await investmentPlanPage.expectLoaded();
        await investmentPlanPage.proceedToInlineSignup();
        await inlineSignupPage.expectLoaded();

        await inlineSignupPage.fillCredentials('ab', 'Str0ng!Pass99', 'invalid-email');
        await inlineSignupPage.submit();

        await expect(inlineSignupPage.usernameTooShortError).toBeVisible();
        await expect(inlineSignupPage.emailInvalidError).toBeVisible();
    });
});
