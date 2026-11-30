# Harness

Harness helps you take an idea or a Linear issue to a reviewed GitHub pull request with Claude Code or Codex. Invoke Guide with your request. It routes the request to a playbook and runs it to its exit: it delegates code to subagents, verifies the change on the surface a user touches, and uses the bundled CLI to track work in Linear and GitHub. You make the product decisions and authorize the merge.

This release is a beta of Harness 3. It ships the first six playbooks; the rest follow in later betas. New installs get the beta. To stay on the stable release, do not update: Claude Code keeps a third-party marketplace on the version you installed unless you turn on auto-update.

## Install and set up

Use Node.js 22.12+ on Linux or macOS, Git, and the GitHub CLI. Set `LINEAR_API_KEY` for your Linear workspace and authenticate GitHub with `gh auth login` or `GITHUB_TOKEN`. Keep credentials out of chat and repository files.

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
| Pause | “Pause here.” | A clean stop with a resume note in the issue's handoff. Resuming after a pause needs a Linear issue; for untracked work Guide offers to create one. |
| Resume work | “Continue APP-42.” | Guide recovers the issue, linked PR, reviews and latest handoff, and continues from the first step whose output is missing. |

Bug fixes, refactoring, investigation, babysitting a PR to merge, and working through a parent's children arrive as their own playbooks in later releases.

## Verify a change

Guide uses the project’s verifier or an existing command to exercise the relevant UI, CLI or API. The PR records the version, action and observed result. An unreachable entry point leaves that criterion open.

| When you want to… | Codex | Claude Code |
| --- | --- | --- |
| Create a reusable verifier and feature map | `$create-verification-skill` | `/harness:create-verification-skill` |
| Audit an existing map against the running app | `$maintain-verification-skill` | `/harness:maintain-verification-skill` |

Invoke those two commands explicitly. Once a project verifier exists, Guide uses it to verify changes. The separate `acceptance` skill checks an installed release candidate against journeys you specify.

## Reference

The CLI ships with the plugin. Session hooks help the agent locate it; its fallback is `node lib/harness.mjs` in the installed plugin. The plugin ships no `bin/`, so `harness` is on PATH only after an npm install; otherwise run each `harness <command>` as `node '<plugin root>/lib/harness.mjs' <command>`. Run `harness --help` to list commands or `harness complete --help` for delivery options. Some steps seat a reviewer on another vendor's model when that vendor's CLI (`codex`, `claude` or `gemini`) is installed and signed in; such a seat sends the code it reads to that vendor. `interrogate` requires one.

<details>
<summary>Upgrading from v1.1</summary>

v2 changes the commands, the credentials and the setup files.

1. Set `LINEAR_API_KEY` in your environment. Saved credentials in the OS
   credential store are no longer used; delete them with your operating
   system's tool.
2. Rerun setup in each repository. It offers to replace the unmarked
   `## Agent skills` block with the marked one, showing the difference first,
   and to delete the old Harness policy JSON file in `docs/agents/`.
3. v1.1 records on Linear (bound records, claims, reviews) are not read or
   converted. They stay where they are. Move a work that is still in use by
   writing its `Deliverable:`, `## Goal` and `## Acceptance` into the issue
   body with `harness update`. A Spec on a feature branch needs a document PR
   and review before work relies on it, and reviews are saved again in the v2
   format.

</details>

See [release notes](https://github.com/Hsiang-LinC/harness/releases) or [report an issue](https://github.com/Hsiang-LinC/harness/issues). Harness and its bundled methods carry [Harness](LICENSE), [Matt Pocock](.agents/skills/LICENSE-matt-pocock) and [pstack](.agents/skills/LICENSE-pstack) MIT notices.
