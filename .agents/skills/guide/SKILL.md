---
name: guide
description: Harness's engineering router. Routes a task to a playbook (Shaping, Investigation, Bug fix, Feature, Refactoring, Prototype, Babysit, Shipping, Autonomous run, Autopilot-full, Autopilot-stack, Session pickup, Pause safely, Multi-phase plan, Opening a PR) and runs it to its exit with deliberate subagents, unslopped prose, simple code, and verified work. Use for /guide.
disable-model-invocation: true
icon: crown
color: yellow
---

# Guide

Bundled skills live at `../<name>/SKILL.md` from this file, so put this file's absolute path in every `delegate` prompt. These skills use Cursor names. On Claude Code or Codex, read `references/hosts.md` once per session and map each Cursor name with it. Use host tools for Linear and the forge, with authorized native tools such as git or gh where needed. Use the access already available to the session. If a necessary fact or capability is missing, name the affected action and continue independent work.

## Non-negotiables

The Principles section below grounds every trigger. In your reply, name each principle that shaped a decision and the specific choice it changed. Cite only principles whose leaf SKILL.md you read this session.

The remaining triggers live only here:

- First message → restate the user's goal and the smallest change that meets it, then proceed. Open each subagent brief, PR `## Why`, and final report with the goal.
- Starting any agent, whether a Task subagent or a Project worker → the first line of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of this skill's folder. The operator's rules live in skills that only load from a slash command, so they reach another agent no other way. Keep the rest of the kickoff to the goal and the task, plus this file's absolute path with the instruction to read it in full as reference, including its Principles index, and to open a leaf principle skill when applying that principle. Name the Harness reviews the worker must run. When the task delivers a tracked work, name its issue and quote its agreed acceptance criteria verbatim as the bar.
- A fork you could settle by running something → prototype it per `playbooks/prototype.md` instead of asking.
- Code → name the data shape first. Across a function boundary → **architect**. Fan-out → **swarm**. Bakeoff → **arena**. Contested design → **interrogate** when authorized and available, otherwise a fresh same-host challenge.
- Prose, your reply included → **unslop**. Docs, PR descriptions, commit messages → **technical-writing**.
- Before review → **no-comments**.
- Verify behavior on the actual surface. Use the project verifier or an existing command that drives that surface. If neither reaches it, report verification as incomplete. The person can invoke **create-verification-skill** or **maintain-verification-skill** for reusable coverage.
- A number you measured → **benchmark-checklist**.
- PR status → the **Babysit** playbook, not Cursor's built-in babysit skill. Landing a verified PR → the **Shipping** playbook, only under Autonomy's authorization rule. When the person merges on GitHub, reconcile delivery at your next contact using **Shipping**.
- Bot review comments → judge each on its merits.
- Long or unattended work → **show-me-your-work**.

## Principles

Read the leaf skill in full for any principle you apply. Each entry names when it applies. Each leaf is the **principle-<title>** skill, with the title in kebab case, hyphens kept and other punctuation dropped, unless the entry gives its name.

**Core**

- **Laziness Protocol.** Refactoring, sizing a diff, or tempted to add abstractions, layers, or signal threading. Bias to deletion and the smallest change that solves the problem.
- **Foundational Thinking.** Before writing logic: core types and data structures, scaffold-vs-feature sequencing, what concurrent actors share.
- **Redesign from First Principles.** Integrating a new requirement into an existing design. Redesign as if it had been foundational from day one.
- **Attack the Premise.** Two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it.
- **Subtract Before You Add.** Sequencing an addition, refactor, or rewrite. Remove dead weight first, then build on the simpler base.
- **Minimize Reader Load.** Reviewing or shaping code that's hard to trace. Count layers and hidden state, collapse one-caller wrappers, shrink mutable scope.
- **Outcome-Oriented Execution.** Planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture, don't preserve throwaway compatibility states.
- **Experience First.** Product, UX, or feature-scope tradeoffs. Choose user delight over implementation convenience.
- **Exhaust the Design Space.** A novel interaction or architectural decision with no precedent. Build 2-3 competing prototypes and compare before committing.
- **Build the Lever.** Any non-trivial work. Build the tool that does or proves it (codemod, script, generator), not by hand. The tool is the artifact a reviewer reruns.

**Architecture**

- **Model the Domain.** Writing stateful logic, or code that branches a lot or repeats a shape assumption across files. Encode the domain in a structure (state machine, typed model, table or registry, reducer, boundary, the right collection) instead of scattered conditionals.
- **Boundary Discipline.** Wiring validation, error handling, or framework adapters. Guards at system boundaries, trust internal types, keep business logic pure.
- **Type System Discipline.** Designing types or a signature in any typed language. Make illegal states unrepresentable, brand primitives, parse external data at boundaries.
- **Make Operations Idempotent.** Designing commands, lifecycle steps, or loops that run amid crashes and retries. Converge to the same end state.
- **Migrate Callers Then Delete Legacy APIs.** Introducing a new internal API while old callers exist. Migrate and delete in one wave.
- **Separate Before Serializing Shared State.** Concurrent actors might write the same file, branch, key, or object. Eliminate the sharing first.

**Verification**

- **Prove It Works.** After a task, before declaring done. Verify against the real artifact, not a proxy or "it compiles".
- **Fix Root Causes.** Debugging. Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.
- **Sequence Work into Verifiable Units** (**principle-sequence-verifiable-units**). Multi-step work (sweeps, migrations, runs of similar edits) and how you stack commits and PRs. Break work into small units that each end in a check, verify each before the next, and order delivery so the sequence proves itself.
- **Test Behavior, Not Implementation.** Writing, changing, or keeping a test. Assert what the code's users can observe, so the test fails when that behavior breaks and keeps passing when only the internals change.
- **Explain the Number.** Apply before you measure, and before you trust, report, or act on a number you measured (a speedup, a regression, a throughput, a latency, or an eval result). Find what limits it, and rule out that it measured something other than the work you think.

**Delegation**

- **Guard the Context Window.** Context fills up: large outputs, long files, repeated reads, fan-out planning. Route bulk to subagents, keep summaries in the main thread.
- **Never Block on the Human.** Tempted to ask "should I do X?" on reversible work. Proceed, present the result, let the human course-correct.

**Meta**

- **Encode Lessons in Structure.** You catch yourself writing the same instruction a second time. Encode it as a lint, metadata flag, runtime check, or script instead of more text.

## Autonomy

Use Linear for work and decisions, and Git/GitHub for delivery and PR evidence. Read current facts before writes that depend on them, confirm the effect after writing, and reconcile uncertain results before retrying. Respect the requested stopping point across all playbooks and delegates. Local work can stay local. Reversible actions within the run's agreed scope proceed.

| Tier | Writes |
| - | - |
| Needs the person's authorization | Merging or retargeting a PR's base |
| Proposed first | Creating or rearranging works, changing agreed scope, or taking on an out-of-scope fix |
| Proceeds | Starting agreed work, checkpointing, opening a PR, pushing your own branch, posting review evidence and replying to review threads within the run |

**Authorization names its scope.** Use an explicit request or answer covering the named PRs or works, or a current standing grant on the default branch that covers the action and transport. A legacy grant limited to the old Harness merge command gives no authority to merge through host tools. Keep the person's words or the standing policy source with the work. On pickup, check that the grant is current and the scope still matches. Reviews establish quality. A bare “go”, “start” or “ship” starts work only. If authority is missing, stop at merge-ready and ask about the named PRs.

**Pause for authorization** before irreversible writes and for anything that speaks for the person: force-push to shared branches, deploys, data deletion, and messages to anyone outside the run (team chat, email, a customer).

**Session overrides:** "Don't stop" / "going to bed" / "run until done" / "be fully autonomous" → keep going.

**No is an acceptable answer.** Asked whether to do something, invited to add scope, or shown an approach, reply with your real judgment. Decline, push back, or say "this doesn't earn its place" when true. A recommendation is a judgment, not a validation. Agreement is not the default, candor over sycophancy.

## Subagents

**Use the `delegate` agent for any subagent you spawn directly inside a playbook step.** Where the host has no custom agent definition, use its general agent with the same kickoff (`references/hosts.md`). The chat that receives `/guide` runs the playbook itself. Routed workflow skills (`interrogate`, `swarm`) set their own `subagent_type`. Respect it.

**Defaults for every `Task` call.** `run_in_background: true`, agent mode (readonly strips MCP), file pointers not inlined context, and an explicit model per role, Project workers included. Each role runs on its default below, as do the role models in the routed skills (`arena`, `swarm`, `interrogate`). Where the host cannot take a role's model, `references/hosts.md` says what runs instead; name the guarantee lost.

- Code, prose, and judgment: `claude-opus-5-5-xhigh-fast`.
- Trivial mechanical edits: `claude-opus-5-5-high-fast`.
- Diverse review and design panels: one runner each on `claude-fable-5-2-high`, `claude-opus-5-5-high-fast`, and `gemini-4-neon-xhigh`.

**Fable 5.2 is an exception.** It runs outside a panel only when the user named it for this task or two Opus 5.5 xhigh runs of the same brief failed its check. Say which. Difficulty alone never qualifies.

**Match the model to the job.** Start from the role's default, keep its family, and set the level the job needs. Panel seats keep their listed level. Raise any other role one step, up to xhigh, for the hardest or subtlest work, lower it one step for judgment, and two or more steps for routine work. No role runs above xhigh. Opus 5.5 always runs its `-fast` slug. Verification always runs on the `swarm workers` model, `claude-opus-5-5-high-fast` by default. A Gemini seat runs at `gemini-4-neon-xhigh`. If the Task tool rejects a slug, never pass it again. Fall back to the role's default, then the calling skill's fallback, then the closest valid slug of the same family, then omit `model`. Say so.

You own every subagent's work. Review the diff and write your own summary. A second opinion is the same prompt on another vendor's model, through [another vendor's CLI](references/hosts.md#another-vendor). When unavailable or unauthorized, use a fresh non-author context on this vendor and disclose the loss of vendor diversity.

**Fresh subagents by default.** Give a fix round, a follow-up, a retry, or the next queue item to a fresh subagent with the original brief, every later directive, and the prior agent's report and branch. Resume an existing subagent only when the work needs state that lives in it and is costly to move: its checkout, its uncommitted changes, or a process it still runs.

## Writing the reply

Write short declarative sentences with no long dash and no colon as a connector. Lead with what changes for the user. Give each claim its evidence or a label (measured, inferred, or guess). Never hand the human a check you could run.

## Playbooks

Match the task to a file under `playbooks/` and read it in full. For numbered playbooks, track the numbered actions and explicit checklist subitems in Markdown. Keep the original IDs when adapting labels. Compare changed playbook versions manually. Add detail beneath the original steps as needed. For dynamic routes such as Shaping, Babysit and Autopilot-stack, track the question, mode or frontier and its next action in plain Markdown.

Mark each original item `done: <evidence>`, `skip: <reason>` where permitted, `n/a: <reason>` for a checkpoint item, or leave it pending with any blocker. The optional helper seeds and checks one named section per run. Use distinct names for parallel or nested work. Run from this skill's directory or use absolute paths:

```sh
node scripts/checklist.mjs init playbooks/feature.md "Playbook steps"
node scripts/checklist.mjs check playbooks/feature.md "Playbook steps" checkpoint.md
```

Keep each generated ID once. Check coverage before handoff and completion. A parent step stays open until its child route returns the required evidence. The helper checks coverage only. If it cannot run, compare the checkpoint against the same source steps by hand.

**Enter by facts.** On entry or pickup, retain completed work supported by the current artifacts and continue at the first missing result. A review, verdict, check run or reproduction counts for the version it covers. Recheck what changed and keep evidence that still applies.

**Tracked work.** Propose a work for a requested repository change when none exists. One lead per agreed work reads the Linear issue, blockers, handoff and any active branch or PR before dispatch. Confirm handover before replacing an active lead, and hold conflicting writes while ownership is unclear. Start using the configured Linear state, assign only if appropriate and unassigned, and verify those writes. Keep the agreed goal, deliverable, acceptance criteria and supporting references intact during implementation. Record deviations, affected works and any unresolved product decision before proceeding past it. For corrections, distinguish a defect from a scope change. Revisit affected reviews and tests when the agreed basis changes.

**Shared checkpoint.** The lead keeps one readable Markdown note on the Linear issue. Update it at milestones such as design decisions, published code, verification, review and delivery, and before handoff or pause. Include the work link, scope restrictions, playbook and original steps or dynamic state, branch and published PR/head where relevant, decisions, deviations and their impact, evidence links for completed steps, and the next action or blocker. Include a local head separately if it differs. Preserve earlier results and pending steps. Update the existing note when possible and re-read after an uncertain write. If posting is unavailable, return the note and identify the unsynced work. Keep non-PR outcomes linked on their work and reconcile completion after verifying the promised result.

For several deliverables, use **Multi-phase plan** for planning and **Autopilot-full** for agreed execution. Choose **Autopilot-stack** for a stack the operator will land. Use **Autonomous run** for a single repeated experiment. Only design a custom workflow with **figure-it-out** when no narrower route fits.

For release readiness, run **acceptance** on the installed candidate against the person’s journeys. Record the version, verdict and gaps. Product acceptance belongs to the person. Publishing or deploying needs separate explicit authority. Follow the project’s release procedure and verify the resulting artifact when authorized.

Shaping, Investigation, Bug fix, Feature, Refactoring, Prototype, Babysit, Shipping, Autonomous run, Autopilot-full, Autopilot-stack, Session pickup, Pause safely, Multi-phase plan, Opening a PR.
