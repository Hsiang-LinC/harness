### Shipping

1. Resolve the unique delivering PR from scope and closing links. Check repository and default base. A stack handoff never merges.
2. Require independent verification against the base on the real surface. Record PASS, PASS+NOTES or FAIL and evidence. Stop at the first unverified PR.
3. Check evidence against current scope, diff, base and environment. Repeat affected checks and reviews when coverage changes or equivalence is uncertain. Later failures supersede passes.
4. Land only the lowest eligible PR under the merge rule. Retargeting requires separate authority and renewed checks. Only the branch owner rebases with a lease pinned to the known remote head.
5. Confirm merged repository, base and reviewed head in GitHub before reconciling Linear. For human merges identify the actual delivery, report missing evidence and reconcile without repeating the merge. Mark Done only after confirming the promised outcome.
6. Stop at the highest verified PR. Report delivered revisions, evidence, authorization and gaps.

**Merge rule**

- Apply Guide's scoped authority. Immediately confirm repository, current default base and reviewed head.
- Require passing independent reviews, independent verification, passing required checks and resolved threads. Honor forge approvals and any grant requiring CI. Absent checks are distinct from passing checks.
- Block on mismatches or pending, failed or unreadable required facts.
- Use only an immediate merge guarded by the expected head SHA. Hand off if queue policy is unknown, the operation can enqueue or enable auto-merge, or the head cannot be guarded.
- Never schedule a merge. Treat queued work as open until confirmed.
