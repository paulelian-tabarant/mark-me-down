---
name: start-change
description: Start a change, from a board card (a story or task) or without one, up to its first pushed commit. Use when asked to pick up, start or work on a card, a story or any task.
---

# Start a change

The board: `update-board`. The process: `CONTRIBUTING.md` → _Tasks_.

## Card lifecycle

```
Todo ──► Ready ──► In Progress ──► Done
 │         │
 │         └─ refined: enough to pick it up from scratch (refine-story)
 └─ a title and a few lines of intent
```

- **In Progress** when work starts. **Done** once the PR is merged, with the notes ending in `**Done in:** [#<PR>](<PR url>) (<merge commit>)`.
- **Ready** only once the card is refined.

## Steps

1. **Card, if there is one.** Find it on the board (`update-board`), move it to In Progress, read its notes.
   A story still in Todo isn't refined: refine it with the author first, see `refine-story`.
   Work without a card skips this step and the card lifecycle above.
2. **Context.** Read what the change touches: the epic if there is a card, the glossary for the words to use, and decision records.
3. **Ideas.** List `docs/ideas/` (title, area) and show the author the ones related to the change.
   For each, the author decides: bump `reviewed`, promote, delete, or ignore (`capture-idea`).
   Triage is part of this change's PR.
4. **Where.** Ask the author: a worktree (isolated, parallel sessions) or a plain branch.
   Name the branch after the change type (`docs/…`, `feat/…`, see `CONTRIBUTING.md` → _Workflow_).
   Keep the change single-purpose.
   A small harness or docs improvement noticed on the way may ride along, as `CONTRIBUTING.md` → _Principles_ allows; anything bigger is its own change.
   In a new worktree, run `pnpm install`.
5. **Propose.** Draft and label your suggestions as proposals, with the uncertainty rating (low or high) for the author to agree; stop for the author's decision before changing the repo or the board.
6. **Ship.** Open a draft PR with the first pushed commit and push each finished change right away.
   When the change is done, run `review-change` if it applies, then mark the PR ready for review.
