# Changelog

What changed in the marketplace itself: the site, how people install, and the checks behind it.
Changes to the skills and plugins are in the [catalog](https://patternshop.wwtdigital.io/catalog).

Newest first. Dates are the maintainer's local date.

## 2026-11-30

**Site**

- Updated the homepage, footer and page metadata to WWT Digital Castworks OS, and updated the
  current documentation to reference the renamed design repository. Install commands, marketplace
  IDs, domains, colours and marks are unchanged.

## 2026-11-17

**Site**

- The site moved to https://patternshop.wwtdigital.io. The old address,
  skills-marketplace.wwtdigital.io, redirects there with the same path, so old links, the
  `marketplace.json` URL and download links keep working. If you added the marketplace by URL you don't
  need to do anything. New installs should use `/plugin marketplace add
  https://patternshop.wwtdigital.io/marketplace.json`.
- The site is now Pattern Shop, the skills member of WWT Digital ARCworks: the sea turtle mark and
  favicon, cobalt on Bone and Ink, and the ARCworks type (Bricolage Grotesque, Inter, JetBrains Mono).
  Status tags show their state by marker shape as well as by word: a solid dot for stable, a ring for
  beta, a dashed ring for draft. Nothing about installing changed: the marketplace is still
  `wwtdigital`, and every install command and download link is the same.

## 2026-10-28

**Site**

- Skill pages open with a summary instead of the whole SKILL.md: one line on what the skill does, the
  phrases to say to make Claude load it ("Say this"), what it needs connected, what it is not for, and
  the install and download actions, all taken from the skill's own description. The full text sits
  below under Details, behind "Read the full skill" when it is long, with a contents list of its
  headings that opens it and jumps to the section. Every heading has a stable link (`#heading`), so you
  can send someone straight to one step. The description Claude reads is still there, folded under
  Details.

## 2026-09-30

**Site**

- Selecting a plugin card and copying it as text now keeps the connector names ("Needs Notion",
  "Figma included"). The logos are still images; the words sit beside them as hidden text, which
  screen readers read too.
- The install tabs now drive the rest of the page. On the Cowork / Desktop tab, each plugin card and
  skill page shows where to click in Customize (Plugins, Discover, the plugin, Add) instead of a
  `/plugin install` command, which is a Claude Code command. The tab you pick is remembered in your
  browser.

**Install**

- The five category bundles no longer include MCP servers, so installing any of them connects nothing.
  Publishing a page and scanning a brand moved into their own opt-in plugins. The details and what to
  do if you used them are in the [catalog](https://patternshop.wwtdigital.io/catalog).
- The contribution guide now says the same: a skill that needs an MCP server goes in an add-on plugin
  that brings the server.

## 2026-09-28

**Site**

- Connector logos are each service's own colour favicon, saved in the repo and served from the site, so
  nothing is fetched while someone browses. A skill that uses a connector with no saved logo gets a
  plug icon, and the build log says which one is missing.

**Downloads**

- A skill that needs files from the rest of its plugin (the two deck design skills) is no longer offered
  as a standalone `.skill`. Its card says Bundle and downloads the whole plugin.

## 2026-09-25

**Site**

- Light and dark mode toggle in the header. It follows your system setting until you pick one.
- Skill cards and skill pages show the connectors a skill needs as icons.

## 2026-09-24

**Install**

- The marketplace was renamed from `wwt-digital` to `wwtdigital`. If you added it before this date, run
  `/plugin marketplace remove wwt-digital`, add it again, and reinstall the plugins you use.

**Checks**

- Every skill now has trigger tests (`claude plugin eval`), and the build fails if a skill has none. The
  tests stay out of downloads.
- A skill that needs a connector must say what to do when it isn't connected. The site labels each
  connector "Needs X" or "X included".

**Site**

- Added Vercel Web Analytics.

## 2026-09-23

Launch.

- The site went live at skills-marketplace.wwtdigital.io, built with Next.js on Vercel: a home page with
  install tabs, a page for every skill, and a contribute page rendered from `CONTRIBUTING.md`.
- Four ways in: Claude Code from GitHub, Claude Code from the site's marketplace file with no GitHub
  account (each plugin is a zip with a checksum), Cowork / Desktop through Customize, and one-skill
  `.skill` downloads.
- Every deploy runs strict checks on every plugin and skill and enforces version bumps against the live
  catalog. A failed check keeps the last good site up.
- The repo was made public so installing needs no account. Maintainers treat that as a for-now decision.
