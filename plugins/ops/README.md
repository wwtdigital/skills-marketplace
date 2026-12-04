# Ops

Skills for running projects and teams: status reporting, staffing, risk tracking, SOW and estimate support.

Install:

```
/plugin install ops@wwtdigital
```

## Skills

Each subfolder of `skills/` is one skill. See the [contribution guide](../../CONTRIBUTING.md) to add one.

| Skill | What it does |
| --- | --- |
| `wwtdigital-onboarding` | Answers new-hire onboarding questions from the live Notion onboarding wiki, with sources (from Staci Powell). Needs the Notion connector |
| `wwtdigital-time-codes` | Builds your own "My Time Codes" page from your private Slack channel topics and the Digital Time Entry page; answers "what do I bill this to?", maps a week of Slack activity to codes, and, when a code is unknown, drafts a question for the channel's lead or #d-time-entry without tagging ops. Draft. Needs Slack; Notion adds the standing codes |
| `wwtdigital-new-opportunity` | Enters one new opportunity or change order into the Opportunities database in Notion, as the intake form would: matches the client and owner, checks for the same deal, shows the row and writes it at 10% on your yes. Draft: writes to the sandbox database until the pipeline moves to Notion. Needs the Notion connector |

MyTime skills (PTO, approvals, nudges, digests) live in the separate [`wwtdigital-mytime`](../wwtdigital-mytime/README.md) plugin.

## Owners

Listed in [`CODEOWNERS`](../../.github/CODEOWNERS). Owners review every change to this plugin.
