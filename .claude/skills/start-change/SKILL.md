---
name: start-change
description: Start a change, from a board card (a story or task) or without one, up to its first pushed commit. Use when asked to pick up, start or work on a card, a story or any task.
---

# Start a change

The phases and the rules that span them: [`CLAUDE.md` → _Change workflow_](../../../CLAUDE.md#change-workflow).
The board: `update-board`.
The process: [`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks).
When the change is done, `finish-change` takes it to ready for review.

## Steps

1. **Card, if there is one.** Find it on the board (`update-board`).
   A story still in Todo isn't refined: refine it with the author first, see `refine-story`.
   Then move it to In Progress and read its notes.
   Work without a card skips this step.
2. **Context.** Start from the story's notes, which carry what refinement read and settled.
   Read beyond them only what the change touches: the glossary for the words to use, and decision records.
3. **Ideas.** List `docs/ideas/` (title, area) and show the author the ones related to the change.
   For each, the author decides: bump `reviewed`, promote, delete, or ignore (`capture-idea`).
   Triage is part of this change's PR.
4. **Where.** Ask the author: a worktree (isolated, parallel sessions) or a plain branch.
   Name the branch after the change type (`docs/…`, `feat/…`, see [`CONTRIBUTING.md` → _Workflow_](../../../CONTRIBUTING.md#workflow)).
   Keep the change single-purpose.
   A small harness or docs improvement noticed on the way may ride along, as [`CONTRIBUTING.md` → _Principles_](../../../CONTRIBUTING.md#principles) allows; anything bigger is its own change.
   In a new worktree, run `pnpm install`.
5. **Expiries.** On the new branch, run `git fetch`, then `pnpm decisions:check` and `pnpm ideas:check`.
   Off `main`, they count this PR's own merge, so whatever fails expires with this PR: the author settles it before building, in this PR.
   Ask one question per idea (keep, promote, delete: `capture-idea`) or record (accept, supersede, re-date: `record-decision`), with the recommended option first.
6. **Propose.** Draft and label your suggestions as proposals, and rate the uncertainty (high or low) for the author to agree; stop for the author's decision before changing the repo or the board.
   There are no fixed signals yet: the rating is a judgment made together, at the start, on how likely the change is to be wrong or to set an example later ones copy.
   The author has the last word on it.
   The rating sets the review depth ([`CLAUDE.md` → _Change workflow_](../../../CLAUDE.md#change-workflow)).
7. **Draft PR.** With the first pushed commit, open a draft PR, so the work in progress can be followed on GitHub; push each finished change right away.
