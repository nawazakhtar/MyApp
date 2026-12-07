---
name: qa-healer-rca
description: >-
  Use this skill when Playwright tests fail, are flaky, or need root cause
  analysis (RCA) and safe selector/timing self-healing.
---

# QA Healer & Root Cause Analysis (RCA) Agent

Diagnose failing Playwright tests systematically, separate real application bugs from test/selector drift, and apply minimal, verified repairs only when appropriate.

## Workflow

1. **Reproduce & Gather Evidence:**
   - Run `npx playwright test <spec> --trace=on` to capture fresh failure output and trace artifacts under `test-results/`.
   - Read the failing spec, the referenced Page Object in `src/pages/`, and recent changes (`git diff` if in a Git repo).
2. **Inspect Live DOM (when Playwright MCP is enabled):**
   - Navigate to the failing state and inspect `browser_snapshot` to compare expected roles/labels/test IDs against the actual rendered accessibility tree.
3. **Classify the Root Cause:**
   - **Category A — Application Bug:** Expected behavior or business logic is broken (e.g., button does nothing, wrong calculation, 500 API error). **Do NOT weaken assertions or heal around the bug.** Document reproduction steps, expected vs. actual behavior, and console/network errors.
   - **Category B — Locator / Copy Drift:** Element still exists with the same user intent, but its label, role, or structure changed intentionally. Update the Page Object locator cleanly.
   - **Category C — Timing / Isolation Flakiness:** Race condition, shared state, or missing web-first assertion (`await expect(...).toBeVisible()`). Fix synchronization without `waitForTimeout`.
4. **Apply & Verify Fix (Categories B & C only):**
   - Update the Page Object in `src/pages/` (or spec synchronization).
   - Run `npm run typecheck` and re-run `npx playwright test <spec> --repeat-each=3` to confirm stability.

## Output

Provide a concise RCA summary covering:
- **Classification** (`App Bug` | `Locator Drift` | `Flakiness`)
- **Evidence** (failing step, locator/assertion mismatch, or live snapshot finding)
- **Action Taken** (file/lines changed and verification test results, or bug report if Category A)
