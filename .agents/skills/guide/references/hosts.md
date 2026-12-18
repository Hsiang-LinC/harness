# Hosts

The guide's skills use Cursor names. On Claude Code or Codex, read this file once per session, then map each Cursor name in a skill with the tables below. `<skills>` means the folder that holds the `guide` folder. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

Use the session’s Linear and GitHub connectors first. Use an authorized native alternative only for a missing capability. Report unavailable actions, keep dependent steps open and continue independent work. Never substitute a placeholder or infer a pass.

## Claude Code

### Tools

| Cursor | Claude Code |
| --- | --- |
| `Task` | `Agent` |
| `AskQuestion` | `AskUserQuestion`. In `-p` mode it is absent, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use `TodoWrite` if the session offers it. Otherwise keep the list in the shared checkpoint, or in your reply for untracked work. |
| Run another skill (`/name` or "the **name** skill") | `Read` `<skills>/<name>/SKILL.md` and follow it. The `Skill` tool refuses the skills that only the user invokes. When you tell the user to type it, write `/harness:<name>`. |
| `Grep`, `Glob` | `Bash` with `rg` when the session has no `Grep` or `Glob`. |
| Cursor's `/loop` command | `/loop`, or a scheduled wake-up, while the session is live. Neither runs after the session ends. |

### Subagent fields

| Cursor | Claude Code |
| --- | --- |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| A Project worker | A subagent with `isolation: "worktree"`, or a separate `claude -p` session in its own checkout when the person granted it. |
| An Autopilot owner | A separate `claude -p` session in its own worktree, because a subagent cannot spawn its own. Before the run the person grants `--permission-mode acceptEdits` and `--allowedTools` covering the native tools it needs and the project's test commands. Resume it with `claude -p --resume <id>`. Without the grant, run the children one at a time in the root session. |
| `delegate` | `harness:delegate`. Pass `model` and `effort` on every `Agent` call that spawns it, mapped with the Models table. |
| `readonly: true` | `subagent_type: "Explore"`. It keeps `Bash`, so the brief also says "do not edit files", and you check `git status` afterward. |
| `readonly: false` | `general-purpose`. It keeps the session's MCP servers. |
| `environment: "cloud"` | `isolation: "worktree"`. Name the branch or commit the worker checks out. |
| `environment: "local"` | Omit. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Omit. Subagents run in the background by default and notify you when they finish. |
| `resume` | Spawn a new agent and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

### Models

| Cursor | Claude Code |
| --- | --- |
| `claude-<family>-<version>-<effort>[-fast]`, such as `claude-opus-5-5-xhigh` | `model: "opus"` and `effort: "xhigh"`. `model` takes only `opus`, `sonnet`, `haiku`, `fable`. Drop `-fast`. |
| A `gemini-*` or other non-Claude slug | In a panel seat or a cross-judge, run that seat through another vendor's CLI (Another vendor). Elsewhere omit `model` so the agent runs on the session model, and say so. |
| `auto` or `inherit-parent` | Omit `model`. |

### Paths

| Cursor | Claude Code |
| --- | --- |
| `.cursor/skills/`, `~/.cursor/skills/` | `.claude/skills/`, `~/.claude/skills/` |
| `~/.cursor/plugins/`, `.cursor-plugin/plugin.json` | `~/.claude/plugins/`, `.claude-plugin/plugin.json` |
| `.cursor/rules/*.mdc`, always-applied rules | `CLAUDE.md`, or `AGENTS.md` when no `CLAUDE.md` exists. Claude Code never reads `.mdc` files. The model rule is the exception. See Models. |
| Transcripts in `~/.cursor/projects/<slug>/agent-transcripts/`. Harness reads none as state. | `~/.claude/projects/<slug>/<session>.jsonl`. The slug is the workspace path with each `/` and `.` changed to `-`, so `/Users/you/proj` is `-Users-you-proj`. The newest `.jsonl` directly in that folder is the current session. Its `<session>/subagents/` folder holds subagent transcripts. Read only this workspace's folder. |

### Cursor-only features

Report unavailable Cursor features. Skip only optional steps.

| Cursor | Claude Code |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Use the host’s live wake or wait tools when available. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to a worktree, as in Subagent fields. Report inaccessible dashboard status or machine-specific results. |
| A built-in PR tool | Use the GitHub connector, or an authorized alternative such as `gh pr create`. |

## Codex

Read bundled skills through the host’s skill reader, or open `<skills>/<name>/SKILL.md` in the same installation as Guide. Refer to a user-invoked skill as `$name`.

| Cursor | Codex |
| --- | --- |
| `Task`, `delegate`, a Project worker | A subagent when the session offers one, as the general agent with the delegate's kickoff. Otherwise do the implementation locally and report independent review or verification as unavailable until a fresh non-author can perform it. |
| Open a todolist | The plan tool when the session offers one. Otherwise keep the list in the shared checkpoint, or in your reply for untracked work. |
| `AskQuestion` | Ask in plain text. |
| Cursor's `/loop` command | Without a wake mechanism, run the loop in the active turn and report this limit. |
| A model slug | Omit `model` and say that the role runs on the session model. |
| `run_in_background: true` | Omit. If subagents cannot run in the background, run them one at a time and say so. |
| `environment: "cloud"` | A separate `codex exec` session in its own checkout, when the person granted it. |
| An Autopilot owner | An authorized separate session in its own worktree. Otherwise run children sequentially in the root session. |
| Paths, transcripts | `.agents/skills/` for project skills. Harness reads no transcript as state. |

## Another vendor

Use another vendor’s CLI only when sharing the material with that vendor is authorized. Otherwise use the skill’s fallback and report the limitation. A login alone grants no permission to share. Check before anything runs:

| This session runs on | Try, in order | Check |
| --- | --- | --- |
| Claude Code | `codex exec`, then `gemini` | `codex --version`, then `codex login status` exits 0; `gemini --version` |
| Codex | `claude -p`, then `gemini` | `claude --version`, then `claude auth status` reports `"loggedIn": true`; `gemini --version` |

Run the seat as that CLI, non-interactively, in the seat's own worktree, with the same prompt on stdin: `codex exec`, `claude -p` or `gemini -p`. Its output is the seat's result. A seat on another vendor sends the repository code it reads to that vendor. From Codex, these checks need network access and may need escalated permission. With no other vendor, each skill says what it does instead.
