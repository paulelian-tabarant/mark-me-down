---
name: triage-pr-comments
description: Triage inline review comments on an open PR with Conventional Comments labels, discuss each with the author one at a time, apply what's agreed, then resolve the threads. Use when asked to address, go through or triage PR review feedback.
---

# PR comments triage

Classify a PR's inline review comments, settle each with the author, then change code. Never act on a comment before the author has agreed what it means.

Needs `gh` (authenticated).

## Steps

1. **Target.** Use the PR the user names; otherwise the script detects the current branch's open PR.
2. **Fetch.** `node .claude/skills/triage-pr-comments/scripts/gather_pr_comments.js [ref]` lists unresolved inline comments only (resolved threads are filtered out).
3. **Classify** each with a Conventional Comments label: `praise`, `nitpick` (`nit:`), `suggestion`, `issue`, `todo`, `question`, `thought`, `chore`.
   Infer unlabeled ones: asks to justify → `question`; proposes an alternative → `suggestion`; states a defect → `issue`; "not for this PR" → `thought`.
   `(blocking)` always makes a comment actionable.
4. **Group by topic.** Comments asking the same underlying question, even from different files, form one topic; the rest go in a "standalone" group.
   Order the topics so that the one whose answer decides the others' edits comes first, the open-ended ones last.
5. **Post the whole classification first**, grouped by topic, then stop before the walk:

   ```markdown
   Topic <name> (one decision)
   - Actionable: `path:line` [suggestion] gist · …
   - Needs judgment: `path:line` [question] gist · …
   ```

   Actionable: `issue`, `suggestion`, `todo`, `chore`, anything blocking.
   Needs judgment: `question`, `thought`, `praise`, `nitpick`; never answer these for the author.
   Propose the grouping and its order, and let the author adjust them before the walk.
6. **Walk topic by topic, one comment at a time** (file order inside a topic).
   Open each topic with the shared question and a recommendation, settle it, then go through its comments: quote each with `path:line` and label, propose the change (or a one-line note for judgment calls), wait for the answer.
   A comment is never answered implicitly by its topic.
   Right after each answer, write the decision in the **ledger**, `.claude/triage/pr-<n>.md` (untracked): one line per thread with the comment id, `path:line`, the decision (apply / apply differently / skip / leave open) and the exact change.
   Decisions that aren't edits (follow-ups, other tasks) go in a section of their own.
   The ledger, not the conversation, is the source for the next steps: a long walk can outgrow the context.
   No edits during the walk.
7. **Apply** the agreed changes from the ledger together, exactly as agreed.
   If one shouldn't be applied as written, say why and ask.
8. **Verify.** Run the repo's `package.json` scripts (see `CONTRIBUTING.md` → _Tooling_), starting with formatting. Fix and re-run until clean.
9. **Report**: `## PR #<n>: <title>`, then per applied comment `path:line — [label] gist. What was done.` Decisions without code changes get one line.
   Once the author confirms it, post it as one comment on the PR (`gh pr comment <n> --body-file <file>`): the archive of what was decided and why.
10. **Resolve, after the author confirms the report**, and never end without this step:
   `node .claude/skills/triage-pr-comments/scripts/resolve_review_threads.js <pr> <comment-id>...`
   Ids come from the gather output.
   Leave open whatever the author wants kept open.

## Edge cases

- **Never reply on a thread.** The only GitHub writes are the confirmed report as one PR comment, and resolving threads; both wait for the author to confirm the report.
- **Ledger**: delete it once the threads are resolved.
- **Outdated position** (`[outdated diff position]`): the code may still exist; check before assuming it's stale.
- **Threaded replies**: classify the root, read replies as context, don't re-ask what's answered.
- **No inline comments**: say so.
