# Harness

Harness gives Claude Code and Codex repeatable workflows from early
prototypes and design decisions through implementation, review, deployment
and maintenance. Tell Guide what you want and where to stop. You decide
product trade-offs and control acceptance, merges and releases. Guide
chooses engineering methods and coordinates independent checks.

For tracked work, the lead records decisions, completed steps, evidence
and the next action. A new session checks the current branch and PR before
resuming. Push or otherwise preserve local work before switching machines.

## Improving the workflow

Use `$feedback` in Codex, `/harness:feedback` in Claude Code or ask Guide.

- “Draft Harness feedback. I had to repeat the acceptance criteria after switching machines. Continue the feature.”
- “File finding 2 from the retro as Harness feedback. Leave the other findings here.”

For a broader review, run `$retro` or `/harness:retro`. It recommends
improvements. Only selected observations enter feedback capture.

### Optional Linear destination

Name the Harness team and project in your request or put their identifiers
in `~/.config/harness/feedback.json` on each host. For example, replace
both placeholders with your own values.

```json
{"team":"TEAM_KEY","project":"PROJECT_ID"}
```

This file selects a destination only. Use the host's Linear connection.
Keep credentials out of this file. Guide never defaults to the current
application's tracker. Use “draft” to keep a report unsent.

A confirmed write returns a link. If access or capacity is missing, keep
the returned draft. Where permitted, a private copy goes in
`~/.local/state/harness/feedback/`. To retry, ask Guide to file that draft
by path or paste its sanitized contents with the original occurrence ID.
An unknown delivery must be reconciled before resubmission.

## Install and set up

Use the host's available Linear and GitHub tools for tracked work and PR delivery. Local shaping, investigation and repository work can start without either connection.

**Codex**

```sh
codex plugin marketplace add Hsiang-LinC/harness
codex plugin add harness@harness
```

**Claude Code**

```text
/plugin marketplace add Hsiang-LinC/harness
/plugin install harness@harness
```

Open your repository and run **`$setup`** in Codex or **`/harness:setup`** in Claude Code to review your repository's tracker conventions and available access. Setup proposes edits to `docs/agents/` and the managed block in `AGENTS.md` or `CLAUDE.md`. Use it again to refresh project entry points and check access. An unchanged setup produces no edits. It can finish local configuration when tracker access is unavailable.

## Upgrade from 3.x

Save unfinished work and its branch or PR, decisions, checks and next action.
Use your host’s plugin manager to refresh the marketplace and update Harness.
Restart the session and verify that the active version matches your chosen release. Run Setup
again. Review its proposed changes to remove old launch instructions and
directory exemptions. Keep existing grants in their original scope.

Guide can use an older handoff as a lead. Compare it with Linear, Git and
GitHub before resuming. Unpushed files on another machine may be unavailable.
Disable old user-installed lookup hooks or aliases only after checking who
uses them. Keep shared credentials intact. To roll back, reinstall the prior
tag from a separate local marketplace, restore the previous project
instructions and reconcile open work before resuming with one lead.

## Everyday workflows

Start with **`$guide`** in Codex or **`/harness:guide`** in Claude Code, followed by your request. Substitute your own issue ID for `APP-42`. If your host asks to read the installed plugin folder, allow access so Guide can load the selected playbook.

One lead coordinates each work and its delegates. For tracked work, the lead records milestones in Linear for pickup in a fresh session. The bundled `checklist.mjs` helper is optional. Guide can keep and check the same Markdown list manually.

| Goal | What to say to Guide | What to expect |
| --- | --- | --- |
| Start a product | “Build a reader from scratch. Start with one saved article.” | Guide recommends system and project structure, then tests the assumptions with a working slice and identifies deployment needs. |
| Shape an idea | “I want a stock watchlist. Help me decide what I should see when I reopen it tomorrow.” | You lead a discussion of a concrete use case. Guide lists the decisions for you to confirm, then captures them in a spec or a breakdown. |
| Try a design | “Show me two layouts for the watchlist before we build one.” | A throwaway prototype with each variant, the evidence, and a recommendation for you to decide. |
| Build a feature | “Build APP-42. Show the source and publication time for each update.” | Guide reads the issue and checks ownership, implements directly or delegates, verifies the behavior the acceptance criteria name, and opens a PR that closes the issue. Two independent reviewers check it. |
| Fix a bug | “Fix APP-57. Saving a watchlist twice loses the first entry.” | Guide reads the issue and checks ownership, reproduces the bug, finds the root cause, and lands a failing test before the fix when the bug has a cheap local test. The PR shows the failing-then-passing repro. |
| Refactor | “Refactor APP-60. Split the quote fetcher out of the watchlist view.” | Guide pins the current behavior with a test first, reshapes the code without changing it, and shows the behavior is the same. Work that spans more than one PR or subsystem gets a proposed breakdown. |
| Investigate | “Why does the watchlist refetch every quote on reload?” | A cited answer or a recommendation, with no code change and no issue needed. A change it leads to is proposed as a new issue. |
| Babysit a PR | “Babysit PR 51 until it's ready to merge.” | Guide polls the PR's checks and review threads, fixes its own failures, answers threads, and reports a conflict instead of rebasing. Babysitting never merges. |
| Ship a PR | “Merge PR 51.” | An independent agent verifies the change. Guide checks the PR’s current reviews, checks and threads, then uses a guarded GitHub merge tool if your authorization covers the PR and the tool is available. You land stacks. |
| Plan several PRs | “Plan APP-70 as separate PRs.” | Guide proposes the child issues, each with its pass criteria in Acceptance and how it is checked in a Verification plan, writes them to Linear once you agree, and has the breakdown reviewed. |
| Work through a parent | “Run the children of APP-70. You may merge the children of APP-70.” | Guide coordinates one lead per unblocked child and verifies each result. A merge-ready PR can land under your scoped authorization and with the required host capabilities. Interactive runs progress while the session is active. |
| Pause | “Pause here.” | A checkpoint on the Linear issue with the next action. For local work or unavailable Linear access, Guide returns the note and names any saved location. |
| Resume work | “Continue APP-42.” | Guide recovers the issue, linked PR, reviews and latest handoff, and continues from the first step whose output is missing. |

## Verify a change

Guide uses the project’s verifier or an existing command to exercise the relevant UI, CLI or API. The PR records the version, action and observed result. An unreachable entry point leaves that criterion open.

| When you want to… | Codex | Claude Code |
| --- | --- | --- |
| Create a reusable verifier and feature map | `$create-verification-skill` | `/harness:create-verification-skill` |
| Audit an existing map against the running app | `$maintain-verification-skill` | `/harness:maintain-verification-skill` |

Use these commands directly or ask Guide to establish reusable coverage. Once a project verifier exists, Guide uses it to verify changes. The separate `acceptance` skill checks an installed release candidate against journeys you specify.

## Host access and merge authority

Harness uses the accounts already available in your session. If a capability is unavailable, Guide continues independent work and identifies the operation that needs access. With your permission, some review methods can use another vendor’s signed-in CLI, which sends the material being reviewed to that vendor.

Standing repository grants apply within their stated scope. A grant that names the old Harness CLI merge command stays with that command. For a host-tool merge, authorize the named PR or explicitly adopt a standing policy that names the host tool.

See [release notes](https://github.com/Hsiang-LinC/harness/releases) or [report an issue](https://github.com/Hsiang-LinC/harness/issues). Harness and its bundled methods carry [Harness](LICENSE), [Matt Pocock](.agents/skills/LICENSE-matt-pocock) and [pstack](.agents/skills/LICENSE-pstack) MIT notices.
