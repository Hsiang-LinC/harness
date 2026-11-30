### Session pickup

**You own the resume point. Read the prior trail, don't redo it.**

1. Locate the prior trail. For tracked work, `harness claim <issue>`: its report and the latest handoff. For untracked work, the pushed branch (`git log` and `git diff` against the base) and, when a PR is open, `harness read pr:<n>`; a pause without a work left its note only in that reply. For tracked work, read a transcript or the diff only to settle a contradiction or a semantic question; never across other workspaces. Parse a long transcript in a subagent and keep the reduced timeline in the main thread (the **principle-guard-the-context-window** skill). Pick each subagent's reasoning level for the job, per the Subagents section.
2. Reconstruct operational state. The branch and worktree, what already landed (`git log`, `git diff` against the base), the open todos, the decisions made. The CLI's report and the latest handoff are authoritative input. Resist the bias to re-derive them. A local transcript or decision log is context, and a claim found only there counts as done only with evidence at the current head.
3. Diff done vs pending. Compare what shipped against what was planned, name the resume point, do not re-run the prior repro or redo completed work. A "let me verify from scratch" pass means you're treating the trail as untrustworthy when it's authoritative.
4. Route the remaining work to the matching playbook, entering it by facts, and pick the verdict: continue the execution, ship a finished recommendation, ratify or override a prior conclusion, or postmortem a failed run. The pickup playbook ends here. The routed playbook owns the rest.
5. Verify the inherited claims against the original goal on the real artifact (the **principle-prove-it-works** skill). A passing prior self-report is not the proof.

**Reply:** where the prior agent stopped, what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.
