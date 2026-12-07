import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the SigFig Investment Plan step (`step=goalsInlinePlan`).
 */
export class InvestmentPlanPage extends BasePage {
    readonly planHeading: Locator;
    readonly recommendationHeading: Locator;
    readonly allocationSplitHeading: Locator;
    readonly editRiskToleranceLink: Locator;
    readonly riskSlider: Locator;
    readonly resetRiskLink: Locator;
    readonly standardAllocationHeading: Locator;
    readonly taxShelteredAllocationHeading: Locator;
    readonly viewTaxShelteredLink: Locator;
    readonly viewStandardLink: Locator;
    readonly taxShelteredDescription: Locator;
    readonly realEstateSliceLabel: Locator;
    readonly readyStartInvestingButton: Locator;

    constructor(page: Page) {
        super(page);
        this.planHeading = page.getByRole('heading', { name: 'Your Investment Plan' });
        this.recommendationHeading = page.getByRole('heading', {
            name: /We recommend a .* Portfolio for you\./i,
        });
        this.allocationSplitHeading = page.getByRole('heading', { name: /^\d+\/\d+$/ });
        this.editRiskToleranceLink = page.getByRole('link', { name: /Edit Risk Tolerance/i });
        this.riskSlider = page.getByRole('slider');
        this.resetRiskLink = page.getByRole('link', { name: 'Reset', exact: true });
        this.standardAllocationHeading = page.getByRole('heading', {
            name: 'Standard Allocation',
        });
        this.taxShelteredAllocationHeading = page.getByRole('heading', {
            name: 'Tax-Sheltered Allocation',
        });
        this.viewTaxShelteredLink = page.getByRole('link', {
            name: 'View Tax-Sheltered Allocation',
        });
        this.viewStandardLink = page.getByRole('link', {
            name: 'View Standard Allocation',
        });
        this.taxShelteredDescription = page.getByText(
            /Our allocation strategy for tax-sheltered accounts/i
        );
        this.realEstateSliceLabel = page.getByText(/Real Estate/i).first();
        this.readyStartInvestingButton = page.getByRole('button', {
            name: 'Ready? Start Investing',
        });
    }

    async expectLoaded() {
        await this.expectUrl(/step=goalsInlinePlan/);
        await expect(this.planHeading).toBeVisible();
        await expect(this.recommendationHeading).toBeVisible();
        await expect(this.readyStartInvestingButton).toBeVisible();
    }

    async toggleToTaxShelteredAllocation() {
        await this.viewTaxShelteredLink.click();
        await expect(this.taxShelteredAllocationHeading).toBeVisible();
        await expect(this.taxShelteredDescription).toBeVisible();
        await expect(this.realEstateSliceLabel).toBeVisible();
        await expect(this.viewStandardLink).toBeVisible();
    }

    async toggleToStandardAllocation() {
        await this.viewStandardLink.click();
        await expect(this.standardAllocationHeading).toBeVisible();
        await expect(this.viewTaxShelteredLink).toBeVisible();
    }

    async openRiskToleranceSlider() {
        await this.editRiskToleranceLink.click();
        await expect(this.riskSlider).toBeVisible();
        await expect(this.resetRiskLink).toBeVisible();
    }

    async shiftRiskSlider(direction: 'left' | 'right', steps: number) {
        const key = direction === 'left' ? 'ArrowLeft' : 'ArrowRight';
        await this.riskSlider.focus();
        for (let i = 0; i < steps; i++) {
            await this.page.keyboard.press(key);
        }
    }

    async resetRiskTolerance() {
        await this.resetRiskLink.click();
    }

    async proceedToInlineSignup() {
        await this.readyStartInvestingButton.click();
    }
}
