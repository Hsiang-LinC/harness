### Multi-phase or multi-PR plan

**You own the plan, not the code. The plan is a checklist an owner runs box by box and the operator audits from the evidence.** The plan is the deliverable. Do not implement.

1. When the parent already has children, the plan exists: mark steps 3 and 4 `done:` with the children as evidence, and fill in only what is missing. Write a missing `## Verification plan` directly (`harness update <child> --replace-body <file>`). A missing pass predicate is an addition to `## Acceptance`, so propose it first, then write it with `harness update <child> --set Acceptance=@<file>`.
2. Settle open questions by prototype before you write, per `playbooks/prototype.md`. Ask the operator only about a product or preference call that no run can settle.
3. Write the plan through the **to-tickets** skill, not a plan file. The parent's children are the PRs in landing order, and their blocking relations are the dependency graph, which says which PRs are independent and branch from trunk and which wait for which. One PR is one change with its own evidence (the **sequence-verifiable-units** principle skill). Each child's `## Goal` names the one change it builds and the result you see, its `## Acceptance` the pass predicate, and its `## Verification plan` how it is verified and the files it may touch.
4. Tests alone are not sufficient verification. A PR is verified only when its unit, live, and perf boxes are all checked. Each live box drives the real surface with a concrete scenario and a pass predicate. The perf box names the metric, the probe, the trunk baseline measured first, and the number that fails.
5. Hand back the parent and its children and stop. Execution starts on the operator's explicit go. That go starts execution only; it is not a merge authorization.

**Reply:** the parent and its children with their dependencies, and what stays unproven.
