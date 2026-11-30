### Opening a PR

Invoked at the end of every other playbook.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a `Closes <issue>` line for each work it delivers, then a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

Propose each follow-up as its own work. Once agreed, it branches from trunk and its PR carries `Closes <that work>`. Open PRs ready, through the run's PR tool with `draft: false`. Without one, use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.

Once it is open, run the **code-review** skill: two fresh, independent contexts, reports saved with `harness review save`, at most three rounds. Each reviewer's kickoff says, in so many words, that code-review's verdict rule overrides `worker.md`'s rule on when to hold or block.
