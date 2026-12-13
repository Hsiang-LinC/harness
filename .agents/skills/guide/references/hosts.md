# Hosts

## Claude Code

The guide's skills use Cursor names. On Claude Code or Codex, read this file once per session, then map each Cursor name in a skill with the tables below. `<skills>` means the folder that holds the `guide` folder. If a Cursor field has no row, drop it and say so. Never pass a field or value the tool schema rejects.

### Tools

| Cursor | Claude Code |
| --- | --- |
| `Task` | `Agent` |
| `AskQuestion` | `AskUserQuestion`. In `-p` mode it is absent, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use `TodoWrite` if the session offers it. Otherwise keep the list in your reply and update it at each phase. |
| Run another skill (`/name` or "the **name** skill") | `Read` `<skills>/<name>/SKILL.md` and follow it. The `Skill` tool refuses the skills that only the user invokes. When you tell the user to type it, write `/harness:<name>`. |
| `Grep`, `Glob` | `Bash` with `rg` when the session has no `Grep` or `Glob`. |
| Cursor's `/loop` command | `/loop`, or a scheduled wake-up, while the session is live. Neither runs after the session ends. |

### Subagent fields

| Cursor | Claude Code |
| --- | --- |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| A Project worker | A subagent with `isolation: "worktree"`, or a separate `claude -p` session in its own checkout when the person granted it. |
| An Autopilot owner | A separate `claude -p` session in its own worktree, because a subagent cannot spawn its own. Before the run the person grants `--permission-mode acceptEdits` and `--allowedTools` covering `git`, `gh`, `harness` and the project's test commands. Resume it with `claude -p --resume <id>`. Without the grant, run the children one at a time in the root session. |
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

Claude Code has no Cursor Automations, Bugbot, Cursor cloud agents, or built-in PR tool. When a step needs one, put one line in your reply, `Skipped in Claude Code: <step>. <reason>.`, then go on to the next step. Do not stop, ask, or retry. When a later step needs what the skipped step made, such as a URL or a key, leave a placeholder and name it in the line.

| Cursor | Claude Code |
| --- | --- |
| Cursor Automations: routines, `update_state` routine calls, `api2.cursor.sh/automations` webhooks, routine wakes, and `SendToUser` secret requests | Skip with the line. |
| Bugbot | Bugbot comments on a GitHub PR are ordinary review threads, so triage them with the forge command that the step gives. Skip a step that starts, waits for, or configures Bugbot when the PR has no Bugbot check or comment. |
| Cursor cloud agents | `environment: "cloud"` maps to a worktree, as in Subagent fields. Skip a step that needs the cloud agent itself, such as its dashboard status or its own machine. |
| A built-in PR tool | Use the forge command that the step gives, such as `gh pr create`. That is not a skip, so write no line. |

## Codex

Codex's mechanisms are not yet measured against the guide's steps. Until a measurement fills a row, use the safe reading below and name the guarantee you lose.

| Cursor | Codex |
| --- | --- |
| `Task`, `delegate`, a Project worker | A subagent when the session offers one, as the general agent with the delegate's kickoff. Otherwise skip with the line: `Skipped in Codex: <step>. No subagent.` Without subagents, review separation is lost; `code-review` then reports the review as not independent. |
| Open a todolist | The plan tool when the session offers one. Otherwise keep the list in your reply. |
| `AskQuestion` | Ask in plain text. |
| Cursor's `/loop` command | Not measured. Without a wake mechanism, run the loop in the turn and say so: `Skipped in Codex: <step>. No wake mechanism.` |
| A model slug | Omit `model` and say that the role runs on the session model. |
| `run_in_background: true` | Omit. If subagents cannot run in the background, run them one at a time and say so. |
| `environment: "cloud"` | A separate `codex exec` session in its own checkout, when the person granted it. |
| An Autopilot owner | Not measured: a `codex exec` session with `--sandbox workspace-write` and network access, resumed with `codex exec resume <id>`. Without it, run the children one at a time in the root session. |
| Paths, transcripts | `.agents/skills/` for project skills. Harness reads no transcript as state. |

## Another vendor

A seat "on another vendor's model" runs through the first other vendor's CLI that is installed and signed in. Check before anything runs:

| This session runs on | Try, in order | Check |
| --- | --- | --- |
| Claude Code | `codex exec`, then `gemini` | `codex --version`, then `codex login status` exits 0; `gemini --version` |
| Codex | `claude -p`, then `gemini` | `claude --version`, then `claude auth status` reports `"loggedIn": true`; `gemini --version` |

Run the seat as that CLI, non-interactively, in the seat's own worktree, with the same prompt on stdin: `codex exec`, `claude -p` or `gemini -p`. Its output is the seat's result. A seat on another vendor sends the repository code it reads to that vendor. From Codex, these checks need network access and may need escalated permission. With no other vendor, each skill says what it does instead.
