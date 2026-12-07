# QA Automation Workspace Rules (Playwright + TypeScript)

These rules apply to all test planning, test generation, Page Object edits, and failure triage in this repository.

## Architecture & Conventions

- **Page Object Model (POM) Required:** Put page locators and user-facing page actions inside `src/pages/` extending `BasePage`. Never scatter raw selectors inside `src/tests/*.spec.ts`.
- **Use Dropdown Helper:** When selecting an option from a UI dropdown, use `this.selectDropdownByText(dropdown, optionText, scope?)` from `BasePage` instead of duplicating dropdown click-and-select steps in Page Objects or specs.
- **Fixtures First:** Import `test` and `expect` from `../fixtures/testFixtures` (or `@fixtures/testFixtures`) instead of `@playwright/test` directly so specs reuse shared Page Object fixtures.
- **Keep `src/tests/seed.spec.ts` Clean:** Preserve `src/tests/seed.spec.ts` as the clean bootstrap entry point for exploratory planning.

## Locator & Waiting Standards

- **Locator Priority:**
  1. `getByRole()` (with accessible `name`)
  2. `getByLabel()` / `getByPlaceholder()`
  3. `getByText()`
  4. `getByTestId()`
  5. Stable CSS only as a last resort. Avoid brittle XPath or auto-generated class names.
- **Web-First Assertions Only:** Use `await expect(locator).toBeVisible()`, `toHaveText()`, `toContainText()`, etc.
- **No Hard Waits:** Never use `page.waitForTimeout(...)` or fixed sleeps. Rely on Playwright auto-waiting and web-first assertions.

## Verification & Self-Healing Guardrails

- **Always Verify Changes:** After generating or editing any test or Page Object, run `npm run typecheck` and `npx playwright test <file>` to confirm compilation and execution.
- **Never Mask Real Bugs:** When healing a failing test, verify via DOM/accessibility state whether the failure is a harmless selector/UI change or an actual application defect. Report real defects instead of weakening assertions to force a pass.
