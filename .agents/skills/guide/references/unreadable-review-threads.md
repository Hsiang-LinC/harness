# Unreadable review threads

Use this when you are authorized to merge a PR and `harness complete <issue> --merge` refuses on `merge.reviewed/threads` with status `unknown` because GitHub denied the thread read (HTTP 403). A Claude cloud session hits this: its proxy refuses GitHub GraphQL, which is the only way to read whether a thread is resolved. Your check takes the place of that fact.

The CLI accepts the explanation only for a denied read. Unresolved threads that the CLI did read, a rate limit, a timeout or a missing credential cannot be explained. Fix the threads, or rerun once the environment is repaired.

Run the check at merge time against the PR's current head:

1. Read every inline review comment through REST, `GET /repos/{owner}/{repo}/pulls/{n}/comments`, paged to the end. Group the replies into threads by `in_reply_to_id`. Outdated comments count.
2. Judge each thread against the current diff. It is **handled** when the change it asks for is in the diff; name the commit. It is **answered** when a reply in the thread gives the reason it does not apply. A thread that is neither stops the merge: fix it or answer it first.
3. Reply in each thread with your verdict, `POST /repos/{owner}/{repo}/pulls/{n}/comments/{id}/replies`, so the trace is on GitHub where a person would look. If GitHub refuses the reply, an "answered" verdict leaves no trace: merge only when every thread is "handled", or leave the merge to a local session or the person.
4. Merge with the check as the reason:

   ```sh
   harness complete <issue> --merge --authorized-by "<the person's words>" \
     --override "merge.reviewed/threads=<head sha checked; one line per thread: comment id, handled in <sha> or answered>"
   ```

The completion record keeps your reason and the cause the threads could not be read. The threads stay unresolved on GitHub; your replies explain them.

A comment posted after your check, or a push that keeps the same patch, is not compared again. Run the check right before the merge, and run it again if anything arrives.
