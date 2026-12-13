### Shaping

**The person leads. You own a recorded exit.** Use this when the goal, decision or scope is not settled yet. These skills keep their own pacing; this route is not a script.

Pick the next skill by what is missing:

- An unclear goal or open question → **grilling**, or **grill-with-docs** when the repository's documents hold the context.
- A goal too large to grill in one sitting → **wayfinder**.
- Terms the work depends on → **domain-modeling**.
- A question that facts outside the repository settle → **research**. A fork that running something settles → the **Prototype** playbook.
- Decisions enough to build from → **to-spec**. Before writing the Spec, list the decisions and stop for the person to confirm them. This is the one required stop.
- More than one landable unit → **to-tickets**, which proposes the breakdown, writes it to Linear and runs its breakdown review.

**Exit:** a decision, a Spec or a breakdown, recorded as a fact: the decision in the work's handoff (`harness leave <issue> --handoff <file>`, the decision in its `text`), the Spec in a PR, or the children in Linear. A work no PR delivers closes with `harness complete <issue>` without `--merge`. Then hand to **Prototype**, **Investigation**, **Feature** or **Multi-phase plan**.

**Reply:** what was decided, where it is recorded, what is still open, and the next route.
