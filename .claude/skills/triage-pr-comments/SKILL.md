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
4. **Post the whole classification first**, then stop before the walk:

   ```markdown
   Actionable: `path:line` [suggestion] gist · …
   Needs judgment: `path:line` [question] gist · …
   ```

   Actionable: `issue`, `suggestion`, `todo`, `chore`, anything blocking.
   Needs judgment: `question`, `thought`, `praise`, `nitpick`; never answer these for the author.
5. **Walk one comment at a time, in file order.** Quote it with `path:line` and label, propose the change (or a one-line note for judgment calls), wait for the answer.
   Record the decision (apply / apply differently / skip / leave open).
   No edits during the walk.
6. **Apply** the agreed changes together, exactly as agreed.
   If one shouldn't be applied as written, say why and ask.
7. **Verify.** Run the repo's `package.json` scripts (see `CONTRIBUTING.md` → _Tooling_), starting with formatting. Fix and re-run until clean.
8. **Report**: `## PR #<n>: <title>`, then per applied comment `path:line — [label] gist. What was done.` Decisions without code changes get one line.
9. **Resolve, after the author confirms the report**, and never end without this step:
   `node .claude/skills/triage-pr-comments/scripts/resolve_review_threads.js <pr> <comment-id>...`
   Ids come from the gather output.
   Leave open whatever the author wants kept open.

## Edge cases

- **Never reply on GitHub**, and never resolve before confirmation: resolving is the only GitHub write.
- **Outdated position** (`[outdated diff position]`): the code may still exist; check before assuming it's stale.
- **Threaded replies**: classify the root, read replies as context, don't re-ask what's answered.
- **No inline comments**: say so.
