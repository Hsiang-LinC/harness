### Refactoring

1. Pin observable behavior before structural changes with a characterization test, snapshot or equivalence harness.
2. Identify the maintenance problem and the invariant to preserve.
3. Choose a simpler structure. Use **codebase-design** for module boundaries.
4. Remove unnecessary complexity within scope.
5. Change in verifiable steps. Migrate callers before retiring interfaces.
6. Repeat the original comparison on the real artifact and run relevant checks.
7. Assess whether the change improved the structure. Surface any behavior change separately.
8. Deliver at the requested boundary. For a PR run **Opening a PR**.

**Exit:** evidence of equivalent behavior and a concrete improvement.
