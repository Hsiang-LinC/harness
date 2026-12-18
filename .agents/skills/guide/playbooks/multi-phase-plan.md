### Multi-phase or multi-PR plan

**You own the plan, not the code. The plan is a checklist an owner runs box by box and the operator audits from the evidence.** The plan is the deliverable. Do not implement.

1. Compare existing children, dependencies and review evidence with the agreed parent scope. Reuse supported results. Resume a partial breakdown at the first gap. Propose changes to agreed scope or acceptance first.
2. Settle open questions by prototype before you write, per `playbooks/prototype.md`. Ask the operator only about a product or preference call that no run can settle.
3. Write the plan through the **to-tickets** skill, not a plan file. The parent's children are the PRs in landing order, and their blocking relations are the dependency graph, which says which PRs are independent and branch from trunk and which wait for which. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Each child's `## Goal` names the one change it builds and the result you see, its `## Acceptance` the pass predicate, and its `## Verification plan` how it is verified and the files it may touch.
4. Check each verification plan. Include relevant tests and a live scenario with a pass predicate. For a performance requirement, name the probe, trunk baseline and failure threshold. Confirm the **to-tickets** independent review covers the resulting breakdown.
5. Hand back the parent and its children and stop. Execution starts on the operator's explicit go. That go starts execution only; it is not a merge authorization.

**Reply:** the parent and its children with their dependencies, and what stays unproven.
