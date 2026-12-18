---
name: to-spec
description: Synthesize the agreed conversation into a reviewed Git Spec linked from Linear.
disable-model-invocation: false
---

Confirm unresolved product choices. For local shaping, return a draft and identify any pending review or publication.

## Process

1. Read the relevant code, glossary and ADRs. Use the project’s domain language.
2. Prefer the fewest useful public test seams. Have the document reviewer check them.
3. Use the template below in the project’s Spec directory (default `docs/specs/`). For tracked delivery, open or reuse a PR with `Closes <issue>` only if the Spec delivers the whole issue. Otherwise use `Part of <issue>`.
4. Request [independent document review](spec-review.md) from a fresh non-author on the current revision. Post the report on the PR when available. Repair blockers and review again, escalating after three unsuccessful rounds.
5. For tracked work, link the agreed Spec revision from Linear. If implementation changes agreed behavior or scope, seek the user's decision and review the revised Spec before continuing affected work.

<spec-template>

## Problem Statement

The problem that the user is facing, from the user's perspective.

## Solution

The solution to the problem, from the user's perspective.

## User Stories

A LONG, numbered list of user stories. Each user story should be in the format of:

1. As an <actor>, I want a <feature>, so that <benefit>

<user-story-example>
1. As a mobile bank customer, I want to see balance on my accounts, so that I can make better informed decisions about my spending
</user-story-example>

This list of user stories should be extremely extensive and cover all aspects of the feature.

## Implementation Decisions

A list of implementation decisions that were made. This can include:

- The modules that will be built/modified
- The interfaces of those modules that will be modified
- Technical clarifications from the developer
- Architectural decisions
- Schema changes
- API contracts
- Specific interactions

Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.

Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.

## Acceptance

List the observable results that satisfy the agreed stories, including important failure cases.

## Testing Decisions

A list of testing decisions that were made. Include:

- A description of what makes a good test (only test external behavior, not implementation details)
- Which modules will be tested
- Prior art for the tests (i.e. similar types of tests in the codebase)

## Out of Scope

A description of the things that are out of scope for this spec.

## Further Notes

Any further notes about the feature.

</spec-template>
