import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for the SigFig Inline Account Sign-Up step (`step=inlineSignup`).
 */
export class InlineSignupPage extends BasePage {
    readonly yourPortfolioHeading: Locator;
    readonly stockBondSplitLabel: Locator;
    readonly openAccountHeading: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly emailInput: Locator;
    readonly signUpButton: Locator;
    readonly termsOfServiceLink: Locator;
    readonly policiesLink: Locator;
    readonly usernameRequiredError: Locator;
    readonly usernameTooShortError: Locator;
    readonly passwordWeakLabel: Locator;
    readonly passwordMinLengthError: Locator;
    readonly emailRequiredError: Locator;
    readonly emailInvalidError: Locator;
    readonly passwordChecklistHints: Locator[];

    constructor(page: Page) {
        super(page);
        this.yourPortfolioHeading = page.getByRole('heading', { name: 'Your Portfolio' });
        this.stockBondSplitLabel = page.getByText(/Stock\/Bond Split:/i);
        this.openAccountHeading = page.getByRole('heading', { name: 'Open Your Account' });
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.signUpButton = page.getByRole('button', { name: 'Sign Up' });
        this.termsOfServiceLink = page.getByRole('link', { name: /Terms of Service/i });
        this.policiesLink = page.getByRole('link', { name: /Policies/i });
        this.usernameRequiredError = page.getByText('Please choose a username');
        this.usernameTooShortError = page.getByText('Username is too short');
        this.passwordWeakLabel = page.getByText('Weak', { exact: true });
        this.passwordMinLengthError = page.getByText('8 character minimum');
        this.emailRequiredError = page.getByText('Please enter your email');
        this.emailInvalidError = page.getByText('Invalid email address');
        this.passwordChecklistHints = [
            page.getByText('Minimum 8 characters'),
            page.getByText('Include at least one uppercase letter'),
            page.getByText('Include at least one lowercase letter'),
            page.getByText('Include at least one number'),
            page.getByText('Include at least one symbol or special character'),
        ];
    }

    async expectLoaded() {
        await this.expectUrl(/step=inlineSignup/);
        await expect(this.yourPortfolioHeading).toBeVisible();
        await expect(this.stockBondSplitLabel).toBeVisible();
        await expect(this.openAccountHeading).toBeVisible();
        await expect(this.signUpButton).toBeVisible();
        await expect(this.termsOfServiceLink).toBeVisible();
        await expect(this.policiesLink).toBeVisible();
    }

    async fillCredentials(username: string, password: string, email: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.emailInput.fill(email);
    }

    async submit() {
        await this.signUpButton.click();
    }
}
