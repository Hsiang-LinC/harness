### Bug fix

1. Reproduce the failure on the affected surface. Record the failing evidence.
2. Use **diagnosing-bugs** to isolate the cause with runtime evidence. Keep unconfirmed hypotheses explicit.
3. Choose the smallest justified fix. When a cheap local test exists, commit the failing regression test before the fix.
4. Repeat the original reproduction on the same surface. Check affected behavior.
5. Preserve failing and passing evidence with the relevant revisions.
6. Deliver at the requested boundary. For a PR run **Opening a PR**.

**Exit:** root cause explained and original failure demonstrably corrected. Flag inconclusive results.
