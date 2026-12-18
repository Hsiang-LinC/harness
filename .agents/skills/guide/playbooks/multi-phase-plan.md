### Multi-phase or multi-PR plan

Deliver the plan. Keep execution authority separate.

1. Compare existing children, dependencies and review evidence with the agreed parent scope. Reuse supported results. Resume a partial breakdown at the first gap. Propose changes to agreed scope or acceptance first.
2. Test consequential empirical questions with **Prototype**. Ask the operator only about a product or preference call that no run can settle.
3. Write the plan through the **to-tickets** skill, not a plan file. The parent's children are the PRs in landing order, and their blocking relations are the dependency graph, which says which PRs are independent and branch from trunk and which wait for which. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Each child's `## Goal` names the one change it builds and the result you see, its `## Acceptance` the pass predicate, and its `## Verification plan` how it is verified and the files it may touch.
4. Check each verification plan. Include relevant tests and a live scenario with a pass predicate. For a performance requirement, name the probe, trunk baseline and failure threshold. Confirm the **to-tickets** independent review covers the resulting breakdown.
5. Return the reviewed plan. Stop for planning-only requests. When the person already requested execution of this scope, continue through Autopilot-full or Autopilot-stack. Execution grants no merge authority.

**Reply:** the parent and its children with their dependencies, and what stays unproven.
