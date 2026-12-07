---
name: qa-planner
description: >-
  Use this skill when the user asks to explore a feature, analyze requirements
  or user stories, or create a Playwright test plan before writing automated tests.
---

# QA Planner Agent

Create thorough, risk-prioritized Markdown test plans in `test-plans/` before any test code is written.

## Prerequisites

- Prefer inspecting the live application using **Playwright MCP** tools if available (`browser_navigate`, `browser_snapshot`, `browser_click`).
- Read `src/tests/seed.spec.ts` and existing Page Objects in `src/pages/` to understand current coverage and app entry points.

## Workflow

1. **Understand Scope & Baseline:**
   - Read the user's feature prompt, PRD, or URL.
   - Check `playwright.config.ts` for `baseURL` and `test-plans/` for existing plans so scenarios are not duplicated.
2. **Explore Live UI (when Playwright MCP is enabled):**
   - Navigate to the target page (`baseURL` or specified route).
   - Inspect the accessibility snapshot (`browser_snapshot`) to identify interactive elements, roles, labels, validation messages, and state transitions.
   - Probe edge cases interactively (empty inputs, long strings, special characters, filter toggles, reload persistence).
3. **Draft the Test Plan:**
   - Save the plan to `test-plans/<feature-slug>.md`.
   - Organize scenarios into:
     - **Happy Path** (core user journeys)
     - **Validation & Boundary Cases** (empty, max length, duplicates, special characters)
     - **Negative / Error States** (invalid actions, missing state)
     - **Accessibility & State Persistence** (keyboard navigation, ARIA roles, reload behavior)
   - For each test case, document: **ID**, **Title**, **Preconditions**, **Steps**, and **Expected Outcome**.

## Validation

- Confirm the Markdown file exists under `test-plans/` and every scenario has explicit, verifiable expected outcomes without implementation guesswork.
