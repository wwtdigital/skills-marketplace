---
name: wwtdigital-new-opportunity
description: "Enter one new WWTDigital opportunity or change order into the Opportunities database in Notion, as the intake form would: it matches the client and the owner, checks the deal is not already there, shows the row, and writes it at 10% once you say yes. Use when someone wants to add, log or enter a new opportunity, deal, pursuit or change order in the pipeline (\"add this opportunity to the pipeline\", \"log a new deal for <client>\", \"enter a change order on <project>\"), or pastes a Salesforce opportunity or an email and asks for it to go in the pipeline. Not for updating an existing opportunity (confidence, dates, owner), reporting on the pipeline, creating a client record, staffing a deal, or researching a pursuit."
metadata:
  owner: scott.cullum@wwt.com
  category: ops
  status: draft
  connectors: [notion]
  version: 0.1.0
---

# New opportunity intake

This is the opportunity intake form as a conversation. It writes one row to Opportunities, at 10%, with the same answers the form collects. The row is written as the person signed in to Notion, so Notion's history shows who entered it.

**Draft: the row goes in the sandbox.** Until the pipeline moves to Notion, this skill writes to "Opportunities (scaffold)" under the page "Staffing Scaffold (sandbox)", not to the live pipeline. Say so before writing (step 7) and again in the report. When the pipeline moves, the data sources below change and this skill gets a new version.

## Before anything else: check the Notion connector

If no Notion tools are available (nothing that fetches a page, queries a data source and creates a page), the connector isn't connected. Tell the person how to connect it and stop:

- In the Claude app: open Connectors in settings, find **Notion**, choose **Connect**, sign in with their WWT account, then ask again.
- In Claude Code: run `/mcp` and check that Notion is listed and signed in.

If the connector is there but fetching a data source below is refused, the person has no access to the sandbox. Say so, tell them to ask the skill's owner for access, and stop.

## Where it reads and writes

| Database | Data source | Used for |
|---|---|---|
| Opportunities (scaffold) | `collection://5aee6a06-d789-4281-837e-1fd9b7626c8c` | The row is written here. Also read, to find a parent and to look for the same deal. |
| Clients | `collection://57b5f0d7-30a7-4bdc-819b-7d6ad8038978` | Read only, to match the client. The title field is `Client`. |
| Roster | `collection://40450f00-1839-490f-9f6c-9da3bac17332` | Read only, to match the owner. Select only `Employee Name` and `Notion Profile`. |

Fetch each data source once before querying it; the connector needs the schema first, and the Opportunities schema gives the current `Solution Offering` options.

## The intake row

| Answer | Field | Rule |
|---|---|---|
| Opportunity name | `Opportunity` | Required. As close to the Salesforce opportunity name as the person can give. |
| Change order? | `Change Order?` | `Yes` or `No`. `No` unless the person says it is a change order. |
| Client | `Client` | A relation to one Clients row. See steps 2 and 3. |
| Found the client? | `Did you find the client in the list above?` | `Yes` when `Client` is set, `No - add as a new client` when it is not. |
| New account name | `New Account Name` | Required when the client was not found. Blank otherwise. |
| Owner | `Owner` | Required. The SSA on the opportunity, as a Notion user. See step 4. |
| Close date | `Expected Close Date` | Required. A full date. |
| Revenue | `Est Revenue` | Required. Dollars as a plain number. |
| GP | `Est GP` | Optional. Dollars as a plain number. |
| Solution offering | `Solution Offering` | Required. One of the field's options, read from the live schema. A partial name maps to the nearest option and counts as inferred. |
| Salesforce link | `Salesforce Link` | Optional. |
| Notes | `Pursuit Notes` | Optional. On a change order, name the parent opportunity here. |
| (set for them) | `Confidence` | `10% Qualification`. Everything is entered at 10%. |
| (set for them) | `Pursuit Status` | `Qualifying`. |

Every other field stays empty. BizOps fills `Parent item`, `IR #` and the sales fields later, and `Pipeline ID` numbers itself.

## Steps

1. **Collect the answers.** Take what the person gave, in any form, and map it to the intake row. Ask for each required answer that is missing, in one message. Done when every required answer has a value the person stated; an answer you inferred counts only after they confirm it. An amount with no label, a rounded amount and a guessed option are all inferred.

2. **On a change order, find the parent first.** Query Opportunities for the work the person named and agree which row is the parent. The change order takes the parent's client, so skip step 3 and use that. If the person named a different client, ask which is right before going on. The change order still needs its own name; ask for one if none was given. Done when one parent row is agreed, or the person says the parent is not in the database yet.

3. **Find the client.** Query Clients for names containing the client's distinctive word (`"Client" LIKE '%word%'`), and try a second word or an abbreviation when nothing comes back. A client of any Status can be used.
   - One clear match: use it.
   - Several matches: show the names and let the person pick.
   - No match after two tries: leave `Client` empty, set the found-the-client answer to `No - add as a new client`, and put the name the person gave in `New Account Name`. BizOps creates the client from that; this skill writes to Opportunities only.

   Done when `Client` holds one row the person agreed to, or the new-client path is filled.

4. **Find the owner.** Query the Roster by the SSA's surname (`"Employee Name" LIKE '%Surname%'`; names are stored "Last, First") and take the user from `Notion Profile`. When the row has no profile, look the person up with the connector's user search. Done when `Owner` is one Notion user. If no account exists, stop and tell the person: the form requires an owner and so does this.

5. **Look for the same opportunity.** Query Opportunities for rows on that client (relation fields come back as lists of page links, so filter with `"Client" LIKE '%<client page id>%'`), and for rows with the main words of the name. Show any that could be the same deal and ask whether this is new, a change order on one of them, or already entered. Done when the person has said it is new or a change order, or you have stopped because it exists.

6. **Show the row and get a yes.** Show the row as a short table of field and value, with the client's and owner's names, and say that it goes in the sandbox database "Opportunities (scaffold)". Done when the person says yes to exactly that row. A changed answer means showing it again.

7. **Write it.** Create one page in the Opportunities data source with the agreed values, waiting for the result (`allow_async: false`):
   - Selects and text: the value as a string. `Est Revenue` and `Est GP`: plain numbers.
   - `Expected Close Date`: `"date:Expected Close Date:start"` as `YYYY-MM-DD`, with `"date:Expected Close Date:is_datetime": 0`.
   - `Owner`: `["user://<user id>"]`.
   - `Client`: the client row's page URL or ID.

   Done when the connector returns the new row.

8. **Check the row.** Fetch the new page and compare every field with the row the person agreed to in step 6. Fix any field that differs with an update to that page, and fetch again. Done when all of them match and `Pipeline ID` has a value.

9. **Report.** Give the row's link and Pipeline ID, its client or the new-client note, and its owner, and say that it is in the sandbox. On the new-client path, say that the client still has to be created and linked. On a change order, say that BizOps still has to set the parent.

## Guardrails

- One opportunity per run, and one write: the new Opportunities row. Clients and the Roster are read only.
- Existing rows stay as they are. A deal that is already entered is reported, with its link, and nothing is written.
- Names and amounts come from the person or from Notion. An answer nobody stated is asked for, never filled in.
- Roster rows hold people data. Read the two fields named above and repeat only the owner's name.
