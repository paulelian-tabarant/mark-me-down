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
6. **Board.** Move the story to Done, as the story lifecycle in [`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks) asks, with `update-board`.
   End its notes with `**Done in:** [#<PR>](<PR url>) (<merge commit>)`.

Report in one line per step that changed something.
