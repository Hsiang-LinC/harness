### Pause safely

**You own a clean stop. Leave a checkpoint a cold-start agent can resume from.** This is explicit only. On "keep going", "going to bed, keep going", or "don't stop", do not pause.

1. Stop at a safe boundary. Finish the current atomic step or back out of it. Start nothing new, and cancel any nested subagents.
2. Take no irreversible action to pause. No PR and no push unless you already had one out.
3. Make the work durable. Commit uncommitted edits as one clear `wip:` commit on the current branch so nothing is lost. If the tree is broken, say so in the commit body in one line.
4. Write the resume note off-context with `harness leave <issue> --handoff <file>`, where the file is JSON `{ "stoppedAt": "<where you stopped>", "next": ["<next step>", ...], "text": "<everything else>" }`. In `text`, capture intent, what you were doing, progress and what's verified, current state, next steps, key files, and gotchas. If a show-me-your-work trail exists, put its reasons and decisions in the note, since the trail stays local. Untracked work has no issue to write to: propose a work to hold the note. If the person declines, give the note only in the reply and say it will not survive the session.

**Reply:** where you are in the loop, what's on disk versus still in your head (paths, no diff dumps), the commits you made and whether the tree is clean, and the first action on resume. This is a pause, not a final report.
