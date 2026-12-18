### Shipping

**Verify each PR independently and land the verified run from the bottom.** Stack handoff never merges. For a human merge, resolve the delivering PR in step 1, then reconcile in step 5 and report missing checks, reviews or verification.

1. Resolve the delivering PR for the work from its issue and closing links. Use the host forge tool, with an authorized native tool where needed. A contributor alone cannot deliver a work. For a merge, require one unambiguous open delivering PR and confirm the default-branch base.
2. Get an independent verdict for each PR on the real surface against its base using Guide’s verification rule. Record `PASS`, `PASS+NOTES`, or `FAIL` with evidence. Stop the run at its first unverified PR.
3. Check that the verdict and required reviews cover the code being shipped. Compare the current patch with the reviewed patch and rerun affected lanes when the agreed scope, diff, base or environment invalidates their evidence. A later failure supersedes an earlier pass. Require fresh review if comparison evidence is missing or equivalence is unclear.
4. Land the lowest eligible PR only through the merge rule below. If a later PR still targets its parent's branch, wait for the operator or authorized retargeting and recheck evidence on the resulting base. A rebase belongs to the branch owner, with a lease pinned to the last known remote head.
5. Confirm the actual merged repository, base and reviewed head in the forge before reconciling Linear. Hold completion on any mismatch. Record the outcome, delivered result, review evidence or explicitly accepted gaps, and authorization source where applicable. Move the work to Done only once the promised outcome is confirmed. After a human merge, check the same delivery facts. If Linear failed after a merge, repair the missing record or transition without merging again.
6. Stop at the highest verified PR. New PRs need their own pass through verification.

**Merge rule.** Apply Guide’s scoped authorization rule. Immediately before merging, verify the intended repository, its current default branch as the PR base, and the reviewed head. Stop on any mismatch. Require passing independent reviews for the intended change, passing required checks and resolved threads. Distinguish no checks from passed checks and honor the grant's CI condition. Pending, failed or unreadable required facts leave the merge blocked. Use only an immediate merge operation guarded by the expected head SHA. If the tool can enqueue or enable auto-merge, the queue policy is unknown, or the head cannot be guarded, hand off to the operator. Never schedule a merge. Treat an already queued PR as unmerged until the forge confirms delivery.

**Reply:** the verified run, verdicts and proof, what landed, and the next gap.
