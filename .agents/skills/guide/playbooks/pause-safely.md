### Pause safely

**You own a clean stop. Leave a checkpoint a cold-start agent can resume from.** This is explicit only. On "keep going", "going to bed, keep going", or "don't stop", do not pause.

1. Stop at a safe boundary. Finish the current atomic step or back out of it. Start nothing new, and cancel any nested subagents.
2. Take no irreversible action to pause. Opening a PR or pushing needs existing authorization. A pause or an existing PR grants none. Identify unpublished work in the note.
3. Preserve your edits. If permitted, commit only your own changes as a local `wip:` commit and note any breakage. Otherwise identify the uncommitted paths and their location.
4. Update the shared Markdown checkpoint on the work. Save the original steps, decisions and deviations from the local trail, evidence, current branch and published head, why you stopped and the first action on resume. For untracked work, include the note in your reply or propose a work to hold it.

**Reply:** where you are in the loop, what's on disk versus still in your head (paths, no diff dumps), the commits you made and whether the tree is clean, and the first action on resume. This is a pause, not a final report.
