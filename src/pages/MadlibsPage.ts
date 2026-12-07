import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the SigFig "Tell Us About Yourself" Madlibs questionnaire.
 */
export class MadlibsPage extends BasePage {
    readonly questionnaireForm: Locator;
    readonly yourAge: Locator;
    readonly investmentHorizonDropdown: Locator;
    readonly householdIncome: Locator;
    readonly savingsDropdown: Locator;
    readonly liquidAssets: Locator;
    readonly riskToleranceDropdown: Locator;
    readonly buildMyInvestmentPlanButton: Locator;
    readonly changeButton: Locator;
    readonly ageErrorAlert: Locator;
    readonly incomeError: Locator;

    constructor(page: Page) {
        super(page);
        this.yourAge = page.getByRole('textbox', { name: 'Your Age' });
        this.questionnaireForm = page.locator('form').filter({ has: this.yourAge });
        this.investmentHorizonDropdown = this.questionnaireForm.getByRole('button', {
            name: /Investment Horizon/i,
        });
        this.householdIncome = this.questionnaireForm.getByRole('textbox', { name: 'Income' });
        this.savingsDropdown = this.questionnaireForm.getByRole('button', {
            name: /Savings Percent Estimate/i,
        });
        this.liquidAssets = this.questionnaireForm.getByRole('textbox', {
            name: 'Net Liquid Assets',
        });
        // Risk tolerance button exposes only the active value (e.g. "Low"), so scope to the 3rd dropdown button in the form.
        this.riskToleranceDropdown = this.questionnaireForm.getByRole('button').nth(2);
        this.buildMyInvestmentPlanButton = this.questionnaireForm.getByRole('button', {
            name: 'Build My Investment Plan',
        });
        this.changeButton = this.questionnaireForm.getByRole('button', {
            name: 'Change',
            exact: true,
        });
        this.ageErrorAlert = this.questionnaireForm.getByRole('alert');
        this.incomeError = this.questionnaireForm.getByText('Please enter a valid income.');
    }

    /**
     * Replaces the current value of a masked currency textbox safely.
     */
    private async fillCurrencyField(field: Locator, value: string) {
        await field.click();
        await field.selectText();
        await field.fill(value);
    }

    async expectFormEditable() {
        await expect(this.yourAge).toBeEnabled();
        await expect(this.investmentHorizonDropdown).toBeEnabled();
    }

    async expectFullFormVisible() {
        await expect(this.householdIncome).toBeVisible();
        await expect(this.liquidAssets).toBeVisible();
        await expect(this.buildMyInvestmentPlanButton).toBeVisible();
    }

    async expectFormLocked() {
        await expect(this.yourAge).toBeDisabled();
        await expect(this.householdIncome).toBeDisabled();
        await expect(this.liquidAssets).toBeDisabled();
        await expect(this.changeButton).toBeVisible();
    }

    async fillAge(age: string) {
        await this.yourAge.fill(age);
    }

    async selectInvestmentHorizon(optionText: string) {
        await this.selectDropdownByText(this.investmentHorizonDropdown, optionText);
    }

    async fillIncome(householdIncome: string) {
        await this.fillCurrencyField(this.householdIncome, householdIncome);
    }

    async selectSavingsPercent(optionText: string) {
        await this.selectDropdownByText(this.savingsDropdown, optionText);
    }

    async fillLiquidAssets(liquidAssets: string) {
        await this.fillCurrencyField(this.liquidAssets, liquidAssets);
    }

    async selectRiskTolerance(optionText: string) {
        await this.selectDropdownByText(this.riskToleranceDropdown, optionText);
    }

    async submit() {
        await this.buildMyInvestmentPlanButton.click();
    }

    async unlockForEditing() {
        await this.changeButton.click();
        await this.expectFormEditable();
    }

    async fillMadlibsPage(
        age: string,
        investmentOption: string,
        householdIncome: string,
        savingsOption: string,
        liquidAssets: string,
        riskToleranceOption: string
    ) {
        await this.fillAge(age);
        await this.selectInvestmentHorizon(investmentOption);
        await this.fillIncome(householdIncome);
        await this.selectSavingsPercent(savingsOption);
        await this.fillLiquidAssets(liquidAssets);
        await this.selectRiskTolerance(riskToleranceOption);
        await this.submit();
    }
}
