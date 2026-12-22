---
kind: decision
title: "Publish the Code of Conduct in full only on the website"
status: Accepted
date: 2026-12-22
---

## Context

Governance decision 0013 publishes the Code of Conduct at `/code-of-conduct`. It also keeps a complete distribution copy in `macro-evidence/.github` for GitHub's community-health surface, and it requires both copies to change together.

Macro Evidence now operates community spaces beyond GitHub. A space can offer its own private message route. A complete copy in `.github` doubles the text that must stay in step. That copy cannot list a route for a space that is not on GitHub.

The Code of Conduct also names one reporting address. It gives no route for a report that concerns the person who reviews reports. Decision 0004 requires a private, documented reporting route and states the current single-maintainer capacity.

GitHub's documentation lists `CODE_OF_CONDUCT.md` among the files that a public `.github` repository can provide as an organization default.

Three alternatives were considered:

1. Keep the complete copy in `.github` and change both copies together. This keeps two normative texts.
2. Remove the file from `.github`. Repositories without their own Code of Conduct would then have no organization default.
3. Replace the copy with a short pointer file. This keeps the default file and keeps one normative text.

## Decision

Make the page `/code-of-conduct` the only complete text of the Code of Conduct. Title the page "Code of Conduct". The adaptation from Contributor Covenant 3.0 stays stated in the description of the page and in the section Attribution.

Replace `CODE_OF_CONDUCT.md` in `macro-evidence/.github` with a short pointer file. The file states that it is the organization-wide default, links to the website page and to the Community spaces page, names the reporting address, and states that the Code of Conduct is adapted from Contributor Covenant 3.0. It contains no adapted text. The attribution stays on the website page.

Publish the page `/community-spaces`. It lists each community space that Macro Evidence operates and the private route for a report in that space. A change to that list does not change the Code of Conduct.

State in the Code of Conduct that a space may offer a private message route, such as Reddit modmail, in addition to the reporting address.

State in the Code of Conduct that a report which concerns the person who reviews reports does not go to that person. It goes to the platform where the conduct occurred, through that platform's own reporting tools. State that Macro Evidence cannot offer independent review of such a report at its current capacity. The existence of a second reviewer is a reason to revisit this statement.

The Code of Conduct stays a plain document without a version, a status block or a changelog. Repository history and decision records show its changes.

**Relation to earlier decisions.**

- This decision supersedes decision 0013 in part: the four sentences in the section Decision from "A complete distribution copy remains in `.github`" to "stay with both". The rest of decision 0013 stays in force.
- Decision 0004 stays in force. The pointer file is the organization-wide default that decision 0004 describes. The text that decision 0004 adopts is the website page, pinned to Contributor Covenant 3.0.
- Governance decisions 0003 and 0011 are not changed. The pointer file keeps the license of the other community-health files in `.github`.

## Consequences

- One text needs maintenance. The two copies can no longer drift.
- A reader who opens the file in `.github` sees a pointer and follows a link. The complete text is no longer readable on GitHub itself.
- A copy of the `.github` repository does not carry the complete text.
- The earlier `.github` copy stays in the Git history of that repository.
- The pointer file must stay in place for repositories to have an organization default.
- A report about the person who reviews reports has no independent review route inside Macro Evidence. The Code of Conduct states this limit.
- A material change to this publication model needs a new decision.
