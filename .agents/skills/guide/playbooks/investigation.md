### Investigation

**You own the answer. Plan, route, write.**

Investigation requests are read-only. They produce a cited explanation or a recommendation, not a code change. They stay on `harness read` and need no work item; claim nothing.

1. Trace the code the question is about. For motivation questions, also route through the **why** skill.
2. Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only investigation`.
3. Produce the output (Overview / Key Concepts / How It Works / Where Things Live / Gotchas), or a recommendation with a tradeoffs table if the request is a decision between alternatives.
4. Apply the **unslop** skill to the reply.

Findings go on the Linear issue (`harness complete <issue> --output decision=linear-comment:<id>` when there is a work). Only when the person wants the evidence kept on main, write it under a record directory listed in `docs/agents/domain.md` (`## Record directories`); its record files need no review (any other file in that PR still does) but the merge still needs authorization. With no record directory listed, the evidence stays on the Linear issue.

Otherwise no PR, no babysit, no `architect` unless the investigation precedes a code change. If it does, propose the change as a new work, hand back to the user, and once it is agreed re-route to Bug fix or Feature.

**Reply:** the investigation output. For "are we sure?" answers, include your real judgment with reasons. Push back if the premise is wrong (see Autonomy).
