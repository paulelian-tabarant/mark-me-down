---
name: triage-pr-comments
description: Triage inline review comments on an open PR with Conventional Comments labels, settle them with the author by topic and tier, apply what's agreed, then resolve the threads. Use when asked to address, go through or triage PR review feedback.
---

# PR comments triage

Classify a PR's inline review comments, settle them with the author, then change code.
Never act on a comment before the author has agreed what it means.
The author's attention goes to what needs a judgment: the obvious is proposed in batch, and a topic is decided once for all its comments.

## Steps

1. **Fetch.** `node .claude/skills/triage-pr-comments/scripts/gather_pr_comments.js [ref]` lists unresolved inline comments of the PR the user names, or of the current branch's open PR.
2. **Research before asking.** Check every fact the comments depend on: the docs, the repo's state, external state (a dashboard, CI, a tool's docs).
   Don't put to the author a question you can answer.
3. **Classify** each with a Conventional Comments label: `praise`, `nitpick` (`nit:`), `suggestion`, `issue`, `todo`, `question`, `thought`, `chore`.
   Infer unlabeled ones: asks to justify → `question`; proposes an alternative → `suggestion`; states a defect → `issue`; "not for this PR" → `thought`.
   `(blocking)` always makes a comment actionable.
4. **Group by topic.** Comments asking the same underlying question, even from different files, form one topic; the rest go in a "standalone" group.
   Order the topics so that the one whose answer decides the others' edits comes first, the open-ended ones last.
5. **Sort into tiers**, for each comment:
   - **Obvious**: the author's own `suggestion` blocks; factual questions answered in step 2; a line that duplicates a source of truth (it goes, the source stays); a comment that needs no change (answer it, skip it).
   - **Topic decision**: a shared question that settles several comments.
     It has one recommendation; each comment it settles gets its exact change.
   - **Reconciliation**: a conflict with a decision record or a principle, a hard-to-reverse or cross-cutting change, or two valid options.
6. **Present one message per tier.**
   - **Obvious**: one batch, with each item's exact change.
     The author says go, or vetoes items.
   - **Topic decision**: the shared question and its recommendation, then each comment it settles as `path:line [label]` with its exact change.
     The author approves the list or names the comments that differ.
     A comment is never settled implicitly by its topic: it appears in the list.
   - **Reconciliation**: one comment at a time, quoted with `path:line` and label, with the options.
     Wait for each answer.
     Stop at each message.
     Nothing is changed during the triage.
7. **Record** each decision in the **ledger**, `.claude/triage/pr-<n>.md` (untracked), right after it's given: one line per thread with the comment id, `path:line`, the decision (apply / apply differently / skip / leave open) and the exact change.
   Decisions that aren't edits (follow-ups, other tasks) go in a section of their own.
   The ledger, not the conversation, is the source for the next steps: a long triage can outgrow the context.
8. **Apply** the ledger's changes together, exactly as agreed.
   If one shouldn't be applied as written, say why and ask.
   Then run the repo's checks ([`CONTRIBUTING.md` → _Tooling_](../../../CONTRIBUTING.md#tooling)) until clean.
9. **Report**: `## PR #<n>: <title>`, then per applied comment `path:line — [label] gist. What was done.` Decisions without code changes get one line.
   Post it as one comment on the PR (`gh pr comment <n> --body-file <file>`), without waiting for confirmation: the archive of what was decided and why.
10. **Resolve** the threads, also without waiting:
    `node .claude/skills/triage-pr-comments/scripts/resolve_review_threads.js <pr> <comment-id>...`
    Ids come from the gather output. Leave open whatever the author asked to keep open during the triage.
    Then delete the ledger.

## Edge cases

- **Never reply to a thread on GitHub.** The report comment and resolving the threads are the only GitHub writes, done once the changes are applied and the checks pass.
- **Outdated position** (`[outdated diff position]`): the code may still exist; check before assuming it's stale.
- **Threaded replies**: classify the root, read replies as context, don't re-ask what's answered.
- **No inline comments**: say so.
