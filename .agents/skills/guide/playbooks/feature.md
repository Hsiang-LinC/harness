### Feature

1. Trace the relevant user journey, constraints and current implementation.
2. Resolve consequential design choices. Reuse an agreed design where it fits.
3. Choose the smallest verifiable slice. Identify dependencies and shared writes before parallel work.
4. Implement directly or delegate. Test behavior at public boundaries with **tdd** where practical.
5. Verify each acceptance criterion on the actual surface. Record actions, version and observed results.
6. Review the diff for scope, affected callers and regressions.
7. Seek an independent challenge for a contested design. Keep unresolved product decisions visible.
8. Deliver at the requested boundary. For a PR run **Opening a PR**.

**Exit:** agreed behavior demonstrated, gaps explicit and applicable reviews recorded.
