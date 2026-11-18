# WWTDigital MyTime

MyTime, WWT's timekeeping system, in one Ops add-on with two skills. Live MyTime work requires desktop computer use in the user's visible browser and a WWT SSO session. The Chrome extension is not used.

Install:

```
/plugin install wwtdigital-mytime@wwtdigital
```

## Skills

Two skills, one per audience.

| Skill | For | What it does |
| --- | --- | --- |
| `wwtdigital-mytime-my-time-off` | every employee | PTO balances, requests and cancellations, request status, schedule and hours. Beta. Requires desktop computer use and WWT SSO |
| `wwtdigital-mytime-manager` | people managers | Individual PTO and timecard approvals through desktop computer use. Email nudges and a PTO request digest through Slack and Microsoft 365. Draft |

MyTime actions require confirmation of the exact request or timecard and verification of its final status. If desktop computer use is unavailable, the skills stop rather than falling back to the extension. Timecard approval is distinct from payroll sign-off, and bulk Approve All is disabled. Desktop workflows have not yet been tested live. Email tasks retain their connector requirements and need authorization before sending.

## Owners

Listed in [`CODEOWNERS`](../../.github/CODEOWNERS). Owners review every change to this plugin.
