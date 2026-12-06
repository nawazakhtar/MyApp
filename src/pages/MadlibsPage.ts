import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class MadlibsPage extends BasePage {

     yourAge: Locator;
     investmentHorizonDropdown: Locator;
     householdIncome: Locator;
     savingsDropdown: Locator;
     liquidAssets: Locator;
     riskToleranceDropdown: Locator;
     buildMyInvestmentPlanButton : Locator;

    constructor(page: Page) {
        super(page);
        this.yourAge = page.getByRole('textbox', {
            name: 'Your Age'
        });
        this.investmentHorizonDropdown = page.getByRole('button', { 
            name: 'Investment Horizon Change' 
        });
        this.householdIncome = page.getByRole('textbox', { name: 'Income' });
        this.savingsDropdown = page.getByRole('button', { name: 'Savings Percent Estimate' });
        this.liquidAssets = page.getByRole('textbox', { name: 'Net Liquid Assets' });
        this.riskToleranceDropdown = page.getByRole('button').nth(2);
        this.buildMyInvestmentPlanButton = page.getByRole('button', { name: 'Build My Investment Plan' });

    }

    async fillMadlibsPage(age: string, investmentOption: string, householdIncome: string, savingsOption: string, liquidAssets: string, riskToleranceOption: string) {
        await this.yourAge.fill(age);
        await this.selectDropdownByText(this.investmentHorizonDropdown, 'Short')
        await this.householdIncome.click();
        await this.householdIncome.fill(householdIncome);
        await this.selectDropdownByText(this.savingsDropdown, savingsOption);
        await this.liquidAssets.click();
        await this.liquidAssets.fill(liquidAssets);
        await this.selectDropdownByText(this.riskToleranceDropdown, riskToleranceOption);
        await this.buildMyInvestmentPlanButton.click();
    }
}