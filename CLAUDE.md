@README.md
@CONTRIBUTING.md

# Agent notes

- Merge with the `merge-pr` skill, and only when asked.
- Keep the PR title and description matching the branch as it changes, without asking: the squash commit takes both.
- Prune what a merge or a task leaves stale, without asking: local branches whose remote is gone, clean worktrees, your own temp files.
  Check first that nothing is uncommitted, and report what was removed.
- Durable context goes into the repo (docs, `CONTRIBUTING.md`), not agent-local memory.
- Use the repo's scripts (`package.json`) rather than ad-hoc commands.
- Wait on GitHub with events, never by polling or sleeping: `gh event listen` (its `--help` lists the events) in the background wakes you when a CI check, a review or a merge conflict happens.
  Read the PR's state once it fires, and again on a timeout, since an event can be missed.
- Task board: project 2, owner `paulelian-tabarant`.
  Its commands are in the `update-board` skill.

## Change workflow

Each phase is a skill.
This section holds the map and the rules that span phases.

```mermaid
flowchart LR
    refine["refine-story<br/><i>a card still in Todo</i>"] --> start["start-change<br/><i>card, context, proposal</i>"] --> build["build"] --> finish["finish-change<br/><i>checks, run, review</i>"] --> merge(["merge-pr<br/><i>when asked</i>"])
```

- **Card:** the lifecycle is in [`CONTRIBUTING.md` → _Tasks_](CONTRIBUTING.md#tasks).
  `start-change` moves it to In Progress; `merge-pr` moves it to Done, with its **Done in** note.
  A card still in Todo, a story or any other, gets refined first (`refine-story`): it is Ready once refined, and its notes carry what the build needs.
- **Review depth follows uncertainty.** The first code and choices set the example later agents copy, so they get the closest review.
  High means an agent review (`review-change`, in a fresh subagent) and a closer read by the author.
  A low-uncertainty docs or harness change skips the agent review: the author's read of the PR is the review.
  The rating is agreed with the author at the start, in [`start-change` → _Propose_](.claude/skills/start-change/SKILL.md).
- **The author reads the PR once it's ready,** not as a draft: the build flows into `finish-change` without stopping for the author's read.
