### Autopilot-stack

Follow Autopilot-full’s ownership, implementation, review and audit methods with the adjustments here. **This route never merges or schedules a merge. The operator lands the stack.** Include this restriction in every delegate and wake prompt.

- Stack only actual code dependencies. Start a child once each in-stack blocker has a code-ready PR and external blockers are done. Base dependent PRs on their parent PR, and the root on trunk. Let each child lead rebase its own branch when its base changes. Recheck affected evidence, and require current checks after every head change.
- Track the frontier dynamically in the parent checkpoint. Record each work, lead, PR, base, head, evidence and next blocker.
- Stop once each PR has independent verification and review, green current checks and resolved threads. Hand the stack to the operator in landing order. After handoff, wait for the operator before pushing again.

**Reply:** each PR with its verdict and the stack's landing order.
