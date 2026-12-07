# SigFig Onboarding Test Plan

## Overview

- **Target Application:** SigFig Asset Management Marketing & Onboarding Flow
- **Entry URL (`baseURL`):** `https://www.sigfig.com/site/#/home/am`
- **Primary Flow:** Home (`#/home/am`) -> Madlibs Questionnaire (`#/questionnaire`) -> Recommended Investment Plan (`step=goalsInlinePlan`) -> Inline Account Sign-Up (`step=inlineSignup`)
- **Existing Automation Baseline:**
  - [HomePage.ts](file:///Users/nawazakhtar/LearnAutomation/MyTestApp/src/pages/HomePage.ts)
  - [MadlibsPage.ts](file:///Users/nawazakhtar/LearnAutomation/MyTestApp/src/pages/MadlibsPage.ts)
  - [onboard.spec.ts](file:///Users/nawazakhtar/LearnAutomation/MyTestApp/src/tests/onboard.spec.ts)
  - [seed.spec.ts](file:///Users/nawazakhtar/LearnAutomation/MyTestApp/src/tests/seed.spec.ts)

---

## Observed Application Structure & Controls

### 1. Landing Page (`#/home/am`)
- **Primary Entry Actions:**
  - Header CTA button: `Invest with SigFig`
  - Footer CTA button: `Let's Get Started`
  - Secondary CTA button: `Get Guidance`
- **Initial Inline "Tell Us About Yourself" Form (fresh session):**
  - Textbox: `Your Age`
  - Dropdown button: `Investment Horizon` (`Short` / `Intermediate` / `Long`)
  - Disabled hidden button: `Get Started` (until full questionnaire state is activated)

### 2. Full Madlibs Questionnaire (`Tell Us About Yourself`)
- **Inputs & Custom `select-list` Dropdowns:**
  - `Your Age` (textbox; valid range `18`–`120`)
  - `Investment Horizon` (button + `listbox` options):
    - `Short` (`Less than 5 years`)
    - `Intermediate` (`5-10 years`)
    - `Long` (`More than 10 years`)
  - `Income` (currency-formatted `$` textbox)
  - `Savings Percent Estimate` (button + `listbox` options):
    - `0-10%`
    - `10-20%`
    - `20-30%`
    - `More than 30%`
  - `Net Liquid Assets` (currency-formatted `$` textbox)
  - Risk Tolerance (button exposing current value e.g. `Low`, plus `listbox` options):
    - `Very Low` (`Any loss would be intolerable.`)
    - `Low` (`You would tolerate losing up to 10% of your value in a downturn.`)
    - `Moderate` (`You would tolerate losing up to 25% of your value in a downturn.`)
    - `High` (`You would tolerate losing up to 50% of your value in a downturn.`)
    - `Very High` (`You would tolerate losing more than 50% of your value in a downturn.`)
    - Interactive sub-flow button inside listbox menu: `Not Sure? Take a short questionnaire to determine your tolerance for risk.`
- **Submit Action:** `Build My Investment Plan` button

### 3. Investment Plan (`#/questionnaire?questionnaireStatus=done&investmentStrategy=mpt&step=goalsInlinePlan`)
- Questionnaire inputs become `[disabled]`, and a `Change` button appears to re-edit answers.
- Displays `Your Investment Plan` heading, recommended portfolio title (e.g., `We recommend a Balanced Portfolio for you.`), and stock/bond allocation summary (`70/30 stocks/bonds`).
- `Edit Risk Tolerance` link reveals an interactive `slider` and `Reset` link.
- `View Tax-Sheltered Allocation` link toggles between `Standard Allocation` (7 asset-class slices) and `Tax-Sheltered Allocation` (8 slices, adding `Real Estate`) and updates the link to `View Standard Allocation`.
- `Ready? Start Investing` button advances to `step=inlineSignup`.

### 4. Inline Account Sign-Up (`#/questionnaire?questionnaireStatus=done&investmentStrategy=mpt&step=inlineSignup`)
- Displays compact `Your Portfolio` card (e.g., `Balanced`, `Stock/Bond Split: 70% Stocks • 30% Bonds`).
- `Open Your Account` form fields:
  - `Username` (textbox)
  - `Password` (textbox; live strength meter e.g. `Weak` + 5-rule checklist)
  - `Email` (textbox)
  - `Sign Up` (button)
  - `Terms of Service` (`/site/#/tos`) and `Policies` links

---

## Test Scenarios

### Happy Path

#### OB-HP-01: Complete onboarding questionnaire from Home CTA to Investment Plan
- **ID:** `OB-HP-01`
- **Title:** User completes full Madlibs questionnaire via `Invest with SigFig` and receives a portfolio plan
- **Preconditions:** Fresh browser context (no saved onboarding cookies/storage) at `https://www.sigfig.com/site/#/home/am`.
- **Steps:**
  1. Verify hero heading `Let us help you put your money to work and your mind at ease` is visible.
  2. Click `Invest with SigFig`.
  3. Fill `Your Age` with `30`.
  4. Select `Intermediate` from `Investment Horizon`.
  5. Click and fill `Income` with `75000`.
  6. Select `10-20%` from `Savings Percent Estimate`.
  7. Click and fill `Net Liquid Assets` with `100000`.
  8. Select `Moderate` from the Risk Tolerance dropdown.
  9. Click `Build My Investment Plan`.
- **Expected Outcome:**
  - URL updates to `#/questionnaire?questionnaireStatus=done&investmentStrategy=mpt&step=goalsInlinePlan`.
  - All 6 questionnaire inputs become disabled and a `Change` button is visible.
  - `Your Investment Plan` section is visible with a portfolio recommendation heading (`We recommend a ... Portfolio for you.`), allocation breakdown, and `Ready? Start Investing` button.

#### OB-HP-02: Toggle Standard vs. Tax-Sheltered allocation on Investment Plan
- **ID:** `OB-HP-02`
- **Title:** User switches between Standard and Tax-Sheltered allocation views
- **Preconditions:** User has completed the questionnaire and is on `step=goalsInlinePlan`.
- **Steps:**
  1. Verify `Standard Allocation` heading and 7-slice donut chart summary are visible.
  2. Click `View Tax-Sheltered Allocation`.
  3. Verify updated heading and slices, then click `View Standard Allocation`.
- **Expected Outcome:**
  - Clicking `View Tax-Sheltered Allocation` updates the heading to `Tax-Sheltered Allocation`, shows 8 slices (including `Real Estate`), displays the 401k/IRA explanation paragraph, and changes the link text to `View Standard Allocation`.
  - Clicking `View Standard Allocation` restores the `Standard Allocation` heading and 7-slice chart.

#### OB-HP-03: Adjust and reset Risk Tolerance slider on Investment Plan
- **ID:** `OB-HP-03`
- **Title:** User adjusts risk tolerance via the inline slider and resets it
- **Preconditions:** User is on `step=goalsInlinePlan`.
- **Steps:**
  1. Click `Edit Risk Tolerance`.
  2. Confirm the risk tolerance `slider` and `Reset` link become visible.
  3. Adjust the `slider` value to a higher or lower risk level.
  4. Click `Reset`.
- **Expected Outcome:**
  - Moving the slider dynamically updates the recommended portfolio title and stock/bond allocation split.
  - Clicking `Reset` restores the original questionnaire-derived risk profile and allocation.

#### OB-HP-04: Proceed from Investment Plan to Inline Sign-Up
- **ID:** `OB-HP-04`
- **Title:** User advances from `goalsInlinePlan` to `Open Your Account` (`inlineSignup`)
- **Preconditions:** User is on `step=goalsInlinePlan`.
- **Steps:**
  1. Click `Ready? Start Investing`.
- **Expected Outcome:**
  - URL updates to include `step=inlineSignup`.
  - Compact `Your Portfolio` card (portfolio name and `Stock/Bond Split`) is visible.
  - `Open Your Account` form displays `Username`, `Password`, `Email` inputs, `Sign Up` button, and `Terms of Service` / `Policies` links.

#### OB-HP-05: Modify previously submitted questionnaire answers via `Change` button
- **ID:** `OB-HP-05`
- **Title:** User unlocks and updates questionnaire answers from Investment Plan
- **Preconditions:** User is on `step=goalsInlinePlan` with questionnaire fields disabled.
- **Steps:**
  1. Click `Change`.
  2. Verify URL transitions to `step=questionnaire` and fields are enabled.
  3. Change `Investment Horizon` to `Long` and Risk Tolerance to `High`.
  4. Click `Build My Investment Plan`.
- **Expected Outcome:**
  - Clicking `Change` re-enables all 6 questionnaire controls and shows `Build My Investment Plan`.
  - Re-submitting transitions back to `step=goalsInlinePlan` and updates the recommended portfolio/allocation to reflect the new selections.

#### OB-HP-06: Alternate entry via bottom `Let's Get Started` CTA
- **ID:** `OB-HP-06`
- **Title:** User initiates onboarding from bottom `Let's Get Started` button
- **Preconditions:** Fresh session at `https://www.sigfig.com/site/#/home/am`.
- **Steps:**
  1. Scroll to `Build your personalized portfolio` section.
  2. Click `Let's Get Started`.
- **Expected Outcome:**
  - User is brought to the active onboarding questionnaire with all required fields editable.

---

### Validation & Boundary Cases

#### OB-VB-01: Age lower and upper valid boundaries (`18` and `120`)
- **ID:** `OB-VB-01`
- **Title:** Valid boundary ages `18` and `120` are accepted
- **Preconditions:** User is on the editable questionnaire with valid values in the remaining fields.
- **Steps:**
  1. Enter `18` in `Your Age` and click `Build My Investment Plan`.
  2. Click `Change`, enter `120` in `Your Age`, and click `Build My Investment Plan`.
- **Expected Outcome:**
  - Both `18` and `120` submit without age validation errors and transition to `step=goalsInlinePlan`.

#### OB-VB-02: Age out-of-range boundaries (`17` and `121`)
- **ID:** `OB-VB-02`
- **Title:** Ages below `18` or above `120` display age range error
- **Preconditions:** User is on the editable questionnaire.
- **Steps:**
  1. Enter `17` in `Your Age` and click `Build My Investment Plan`.
  2. Replace `Your Age` with `121` and click `Build My Investment Plan`.
- **Expected Outcome:**
  - `Your Age` is marked invalid (`aria-invalid`).
  - Inline alert displays `Error: Please enter a valid age between 18 and 120.`.
  - Form does not navigate to `step=goalsInlinePlan`.

#### OB-VB-03: Zero vs. positive Net Liquid Assets (`0` accepted)
- **ID:** `OB-VB-03`
- **Title:** Net Liquid Assets accepts `0` while Income requires a positive valid number
- **Preconditions:** User is on the editable questionnaire with `Your Age` = `25`.
- **Steps:**
  1. Set `Income` to `50000` and `Net Liquid Assets` to `0`, then click `Build My Investment Plan`.
- **Expected Outcome:**
  - Submission succeeds and transitions to `step=goalsInlinePlan` without a liquid-assets error.

#### OB-VB-04: Currency input formatting & non-numeric rejection
- **ID:** `OB-VB-04`
- **Title:** `Income` and `Net Liquid Assets` reject non-numeric text and format thousands with commas
- **Preconditions:** User is on the editable questionnaire.
- **Steps:**
  1. Attempt to type/fill `abc` into `Net Liquid Assets`.
  2. Clear `Income` and carefully type `125000` (verifying formatted display).
- **Expected Outcome:**
  - Alphabetic input (`abc`) is not accepted as a valid value; numeric values display with comma grouping (e.g., `125,000`).
  - *(Automation note: clearing or overwriting masked currency fields with `fill()` can retain a trailing `0` if not selected/cleared first—tests should verify the displayed formatted value matches the intended number.)*

#### OB-VB-05: Password strength meter and complexity checklist on Sign-Up
- **ID:** `OB-VB-05`
- **Title:** Password field enforces 8-character minimum and updates live complexity rules
- **Preconditions:** User is on `step=inlineSignup`.
- **Steps:**
  1. Type `123` into `Password` and click `Sign Up`.
  2. Update `Password` incrementally to satisfy length (`>= 8`), uppercase, lowercase, number, and special character.
- **Expected Outcome:**
  - With `123`, strength indicator shows `Weak`, all 5 complexity hints remain visible (`Minimum 8 characters`, `Include at least one uppercase letter`, `Include at least one lowercase letter`, `Include at least one number`, `Include at least one symbol or special character`), and error `Error: 8 character minimum` appears on submit.
  - Adding uppercase, lowercase, number, symbol, and 8+ characters satisfies each checklist item and clears the minimum-length error.

#### OB-VB-06: Username minimum length and Email format validation on Sign-Up
- **ID:** `OB-VB-06`
- **Title:** Short username and malformed email show specific validation errors
- **Preconditions:** User is on `step=inlineSignup`.
- **Steps:**
  1. Enter `ab` in `Username`, `invalid-email` in `Email`, and click `Sign Up`.
- **Expected Outcome:**
  - `Username` is marked invalid with `Error: Username is too short`.
  - `Email` is marked invalid with `Error: Invalid email address`.
  - No account creation request succeeds.

---

### Negative / Error States

#### OB-NE-01: Submit questionnaire with empty/zero Income and empty Age
- **ID:** `OB-NE-01`
- **Title:** Submitting questionnaire with missing required numeric fields blocks progression
- **Preconditions:** User is on the editable questionnaire.
- **Steps:**
  1. Clear `Your Age` and `Income` (resulting in empty / `0`).
  2. Click `Build My Investment Plan`.
- **Expected Outcome:**
  - `Your Age` and `Income` are marked invalid.
  - Validation errors `Error: Please enter a valid age between 18 and 120.` and `Error: Please enter a valid income.` appear.
  - User remains on the questionnaire step.

#### OB-NE-02: Submit Sign-Up form with all fields empty
- **ID:** `OB-NE-02`
- **Title:** Submitting empty `Open Your Account` form displays required-field errors and focuses Username
- **Preconditions:** User is on `step=inlineSignup` with `Username`, `Password`, and `Email` blank.
- **Steps:**
  1. Click `Sign Up`.
- **Expected Outcome:**
  - `Error: Please choose a username` appears under `Username`.
  - `Error: Please enter your email` appears under `Email`.
  - Focus moves to the `Username` textbox.
  - Submission is blocked.

#### OB-NE-03: Direct navigation to `step=inlineSignup` without questionnaire data
- **ID:** `OB-NE-03`
- **Title:** Deep-linking directly to `step=inlineSignup` in a clean session handles missing questionnaire state gracefully
- **Preconditions:** Fresh browser context with no cookies/localStorage.
- **Steps:**
  1. Navigate directly to `https://www.sigfig.com/site/#/questionnaire?investmentStrategy=mpt&step=inlineSignup`.
- **Expected Outcome:**
  - Application either redirects to the questionnaire (`step=questionnaire`) to collect required inputs or renders a valid fallback state without an unhandled crash or broken form.

---

### Accessibility & State Persistence

#### OB-AP-01: Keyboard-only navigation and selection on custom `select-list` dropdowns
- **ID:** `OB-AP-01`
- **Title:** Custom AngularJS `select-list` dropdowns can be opened, navigated, and closed via keyboard
- **Preconditions:** User is on the editable questionnaire.
- **Steps:**
  1. Focus the `Investment Horizon` button (`Tab`) and press `Enter` or `Space`.
  2. Navigate options (`ArrowDown` / `ArrowUp`) or press `Escape` to close.
  3. Repeat for `Savings Percent Estimate` and Risk Tolerance dropdowns.
- **Expected Outcome:**
  - Focusing and activating opens the `listbox` with `role="option"` items.
  - Pressing `Escape` closes the open dropdown (via `close-on-document-esc-click`).
  - Selected option updates the button's accessible selection label (`Current Selection is ...`).

#### OB-AP-02: ARIA roles, alerts, and known Risk Tolerance accessible-name gap
- **ID:** `OB-AP-02`
- **Title:** Verify accessible labels and error alerts across questionnaire fields
- **Preconditions:** User is on the editable questionnaire.
- **Steps:**
  1. Inspect accessible roles and names of `Your Age`, `Investment Horizon`, `Income`, `Savings Percent Estimate`, `Net Liquid Assets`, and the Risk Tolerance button.
  2. Trigger an age validation error (`10`) and verify the alert role.
- **Expected Outcome:**
  - `Your Age`, `Income`, `Net Liquid Assets` expose `textbox` roles with labels.
  - `Investment Horizon` and `Savings Percent Estimate` expose descriptive `sr-only` prefixes (`Investment Horizon`, `Savings Percent Estimate`).
  - Age error exposes `role="alert"` (`Please enter a valid age between 18 and 120.`).
  - **Known Accessibility Gap to Track:** The Risk Tolerance `button` exposes only its selected value (e.g. `Low`) without an `sr-only` field prefix like `Risk Tolerance`, unlike the other two dropdowns.

#### OB-AP-03: Session persistence across page reload and revisit
- **ID:** `OB-AP-03`
- **Title:** Completed questionnaire and portfolio state persist across reload and revisiting `#/home/am`
- **Preconditions:** User has completed the questionnaire and reached `step=goalsInlinePlan` or `step=inlineSignup`.
- **Steps:**
  1. Reload the current page.
  2. Navigate back to `https://www.sigfig.com/site/#/home/am` and then to `#/questionnaire`.
- **Expected Outcome:**
  - Previously entered values (`Your Age`, `Investment Horizon`, `Income`, `Savings Percent Estimate`, `Net Liquid Assets`, Risk Tolerance) remain populated.
  - On `step=goalsInlinePlan` / `step=inlineSignup`, the recommended portfolio persists and questionnaire inputs remain locked until `Change` is clicked.

---

## Execution & Maintenance Notes

- **Test Isolation:** Because SigFig persists questionnaire state in browser storage/cookies, each Playwright test should start from a fresh browser context (Playwright's default per-test context) or clear storage if reusing sessions.
- **Dropdown Locator Standard:** Per [AGENTS.md](file:///Users/nawazakhtar/LearnAutomation/MyTestApp/AGENTS.md), automated tests should use `BasePage.selectDropdownByText(dropdown, optionText, scope?)` for all `select-list` dropdowns, and update `MadlibsPage.investmentHorizonDropdown` to match `/Investment Horizon/i` so it still resolves after selection changes.
- **Avoid Creating Real Accounts in CI:** For `OB-HP-04` and Sign-Up validation tests (`OB-VB-05`, `OB-VB-06`, `OB-NE-02`), stop at form validation / network-stubbed verification rather than submitting real user registrations against production.
