---
name: setup
description: "Configure or refresh this repository's Harness instructions, Linear tracker and domain documentation."
disable-model-invocation: false
---

# Setup

Use the session's tools to configure the repository. Local work can start with
Guide even before Setup or without tracker access.

## Inspect and propose

1. Read the actual root `AGENTS.md` and `CLAUDE.md` before editing. The host can
   strip HTML comments from its context. Find the managed `harness` markers,
   any `merge-authorization` block, and any `@AGENTS.md` import. Read existing
   files in `docs/agents/`, the remote identity and the existing glossary,
   ADR, spec and evidence directories.
2. Reuse existing choices. For tracked work, use the session's Linear tool to
   verify the intended team, project and labels. Ask for the team or project
   only if ambiguous. Use [the tracker template](issue-tracker-linear.md) and
   [label map](triage-labels.md). Reuse team labels where they fit. Confirm the
   exact name and destination before creating any missing resource. Each time
   a skill sets a mapped role, replace only the former label from that table
   and preserve labels from other tables or unrelated labels.
3. For PR delivery setup, confirm the repository and default branch using the
   host's existing GitHub access. Prefer its connector. An already authorized
   native tool can fill a gap. Check capabilities when the intended path needs
   them. A successful read establishes read access only. Report which access
   is confirmed, unavailable or untested. Use no test writes and request no
   extra API keys. If Linear or GitHub is unavailable, preserve existing
   configuration, leave unverified choices unresolved, and finish the
   available local setup.
4. Use [the domain template](domain.md) with existing paths. Default to a root
   glossary and one ADR directory. If the repository has multiple domain
   contexts, use its existing map or propose one. List document directories
   and any record directories the user designates. Preserve existing
   custom guidance and paths. Flag obsolete command instructions and record
   exemptions outside the managed block. Include their removal in the proposal
   without altering existing grants or credentials.
5. Show the proposed changes and apply them once the user confirms. If the
   repository already matches, report that and write nothing.

## Write and verify

Refresh the managed block in its existing file. With an import-only
`CLAUDE.md`, put shared instructions in the imported `AGENTS.md`. Otherwise
use the host's root instructions when adding the block for the first time.
If both files have Harness instructions, propose a single source and an
import where supported. Replace only the managed block, or an unmarked
Harness section the user agrees to replace. Preserve surrounding text.

```markdown
<!-- BEGIN harness: managed by /setup; edits inside are replaced on refresh -->
## Agent skills
The user invokes Guide to run a Harness playbook.
One lead coordinates each work. For tracked work, use the session's Linear tools and record a checkpoint at meaningful milestones and before pausing or transferring.
Use the session's GitHub tools for PRs and reviews. A merge needs separate scoped authorization.
<!-- END harness -->
```

Ask for permission to read the installed plugin folder only if the host
blocks access to the selected playbook. Apply the confirmed tracker and
repository changes, then read them back. Verify confirmed Linear changes
through the same tool. Recommend Linear's GitHub integration for linked PRs.
Report the files changed, confirmed access, any unresolved setup and whether
a standing merge policy applies.

## Optional standing merge policy

Default to asking for scoped permission when a PR is ready to merge. Read
existing policy from both root instruction files, even when only one file
contains the managed block. A grant that names the old Harness CLI merge
command authorizes only that command. Keep it as written and request
PR-specific authorization for host-tool merges unless the user expressly
adopts a replacement. Never treat a general Setup confirmation as adoption.

When the person explicitly opts in, confirm the repository, exact host merge
tool, covered work and whether at least one CI check must have passed.
Show the proposed wording and write it only after the person separately
approves that wording and scope. Place it outside the managed Harness block.
Preserve existing grants verbatim unless the person explicitly asks to edit
or remove them. Never write global host permissions.

```markdown
<!-- BEGIN merge-authorization: the person's own answer, recorded by /setup -->
## Merge policy
Granted by: <name>, <YYYY-MM-DD>
Requires CI checks: <yes|no>
<name> authorized: "<their words, verbatim>".
For <covered work> in <owner/repo>, an agent may use <exact host merge tool> to merge the delivering PR into the default branch when Shipping's review, thread, check and head requirements are met.
Delete this block to withdraw the grant.
<!-- END merge-authorization -->
```

Shipping reads standing policy from the default branch. For a PR proposing a
new policy, obtain merge authorization separately.
