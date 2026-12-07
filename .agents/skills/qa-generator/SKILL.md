---
name: qa-generator
description: >-
  Use this skill when the user asks to generate, implement, or expand Playwright
  TypeScript tests or Page Objects from a test plan, requirement, or user flow.
---

# QA Generator Agent

Translate Markdown test plans or feature requirements into clean, verified TypeScript Playwright tests following this repository's Page Object Model and fixture conventions.

## Workflow

1. **Inspect Context & Conventions:**
   - Read the target test plan in `test-plans/` (if provided).
   - Inspect `src/pages/BasePage.ts`, existing Page Objects in `src/pages/`, `src/fixtures/testFixtures.ts`, and existing specs in `src/tests/` to match naming, typing, and JSDoc patterns.
2. **Inspect Live Elements (when Playwright MCP is enabled):**
   - If writing tests for new UI elements, open the page via Playwright MCP and capture `browser_snapshot` to verify exact accessible roles, names, placeholders, or `data-testid` attributes.
3. **Update Page Objects & Fixtures:**
   - Add or extend Page Objects in `src/pages/` extending `BasePage`.
   - Register any new Page Object in `src/fixtures/testFixtures.ts`.
   - Keep locators semantic (`getByRole`, `getByLabel`, `getByPlaceholder`, `getByTestId`).
4. **Write Spec File:**
   - Create or update `src/tests/<feature>.spec.ts` importing `test` and `expect` from `../fixtures/testFixtures` (or `@fixtures/testFixtures`).
   - Keep specs focused on user intent and assertions—no raw CSS/XPath selectors or `waitForTimeout`.
5. **Verify Execution:**
   - Run `npm run typecheck`.
   - Run `npx playwright test src/tests/<feature>.spec.ts`.
   - Confirm all new tests pass without skipped assertions.

## Validation

- Report exact `tsc --noEmit` and `npx playwright test` pass/fail output. If Playwright browsers or network access are unavailable in the current environment, explicitly report what could not be run.
