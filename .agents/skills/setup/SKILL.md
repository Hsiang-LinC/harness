---
name: setup
description: "Configure this repo for Harness: its Linear issue tracker, triage label vocabulary and domain doc layout. Run it on a first install and any time later: each run brings the repo to the same target layout and changes nothing when it already matches."
disable-model-invocation: false
---

# Setup

Scaffold the per-repo configuration that the engineering skills assume:

- **Issue tracker**: Linear for work, GitHub for delivery
- **Triage labels**: the strings used for the five canonical state roles, the two category roles and the wayfinder labels
- **Domain docs**: where `GLOSSARY.md` and ADRs live, the consumer rules for reading them, and the document directories the `harness` CLI reads
- **Agent skills block**: the marked block in `AGENTS.md` or `CLAUDE.md` that says what Harness does in this repository

This is a prompt-driven skill, not a deterministic script. There is no separate refresh or upgrade mode: every run, on a first install or any time later, compares the files on disk with the target layout and proposes the difference. When nothing differs, it changes nothing and says so. Setup writes no permission sentence and no workflow configuration; the `harness` CLI resolves the team, project and labels by name.

## Process

### 1. Read the repo from disk

Read every file below with a file-reading tool or command, even when its content is already in your context. A host may load `AGENTS.md` or `CLAUDE.md` into context with its HTML comments stripped, and the `harness` markers are HTML comments: a managed block then looks unmarked. Judge only what the file on disk says.

- `git remote -v` and `.git/config`: is this a GitHub repo? Which one?
- `AGENTS.md` and `CLAUDE.md` at the repo root: does either exist? Is there an `## Agent skills` section in either, and is it between the `harness` markers?
- `docs/agents/`: `issue-tracker.md`, `triage-labels.md`, `domain.md`, and any old Harness policy JSON file
- `GLOSSARY.md` and `GLOSSARY-MAP.md` at the repo root
- `docs/adr/`, a Specs directory, and any `src/*/docs/adr/` directories
- Monorepo signals: a `pnpm-workspace.yaml`, a `workspaces` field in `package.json`, or a populated `packages/*` with its own `src/`. These are present only in a genuinely large multi-package repo; their absence means single-context, which is almost every repo.

Then check Linear through the connector: the team and the project exist, and the team has every label in the triage-label tables. List what is missing. Create a missing team, project or label only after the user confirms the exact name.

### 2. Ask only what the files do not answer

An answer the files already hold (the team and project, label names, the domain layout, document directories) is the person's own; reuse it and skip its question. Ask the rest one section at a time, in order, leading with the recommended answer so the user can accept it in a word. Give a one-line explainer only when the choice genuinely branches.

**Section A: Issue tracker.**

> Explainer: Harness tracks work in Linear and delivers through GitHub. Skills like `to-tickets`, `triage` and `to-spec` read and write Linear.

Propose Linear with the [Linear seed template](issue-tracker-linear.md): the team key and the project name, read from the connector. Never guess either or pick a different destination.

**Section B: Triage label vocabulary.**

> Do you want to keep the default triage labels? (recommended: **yes**)

The defaults are the five canonical roles, each label string equal to its name: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. On **yes**, write them as-is. Only if the user says no, usually because their tracker already uses other names (e.g. `bug:triage` for `needs-triage`), collect the overrides so `triage` applies existing labels instead of creating duplicates.

> Which tracker labels carry the category roles `bug` and `enhancement`? (recommended: the team's existing labels, e.g. Linear `Bug` and `Feature`)

Reuse an existing label when the team has one that fits; create one only when none exists. Keep the wayfinder labels in their own table: `harness update --label` replaces the other roles of the same table, so a map label must never sit in a table with a triage role.

**Section C: Domain docs.** Default to **single-context** (one `GLOSSARY.md` + `docs/adr/` at the repo root). This fits almost every repo; write it without asking.

Offer **multi-context** (a root `GLOSSARY-MAP.md` pointing to per-context `GLOSSARY.md` files) only when step 1 found monorepo signals. Then confirm which layout they want.

Fill `## Document directories` of `domain.md` with the directories that hold, or the person chose to hold, Specs, ADRs or other documents, one `` - `path` `` bullet each. The CLI reads this list from the default branch to tell documents from code.

### 3. Compare with the target layout

The target layout is the managed block of step 4 in `CLAUDE.md` or `AGENTS.md`, and the three files under `docs/agents/` built from this folder's seed templates with the person's answers filled in. Compare it with what step 1 read, line by line. One rule covers every case:

- **Stale**: a line the target says differently or lacks: a missing file, a template line that changed, an `## Agent skills` section outside the markers, an old instruction such as `Delivers: <issue>` in a PR body (Linear now links a PR only through `Closes` or `Part of`), or an old Harness policy JSON. Propose replacing it, or deleting the JSON.
- **The person's own**: an answer they gave, even for a directory not created yet, and lines they added outside the template's wording. Keep it; you may propose additions.

Inside the markers, everything that differs from the block is stale. Outside the markers, touch no text except a stale `## Agent skills` section.

When nothing differs, tell the user the repo already matches and write nothing. Otherwise show the diff, naming each line stale or theirs, let the user edit it, and write nothing before they confirm.

### 4. Write

**Pick the file to edit:**

- If `CLAUDE.md` exists, edit it.
- Else if `AGENTS.md` exists, edit it.
- If neither exists, ask the user which one to create; don't pick for them.

Never create `AGENTS.md` when `CLAUDE.md` already exists (or vice versa); always edit the one that's already there.

Write this block verbatim: append it when absent, replace only what is between the markers when present, and put it in place of an unmarked `## Agent skills` section. Don't touch the surrounding text.

```markdown
<!-- BEGIN harness: managed by /setup; edits inside are replaced on refresh -->
## Agent skills
This repo uses Harness. Run `harness claim <issue>` to start or continue tracked work.
Invoke the `guide` skill yourself (`/harness:guide` in Claude Code) to run a task through a playbook to its exit. Without it, a session is ordinary and no playbook rigor is promised.
In Claude Code, Guide reads its playbooks from the plugin folder: allow that folder when asked.
Resuming after a pause needs a Linear work: its handoff holds the resume note.
Some review seats run on another vendor's CLI when one is installed, and send the code they read to that vendor.
<!-- END harness -->
```

Then write the confirmed changes to the docs files; the seed templates in this skill folder are the target:

- [issue-tracker-linear.md](./issue-tracker-linear.md): the Linear team and project, and how a PR is linked to its issue
- [triage-labels.md](./triage-labels.md): label mapping
- [domain.md](./domain.md): domain doc consumer rules, layout and document directories

Keep the `Linear team:` and `Linear project:` lines and the `## Document directories` bullets in the form the templates show; the CLI parses them. After writing, run `harness read setup`: it prints what the CLI read from each file and what it could not; fix every problem and tell the user each gap.

Create each configured label the Linear team lacks, only after the user confirmed it in step 3.

### 5. Credentials

When `harness read setup` reports a credential missing or rejected, point the user to the "Credentials" section of this plugin's README, which the error names; don't repeat its steps. Never ask for, echo, write or type a key, and never search files for one.

### 6. Recommend

- Install Linear's GitHub integration (required): it links PRs to their issues, and the CLI finds a work's PRs only through those links. It may set Done when a PR merges; `harness complete` still evaluates the work.
- If the repo does not delete head branches automatically (`gh api repos/{owner}/{repo} --jq .delete_branch_on_merge`), recommend turning it on.

### 7. Done

Tell the user what changed, or that nothing did, and which engineering skills read these files. They can edit `docs/agents/*.md` directly; running this skill again brings the repo back to the target layout and keeps their own lines.
