# Catalog

What is in the library, and what changed in it. The table is the library as of 2026-11-18. The release
notes under it are newest first. Changes to the site and install paths are in the
[changelog](https://patternshop.wwtdigital.io/changelog).

Anyone who adds or changes a skill adds a line here. Every time a plugin version changes, the entry
looks like `**plugin-name version**` followed by what changed. The build prints a note when a plugin's
current version has no entry.

## The library today

| Plugin | Version | Skills | Brings an MCP server | Owner |
| --- | --- | --- | --- | --- |
| `presentation` | 0.5.1 | `humanizer` 4.1.0 | no | Toby Gerber |
| `wwtdigital-deck-design` (Presentation add-on) | 4.13.2 | `wwtdigital-deck-design` 4.13.0, `wwtdigital-deck-design-doctor` 4.11.0 | Figma | Toby Gerber |
| `wwtdigital-publish-page` (Presentation add-on) | 0.1.1 | `publish-page` 0.1.0 | artifact-publisher | Scott Cullum |
| `research` | 0.5.1 | `pursuit-intel-brief` 1.2.0 | no | Scott Cullum |
| `wwtdigital-brand-scan` (Research add-on) | 0.1.1 | `brand-scan` 0.1.1 | brandscanner | Scott Cullum |
| `ops` | 0.9.0 | `wwtdigital-onboarding` 1.1.1, `wwtdigital-time-codes` 0.1.8 (draft), `wwtdigital-new-opportunity` 0.1.0 (draft) | no | Staci Powell, Scott Cullum |
| `wwtdigital-mytime` (Ops add-on) | 0.2.0 | `wwtdigital-mytime-my-time-off` 0.2.0 (beta), `wwtdigital-mytime-manager` 0.2.0 (draft) | no | Scott Cullum |
| `admin` | 0.4.4 | `wwtdigital-skill-author` 0.2.2, `marketplace-smoke-test` 0.2.1 | no | Scott Cullum |
| `tech` | 0.4.1 | `figma-design-to-code` 0.1.0, `wave-planning` 1.0.0, `wave-review` 1.0.0, `wwtdigital-gated-artifact-site` 0.1.0 (draft) | no | Zak Lampert, Andrew Brydon, Scott Cullum |

The five category bundles (`presentation`, `research`, `ops`, `admin`, `tech`) bring no MCP servers, so each
installs without connecting anything. Anything that does goes in an add-on you opt into. The one script in a
bundle is `wwtdigital-time-codes`' `build_page.py`, a standard-library Python helper Claude runs to build your page.

Skills that read from your own tools say which ones: `pursuit-intel-brief` needs Slack, Notion and
Microsoft 365 connected in Claude, `wwtdigital-onboarding` needs Notion, `wwtdigital-time-codes` needs Slack
(Notion adds the standing codes), and the nudge and digest tasks of `wwtdigital-mytime-manager` need Slack and Microsoft 365. `wwtdigital-mytime` has two skills, one per audience: `wwtdigital-mytime-my-time-off` for employees and `wwtdigital-mytime-manager` for managers. Its MyTime UI tasks require desktop computer use and a WWT SSO session; the manager skill's nudge and digest tasks need Slack and Microsoft 365.

## Release notes

### 2026-12-04

- **ops 0.9.0**: Adds `wwtdigital-new-opportunity` 0.1.0 (draft): the opportunity intake form as a conversation.
  Give it a deal or a change order in any form and it matches the client and the owner in Notion, checks the deal
  is not already entered, shows you the row and writes it at 10% once you say yes. It writes to the sandbox
  database "Opportunities (scaffold)" until the pipeline moves to Notion, so use it to try the intake, not to
  record real pipeline yet. Needs the Notion connector and access to the staffing sandbox. Run
  `/plugin update ops@wwtdigital`.

### 2026-11-18

- **wwtdigital-mytime 0.2.0**: new Ops add-on for MyTime with two skills by audience.
  `wwtdigital-mytime-my-time-off` (beta, every employee): PTO balances, requests and cancellations, request status,
  schedule and hours. `wwtdigital-mytime-manager` (draft, managers): approve team time off and timecards one at a
  time, Slack nudges about missed punches, idle time and absences, and a daily PTO digest. MyTime screens are driven
  with desktop computer use in your own signed-in browser; both skills stop if it is unavailable, and the Chrome
  extension is not used. Anything irreversible (approve, refuse, submit, cancel) waits for your confirmation of the
  exact request in chat, and the final status is checked afterward. Desktop workflows still need live validation.
  `wwtdigital-mytime-nudge` 0.3.0 and `wwtdigital-mytime-time-off-digest` 0.1.0 (both draft, from `ops`) are now
  tasks inside `wwtdigital-mytime-manager`, so those two skill names are gone. If you had either installed, run
  `/plugin marketplace update wwtdigital` and install `wwtdigital-mytime`, then re-run the nudge or digest setup:
  existing scheduled tasks keep their names (`wwtdigital-mytime-nudge`, `wwtdigital-mytime-time-off-digest`) but keep
  their old prompts until you do.
- **ops 0.8.0**: the two MyTime skills moved out to `wwtdigital-mytime`. Nothing to do unless you used the MyTime
  nudge or digest (see above).

### 2026-11-17

The site moved to patternshop.wwtdigital.io (the old address redirects). These releases only change
the links that point at it. Nothing to do: you get them with the next update.

- **admin 0.4.4**: `wwtdigital-skill-author` 0.2.2 and `marketplace-smoke-test` 0.2.1 link to the new address.
- **presentation 0.5.1**, **wwtdigital-deck-design 4.13.2**, **wwtdigital-publish-page 0.1.1**, **research 0.5.1**,
  **wwtdigital-brand-scan 0.1.1**, **ops 0.7.9**, **tech 0.4.1**: the plugin homepage link points at the new address.

### 2026-10-20

- **tech 0.4.0**: added `wwtdigital-gated-artifact-site` (draft): host a Claude HTML artifact as a
  password-gated site on the WWTD Vercel team at `<name>.wwtdigital.io`, built from the
  `wwtdigital/gated-artifact-site` template repo. Nothing to do unless you want it; `/plugin marketplace
  update wwtdigital` then reinstall `tech`.

### 2026-10-16

- **ops 0.7.8**: Adds `wwtdigital-time-codes` 0.1.8 (draft): a personal time-code directory built from your private
  Slack channel topics and the Digital Time Entry page, published as your own private "My Time Codes" page. It
  answers "what do I bill this to?", maps a timesheet week of Slack activity to codes, and drafts questions for a
  channel's lead, or untagged in #d-time-entry, posted only after you approve them. It never tags the ops team. It follows the Time Entry page, which now carries the interviews (1.23), corporate updates (1.7), AI, training and event rules, and treats every event, AI-themed or not, as an event. For internal (non-client) work it gives a code only when one rule clearly
  fits, and otherwise asks you a question or offers to ask. General new-hire questions about how MyTime works, deadlines, PTO or payroll still go to
  `wwtdigital-onboarding`. It runs a small Python helper when Python is there and does the same steps
  itself when it isn't, so nothing needs installing. In Claude Code, the channel sweep runs on a
  cheaper model (Haiku) and the main model checks its work. Run "set up my time codes" to start, after
  `/plugin update ops@wwtdigital`.

### 2026-10-14

- **ops 0.6.0**: Adds `wwtdigital-mytime-time-off-digest` 0.1.0 (draft): one Slack self-DM each weekday listing
  the new time-off requests from your team once each, however many MyTime emails they came in, with cancellations,
  late submissions that need manual approval, and who else is out the same days. It never approves anything:
  that stays in MyTime. Run "set up a daily digest of the PTO requests waiting on me" to start, after
  `/plugin update ops@wwtdigital`.
- **ops 0.5.0**: `wwtdigital-mytime-nudge` 0.3.0 also handles MyTime's nightly missed punch alerts and the
  past-timecard "ACTION REQUIRED! IDLE Time" notices. For idle time on a closed week it asks the employee
  which project the hours belong to and lists the historical correction for you, since that fix is yours.
  Each person still gets one DM per run. Setup can now poll every weekday, so a missed punch is nudged the
  next morning. If you already set up the schedule, run "set up MyTime nudges for my team" again after
  `/plugin update ops@wwtdigital` so the scheduled task picks up the new run prompt.
- **ops 0.4.1**: `wwtdigital-mytime-nudge` 0.2.0 offers to set up the hourly schedule after a one-off run, and
  when you ask what to do about the pay period review email. Running setup again updates your schedule instead
  of adding a second one. Run `/plugin update ops@wwtdigital` to get it.
- **ops 0.4.0**: Adds `wwtdigital-mytime-nudge` 0.1.0 (draft): turns the MyTime pay period review email
  into Slack nudges for flagged teammates. Run "set up MyTime nudges for my team" to start, after
  `/plugin update ops@wwtdigital`.

### 2026-10-03

- **tech 0.3.0**: added `wave-planning` 1.0.0 and `wave-review` 1.0.0 (Andrew Brydon). `wave-planning` turns a
  project or large feature into dependency-ordered Waves of Stories, each acceptance criterion tied to the test
  that proves it; `wave-review` is the end-of-wave check that grades a wave against those criteria and updates
  the plan. A repo can set its own plan paths and story IDs in `.claude/wave-conventions.md`. Run
  `/plugin update tech@wwtdigital` to get them.

### 2026-09-30

- **presentation 0.5.0**: `humanizer` only. `publish-page` and the artifact-publisher MCP server moved out.
  If you used `publish-page`, install `wwtdigital-publish-page` (below).
- **research 0.5.0**: `pursuit-intel-brief` only. `brand-scan` and the brandscanner MCP server moved out.
  If you used `brand-scan`, install `wwtdigital-brand-scan` (below).
- **wwtdigital-publish-page 0.1.0**: new add-on. Contains `publish-page` 0.1.0 and the artifact-publisher
  server. Install it with `/plugin install wwtdigital-publish-page@wwtdigital`.
- **wwtdigital-brand-scan 0.1.0**: new add-on. Contains `brand-scan` 0.1.1 and the brandscanner server.
  Install it with `/plugin install wwtdigital-brand-scan@wwtdigital`. `brand-scan` 0.1.1 only changes its
  wording from "the research plugin" to "this plugin".
- **wwtdigital-deck-design 4.13.1**: setup downloads uv from its GitHub release and checks a pinned
  checksum before using it, instead of running a downloaded installer script. The design system itself is
  unchanged.

Why the move: a plugin that needs an exception from corporate IT simply doesn't get installed, and an
MCP server is the kind of thing that can need one. With the servers inside `presentation` and `research`,
one server that couldn't be approved also blocked `humanizer` and `pursuit-intel-brief`. There is no
automatic migration when a skill changes plugins, so anyone who had `publish-page` or `brand-scan`
installed has to install the add-on.

### 2026-09-29

- **tech 0.2.0**: added `figma-design-to-code` 0.1.0 (Zak Lampert). Implements a Figma design as code by
  driving a real browser to read the design's tokens and measurements, then checks the result against the
  design at several widths.
- **research 0.4.2**: `pursuit-intel-brief` 1.2.0 now works at any stage (RFP, RFI or nothing from the
  client yet), checks that Slack, Notion and Microsoft 365 are connected before it starts and asks you to
  sign in if they aren't, and adds two sections to the brief: positioning angles, and the claims in our
  own material that wouldn't survive the client checking them.

### 2026-09-28

- **research 0.4.1**: `pursuit-intel-brief` 1.1.0 reads its internal reference data (comparable deals, rules,
  channel and folder locations) from a team-editable Notion page instead of carrying it in the skill.
- **research 0.4.0**: added `pursuit-intel-brief` 1.0.0, which builds a brief for a pursuit from its Slack
  channel, Notion space and SharePoint folder plus outside research, and publishes only what the team
  doesn't already know.
- **wwtdigital-deck-design 4.13.0**: merged Toby's update. A refreshed library of eighteen approved
  photographs, a shorter router `SKILL.md` with the detail in `references/`, and new scripts for checking
  dependencies and collecting client logos. Still no hooks and no Aptos fonts shipped.

### 2026-09-24

- **wwtdigital-deck-design 4.11.0**: added Toby Gerber's WWT deck design system as its own add-on (first
  named `wwtdigital-design`). A toolkit that builds and validates WWT-branded slides as HTML and
  PowerPoint, with a one-time setup that needs no Python beforehand and no hooks.
- **presentation 0.4.0**: added `publish-page`, and `humanizer` now loads when you ask for it. **presentation
  0.3.0** added `humanizer` (Toby Gerber).
- **ops 0.3.0**: `wwtdigital-onboarding` tells you when its Notion connector isn't set up. **ops 0.2.0**
  added `wwtdigital-onboarding` (Staci Powell).
- **ops 0.3.1**: `wwtdigital-onboarding` escalates to roles instead of named people, so a person moving on
  is one edit. **admin 0.4.1**: `wwtdigital-skill-author` was updated for trigger tests.
- **admin 0.4.0**: `wwt-skill-author` was renamed `wwtdigital-skill-author`, so the old skill page and
  download are gone, and `marketplace-smoke-test` no longer needs Python.
- **research 0.3.0**: added `brand-scan`, which runs or reads a brandscanner assessment of a company.
- Version-only releases, no change to any skill: **ops 0.3.3**, **admin 0.4.3**, **presentation 0.4.3**,
  **research 0.3.2** and **wwtdigital-deck-design 4.11.2**. Versions were raised when trigger tests were
  taken out of plugin downloads, which changed every plugin's content hash.

### 2026-09-23

- The library started as six plugins by discipline (`brand-and-voice`, `creative-tech`, `data-ai`,
  `delivery`, `engineering`, `marketplace-tooling`) and was replaced the same day by five plugins by
  category: `presentation`, `research`, `ops`, `admin`, `tech`. `marketplace-tooling` became `admin`.
- Added `marketplace-smoke-test` (draft), which checks that an install worked.
- **presentation 0.2.0, research 0.2.0**: shipped the artifact-publisher and brandscanner MCP servers inside
  them. They moved out on 2026-09-30.
