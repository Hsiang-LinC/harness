### Feature

**You own the design. Plan, review, verify.** Delegate implementation. Stay in the lead.

Start with Guide’s tracked-work rules. Keep the agreed Spec and Acceptance intact.

1. Trace the affected subsystem.
2. `architect` for the shape. When the Spec already fixes the code's shape, mark this step `skip: <reason>` and name the Spec section.
3. Write the throughput checkpoint as four todo items. A dimension that genuinely does not apply (single file, no fan-out) keeps its item with `n/a: <reason>` rather than being dropped:
   - **Blocking first steps.** Gates run before fan-out.
   - **Independent workstreams.** Disjoint files, services, or layers parallelize. Shared writes serialize.
   - **Shared mutable state.** Default to splitting the target (the **separate-before-serializing-shared-state** principle skill). Serialize only for real invariants.
   - **Smallest safe decomposition.** If one worker is best, name why.
4. **Delegate implementation.** Delegate code-writing to a subagent using your configured feature model (default `claude-opus-5-5-xhigh-fast`) with a specific scope (file paths, named data shape and its organizing structure per **principle-model-the-domain**, a state machine over scattered booleans, a table/registry over branching, a typed model over repeated shape assumptions, chosen before the delegate writes logic, and success criteria, including to use the **tdd** skill at the agreed seams). Pick each subagent's reasoning level for the job, per the Subagents section. When the implementation admits multiple valid shapes (error handling, abstraction layer, test structure), delegate via the **arena** skill instead so the runners surface the alternatives and the cross-judge guards the pick. Mandatory: no skip-with-reason escape, and Laziness Protocol does not override it (the gain is review separation, not lines saved). A subagent forbidden to spawn, or a session whose host cannot start one, satisfies this by owning the diff directly with the same review separation, which the independent `code-review` after Opening a PR gives. No "standing by" reply that waits on a nested agent. Surgical edits, re-ground against the source for files derived from another project. If the Spec or Acceptance is unclear, stop and record why in the shared checkpoint instead of guessing. Port shared-primitive improvements to all consumers and verify each. Commit liberally.
5. **Verify the acceptance criteria.** Verify on the matching surface the behavior the Acceptance names, and record it for the PR's `## Verification`. "Inconclusive" or wrong-surface is not a pass. Flag it.
6. Rebase into small, ordered commits. Propose each follow-up as its own work. Once agreed, it branches from trunk and its PR carries `Closes <that work>`. A follow-up that needs this PR's unmerged code waits for it to land.
   Use the **sequence-verifiable-units** principle skill, building, verifying, and committing each small unit before the next.
7. For a contested design, use **interrogate** when cross-vendor review is authorized and available. Otherwise get an independent same-host challenge and disclose the limit.
8. Run **Opening a PR**. Merging follows the router's Autonomy section.

Code-coupled work (one feature, one migration) goes to a single owner with the checkpoint inline. That owner fans out internally after the blocking phase. Parent-level fan-out is for slices that produce independent artifacts (audits, cross-subsystem investigations, competing experiments). Rewrite the checkpoint at phase boundaries. Spawn a fresh owner rather than chaining interrupts.

**Reply:** what you built, what you chose and why, the throughput checkpoint, open decisions. Tables for design alternatives.
