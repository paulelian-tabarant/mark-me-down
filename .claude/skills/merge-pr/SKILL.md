---
name: merge-pr
description: Merge a reviewed PR and clean up after it. Use only when the author asks to merge a PR.
---

# Merge a PR

Only when the author asks; `gh pr merge` prompts for approval (`.claude/settings.json`).
The squash commit takes the PR title and description, so they must be right before merging.

## Steps

1. **Check.** CI green, PR mergeable, no unresolved review threads (triage them first with `triage-pr-comments`).
   Stop and report if not.
2. **Title and description.** Rewrite them to match the final content, as `CONTRIBUTING.md` asks (Conventional Commits title, up-to-date description).
   Flag anything known-wrong, half-done or duplicated instead of merging it: `main` is the context the next rounds build on, and whatever lands there gets amplified.
3. **Merge.** `gh pr merge <n> --squash --subject "<title> (#<n>)" --body "<description>"`.
   The remote deletes the branch.
4. **Sync.** `git switch main && git pull --ff-only`.
5. **Prune.** `git fetch --prune`, then delete local branches whose remote is gone (`git branch -D`: squash merges look unmerged) and remove their worktrees (check they are clean first).
6. **Board.** Move the card to Done and link it, as `CONTRIBUTING.md` → *Tasks* asks: `gh project item-edit` (see `CLAUDE.md`).
   A draft card's notes are edited with `--id <DI_… content id> --title <title> --body <notes>`; a card that is the PR itself is already linked.

Report in one line per step that changed something.
