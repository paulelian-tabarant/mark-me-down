---
name: start-increment
description: Start work on a board card (a story or task) up to its first pushed commit. Use when asked to pick up, start or work on a card or story.
---

# Start an increment

The board and its conventions: `CONTRIBUTING.md` → _Tasks_; commands in `CLAUDE.md`.

## Steps

1. **Card.** Find it on the board, move it to In Progress, read its notes.
   A story still in Todo isn't refined: refine it with the author first.
2. **Context.** Read what the card touches: the brief's epic, the glossary for the words to use, related ideas and decision records.
3. **Where.** Ask the author: a worktree (isolated, parallel sessions) or a plain branch.
   Name the branch after the change type (`docs/…`, `feat/…`, see `CONTRIBUTING.md` → _Workflow_).
   In a new worktree, run `pnpm install`.
4. **Propose.** Draft and label your suggestions as proposals; stop for the author's decision before changing the repo or the board.
5. **Ship.** Open a draft PR with the first pushed commit, push each finished change right away, and say when it's ready for review.
