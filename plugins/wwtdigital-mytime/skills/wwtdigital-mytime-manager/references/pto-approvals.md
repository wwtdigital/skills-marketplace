# MyTime PTO approvals

Read the live queue, summarize the requests, then act only on the exact set the manager confirms.
Follow the manager skill's desktop-computer-use requirement for every MyTime interaction.
Never use the Chrome extension, DOM extraction or browser automation as a fallback.

## Open the queue

Control Center: `https://wwt-sso.prd.mykronos.com/controlCenter#/controlCenter`.
Find **Employee Requests** using a fresh desktop screenshot. Check the signed-in manager and
scope. The user completes SSO or MFA themselves if needed.

## Read and summarize

1. Inspect active filters, sorting, date range and the request count. Read every relevant page
   and scroll through the list. Track requests already read so scrolling does not duplicate them.
   If the queue cannot be read completely, state the inspected scope and do not offer "approve all".
2. Open each row individually. Wait for its details to load, then take a new screenshot. Match
   the detail pane to the selected employee and request before reading it.
3. Capture the visible request ID when available, employee, created date, current status, paycode,
   requested dates including year, displayed duration/hours and accrual balance with its date.
   If no ID is shown, use the full combination of employee, dates, paycode, hours and created date;
   stop on indistinguishable duplicates.
4. Summarize one line per request, grouped by employee. Flag past dates, overlaps, unclear hours,
   insufficient displayed balance and hours outside the employee's verified schedule.
   Do not assume an eight-hour day, a standard shift, eligibility for unpaid leave or that a
   displayed balance is projected to the requested date. Label missing information as unknown.
5. Ask which exact requests to approve, refuse or hold. "All" refers only to the enumerated set,
   never requests that appear later. For refusal, confirm any comment the manager wants included.

## Act one request at a time

MyTime multi-select has previously processed only one selected request. Use one request per action.

1. Take a fresh screenshot, locate the target and reopen its details. Recheck its identity, dates,
   paycode, hours and status against the confirmed set. If any material detail changed, stop and
   ask the manager. Skip requests already in the requested final state and report that.
2. Select only that request and locate **Approve** or **Refuse** in the current screenshot.
   Do not use saved coordinates, row positions or a fixed delay as evidence that the UI is ready.
3. If the manager authorized a comment, enter it on that request and verify the text. Inspect any
   final confirmation dialog to ensure it names the intended request before confirming.
4. Perform the authorized action once. Take a fresh screenshot after it completes. Check any
   success or error message and reopen the request through the available status/history view
   to verify the exact request reached the expected status.
5. A disappearing row or lower count alone is not proof. If the final status cannot be confirmed,
   report "action attempted, result unverified" and stop further writes. Inspect before retrying;
   never click again solely because the success banner was missed.
6. Locate the next authorized request afresh. Rows, toolbar positions and selection can change
   after every action. Do not batch approvals or refusals.

## Report

List verified approvals, refusals, already-completed requests, items left pending and any uncertain
result separately. Confirm the queue is empty only after checking the full relevant scope again.
Do not copy personnel screenshots or request details into repository files.
