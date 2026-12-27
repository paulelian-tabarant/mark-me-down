@README.md
@CONTRIBUTING.md

# Agent notes

- Merge with the `merge-pr` skill, and only when asked.
- Keep the PR title and description matching the branch as it changes, without asking: the squash commit takes both.
- Prune what a merge or a task leaves stale, without asking: local branches whose remote is gone, clean worktrees, your own temp files.
  Check first that nothing is uncommitted, and report what was removed.
- Durable context goes into the repo (docs, `CONTRIBUTING.md`), not agent-local memory.
- Use the repo's scripts (`package.json`) rather than ad-hoc commands.
- Task board: project 2, owner `paulelian-tabarant`.
  Its commands are in the `update-board` skill.
