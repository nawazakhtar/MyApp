import {Locator, Page, expect} from '@playwright/test';

export class BasePage {
    page : Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
   * Navigates to a path relative to Playwright's configured baseURL.
   */
    async goto(path = '') {
        await this.page.goto(path);
    }

    /**
   * Asserts the current page URL matches the expected string or pattern.
   */
    async expectUrl(expected: string | RegExp) {
        await expect(this.page).toHaveURL(expected);
  }

  private escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  async selectDropdownByText(
    dropdown: Locator,
    optionText: string | RegExp,
    scope: Locator | Page = this.page
  ) {
    await dropdown.click();
    const nameMatcher =
      typeof optionText === 'string'
        ? new RegExp(`^${this.escapeRegExp(optionText)}(?:\\.|\\s|$)`, 'i')
        : optionText;
    await scope.getByRole('option', { name: nameMatcher }).click();
  }
}