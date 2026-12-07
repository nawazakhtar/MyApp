import { BasePage } from "./BasePage";
import { expect, Locator, Page } from "@playwright/test";

export class HomePage extends BasePage {

    getStartedTitle: Locator
    letsGetStartedButton: Locator
    investWithSigfig: Locator

    constructor(page: Page) {
        super(page);
        this.getStartedTitle = page.getByText('Let us help you put your');
        this.letsGetStartedButton = page.getByRole('button', {
            name : 'Let\'s Get Started'
        });
        this.investWithSigfig = page.getByRole('button', {
            name: 'Invest with SigFig'
        });
    }

    async open() {
        await this.goto();
        await expect(this.getStartedTitle).toBeVisible();
    }

    async navigateToMadlibsPage() {
        await this.investWithSigfig.click();
    }

    /**
     * Starts the onboarding questionnaire from the bottom "Let's Get Started" CTA.
     */
    async navigateFromLetsGetStarted() {
        await this.letsGetStartedButton.click();
    }
}