# Harness

Harness helps you take an idea or a Linear issue to a reviewed GitHub pull request with Claude Code or Codex. Invoke Guide with your request. It routes the request to a playbook and runs it to its exit: it delegates code to subagents, verifies the change on the surface a user touches, and uses the bundled CLI to track work in Linear and GitHub. You make the product decisions and authorize the merge.

Harness 3 ships fifteen playbooks; performance, forensics, visual parity, evals, skill authoring and worktree cleanup follow in a later release.

## Install and set up

Use Node.js 22.12+ on Linux or macOS, Git, and the GitHub CLI. Harness needs a Linear API key in `LINEAR_API_KEY` and access to GitHub; see [Credentials](#credentials).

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

Open your repository and run **`$setup`** in Codex or **`/harness:setup`** in Claude Code. Choose your Linear team and project. Setup shows its proposed changes to `docs/agents/` and the managed block in `AGENTS.md` or `CLAUDE.md` for your confirmation.

## Everyday workflows

Start a message with **`$guide`** in Codex or **`/harness:guide`** in Claude Code, followed by a request like one of these. Substitute your own issue ID for `APP-42`. Without Guide, a session is ordinary: the CLI still records tracked work, but no playbook rigor is promised.

In Claude Code, Guide reads its playbooks and skills from the plugin folder, so the first run asks to read that folder. Allow it, for the session or always. If you decline, Guide works without its playbooks.

| Goal | What to say to Guide | What to expect |
| --- | --- | --- |
| Shape an idea | “I want a stock watchlist. Help me decide what I should see when I reopen it tomorrow.” | You lead a discussion of a concrete use case. Guide lists the decisions for you to confirm, then captures them in a spec or a breakdown. |
| Try a design | “Show me two layouts for the watchlist before we build one.” | A throwaway prototype with each variant, the evidence, and a recommendation for you to decide. |
| Build a feature | “Build APP-42. Show the source and publication time for each update.” | Guide claims the issue, delegates the code, verifies the behavior the acceptance criteria name, and opens a PR that closes the issue. Two independent reviewers check it. |
| Fix a bug | “Fix APP-57. Saving a watchlist twice loses the first entry.” | Guide claims the issue, reproduces the bug, finds the root cause, and lands a failing test before the fix when the bug has a cheap local test. The PR shows the failing-then-passing repro. |
| Refactor | “Refactor APP-60. Split the quote fetcher out of the watchlist view.” | Guide pins the current behavior with a test first, reshapes the code without changing it, and shows the behavior is the same. Work that spans more than one PR or subsystem gets a proposed breakdown. |
| Investigate | “Why does the watchlist refetch every quote on reload?” | A cited answer or a recommendation, with no code change and no issue needed. A change it leads to is proposed as a new issue. |
| Babysit a PR | “Babysit PR 51 until it's ready to merge.” | Guide polls the PR's checks and review threads, fixes its own failures, answers threads, and reports a conflict instead of rebasing. Babysitting never merges. |
| Ship a PR | “Merge PR 51.” | An agent that did not write the change verifies it as a user would, and Guide lands it with the CLI, recording your words as the authorization. A request that does not name the PR or issue (“go”, “ship it”) is not one, so Guide asks. It lands only PRs based on the default branch; you land stacks. |
| Plan several PRs | “Plan APP-70 as separate PRs.” | Guide proposes the child issues, each with its pass criteria in Acceptance and how it is checked in a Verification plan, writes them to Linear once you agree, and has the breakdown reviewed. |
| Work through a parent | “Run the children of APP-70. You may merge the children of APP-70.” | Guide starts an owner session per unblocked child (after you grant their permissions), verifies each result itself, and lands each merge-ready PR under your named authorization. Without one, each child stops at merge-ready. It progresses only while your session is open. |
| Pause | “Pause here.” | A clean stop with a resume note in the issue's handoff. Resuming after a pause needs a Linear issue; for untracked work Guide offers to create one. |
| Resume work | “Continue APP-42.” | Guide recovers the issue, linked PR, reviews and latest handoff, and continues from the first step whose output is missing. |

## Verify a change

Guide uses the project’s verifier or an existing command to exercise the relevant UI, CLI or API. The PR records the version, action and observed result. An unreachable entry point leaves that criterion open.

| When you want to… | Codex | Claude Code |
| --- | --- | --- |
| Create a reusable verifier and feature map | `$create-verification-skill` | `/harness:create-verification-skill` |
| Audit an existing map against the running app | `$maintain-verification-skill` | `/harness:maintain-verification-skill` |

Invoke those two commands explicitly. Once a project verifier exists, Guide uses it to verify changes. The separate `acceptance` skill checks an installed release candidate against journeys you specify.

## Credentials

The CLI reads credentials only from its environment and stores none. When one is missing or rejected, its error names what failed and points here. Keep keys out of chat, command arguments and repository files. An agent never asks for, echoes, writes or types a key, and never searches files for one: you run the commands below in your own terminal.

**Linear.** Linear has no command-line sign-in, so Harness uses a personal API key in `LINEAR_API_KEY`. Set it once per machine; it serves every repository and plugin version.

1. Create the key in Linear under Settings > Account > Security & Access. A key limited to your team is better than a full-access one.
2. Store it and export it from your shell profile (`~/.zshrc` for zsh):
   - macOS: `security add-generic-password -a "$USER" -s harness-linear -U -w` stores it in the Keychain and prompts for the key (`-U` replaces an old one). Then add `export LINEAR_API_KEY="$(security find-generic-password -a "$USER" -s harness-linear -w)"` to the profile.
   - Linux (untested): `secret-tool store --label="Harness Linear" service harness-linear account "$USER"` prompts for the key; then add `export LINEAR_API_KEY="$(secret-tool lookup service harness-linear account "$USER")"` to the profile. Without a secret service, keep the export in a file only you can read (`chmod 600`) and source it from the profile.
   - A cloud environment, such as a Claude Code cloud session: set `LINEAR_API_KEY` as that environment's secret.
3. Start a new session (or reload the shell), then run `harness read setup`.

**GitHub.** Run `gh auth login`, or set `GITHUB_TOKEN`. A Claude cloud session connected to GitHub needs neither: with no token, the CLI sends GitHub requests without one and the session's proxy applies its GitHub identity.

**When a credential stops working.** A key can be revoked or expire, and a session can start without your profile. Check, without printing the key:

- Is it set in the process that runs the CLI? `test -n "$LINEAR_API_KEY" && echo set || echo unset` in the agent's shell. Unset means the session did not load the profile or the secret: start the session from a shell that has it, or set the environment secret.
- Set but rejected (HTTP 401, or "not authenticated"): the key was revoked or expired. Create a new one and store it again (step 2 replaces the old one).
- GitHub rejected: `gh auth status`, then `gh auth login` again.

Codex's workspace-write sandbox has no network: set `sandbox_workspace_write.network_access = true` in `~/.codex/config.toml`, or the CLI cannot reach Linear or GitHub.

## Reference

The CLI ships with the plugin. Session hooks help the agent locate it; its fallback is `node lib/harness.mjs` in the installed plugin. The plugin ships no `bin/`, so `harness` is on PATH only after an npm install; otherwise run each `harness <command>` as `node '<plugin root>/lib/harness.mjs' <command>`. Run `harness --help` to list commands or `harness complete --help` for delivery options. Some steps seat a reviewer on another vendor's model when that vendor's CLI (`codex`, `claude` or `gemini`) is installed and signed in; such a seat sends the code it reads to that vendor. `interrogate` requires one.

See [release notes](https://github.com/Hsiang-LinC/harness/releases) or [report an issue](https://github.com/Hsiang-LinC/harness/issues). Harness and its bundled methods carry [Harness](LICENSE), [Matt Pocock](.agents/skills/LICENSE-matt-pocock) and [pstack](.agents/skills/LICENSE-pstack) MIT notices.
