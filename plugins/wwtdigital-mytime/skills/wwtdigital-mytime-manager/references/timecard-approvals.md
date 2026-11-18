# MyTime timecard approvals

The original workflow was based on the home tile only. Detail screens and desktop computer use
have not been validated live. Treat navigation labels below as starting points, confirm every
control on screen and stop when its effect or scope is unclear. Do not rewrite installed skills
or save personnel screenshots during a payroll task.

Follow the manager skill's desktop-computer-use requirement. Never use the Chrome extension,
DOM extraction or browser automation as a fallback.

## Establish scope

1. Open or reuse `https://wwt-sso.prd.mykronos.com/wfd/home` in the visible browser.
   Verify the signed-in manager; the user handles any SSO or MFA themselves.
2. Find **Manage timecards** from a fresh screenshot. Read the selected timeframe and resolve
   the exact start and end dates. Do not assume the default is the intended pay period.
3. Distinguish **Approve** from **Sign Off**. They may be different payroll operations.
   If the user says "sign off", explain which action the UI offers and confirm whether they
   mean manager approval or a separate payroll sign-off. This workflow supports manager approval
   only; do not operate a separate Sign Off control.

## Inspect the timecards

1. Open the visible link to the timecard list, such as **All Timecards**, and inspect its filters,
   team scope, selected period, scrolling and pagination.
2. For each relevant employee, read the displayed hours, exception labels and approval state.
   Open details when needed. Keep employee approval, manager approval and payroll sign-off
   separate in the summary.
3. List who has no visible exceptions, who has exceptions (using their actual labels), who is
   already manager-approved and who could not be inspected. A clean count alone does not
   establish whose timecards are included or why someone is excluded.
4. Report possible next steps for exceptions without inventing corrections or eligibility.
   Do not edit punches, hours, paycodes or historical entries in this workflow.
5. Show the exact employees and period proposed for approval and get confirmation in chat.
   If the list is incomplete, say so; only explicitly identified and inspected timecards can proceed.

## Approve and verify

1. Approve individually. Do not use **Approve All**: its scope has not been validated, and a tile
   count does not establish that it contains only the manager's confirmed set.
2. Before each action, take a fresh screenshot and reopen that employee's timecard. Verify the
   employee, exact pay-period dates, current manager-approval state, hours and exceptions against
   the confirmed summary. Stop for renewed confirmation if anything material changed.
3. Select the visible **Approve** action only when its meaning and target are clear. Inspect any
   dialog for the same employee and period before confirming. If there is only a bulk action or
   a Sign Off control, stop and report the limitation.
4. After the action, wait for the UI to settle, screenshot and reopen or refresh that same
   timecard. Verify its manager-approval status for the intended period.
5. A banner or changed tile count alone is insufficient. On an error or uncertain outcome,
   stop further writes and report the attempted action. Check status before any retry.

## Report

Give the exact period, verified approvals, already-approved timecards, remaining exceptions and
any unverified result. Offer draft messages for blocked employees if useful. Sending those
messages requires the manager's explicit authorization through the nudge workflow.
