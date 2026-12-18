### Investigation

**You own the answer. Plan, route, write.**

Investigation requests are read-only. They produce a cited explanation or a recommendation, not a code change. Use read-only host tools. An untracked investigation needs no work item.

1. Trace the code the question is about. For motivation questions, also route through the **why** skill.
2. Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only investigation`.
3. Produce the output (Overview / Key Concepts / How It Works / Where Things Live / Gotchas), or a recommendation with a tradeoffs table if the request is a decision between alternatives.
4. Apply the **unslop** skill to the reply.

For tracked investigation, link the findings from the shared checkpoint and reconcile completion once the promised answer exists. A request to preserve evidence in the repository is a separate change. Use the configured evidence directory and **Opening a PR**.

Otherwise no PR, no babysit, no `architect` unless the investigation precedes a code change. If it does, propose the change as a new work, hand back to the user, and once it is agreed re-route to Bug fix or Feature.

**Reply:** the investigation output. For "are we sure?" answers, include your real judgment with reasons. Push back if the premise is wrong (see Autonomy).
