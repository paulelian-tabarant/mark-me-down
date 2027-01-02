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

## Change workflow

Each phase is a skill.
This section holds the map and the rules that span phases.

```mermaid
flowchart LR
    start["start-change<br/><i>card, context, proposal</i>"] --> build["build"] --> finish["finish-change<br/><i>checks, run, review</i>"] --> merge(["merge-pr<br/><i>when asked</i>"])
```

- **Card:** Todo → Ready → In Progress → Done.
  `start-change` moves it to In Progress; `merge-pr` moves it to Done, with its **Done in** note.
  A story is **Ready** only once it's refined: a story still in Todo gets refined first (`refine-story`).
- **Uncertainty:** the change is rated when it's proposed, and the author agrees the rating.
  High if the change is the first of its kind (a layer, directory, dependency or test type), or takes or changes a decision record; low otherwise.
  These signals are a first definition, refined after the first reviews.
- **Review depth follows uncertainty.** The first code and choices set the example later agents copy, so they get the closest review.
  High means an agent review (`review-change`, in a fresh subagent) and a closer read by the author.
  A low-uncertainty docs or harness change skips the agent review: the author's read of the PR is the review.
  The author has the last word on the rating.
