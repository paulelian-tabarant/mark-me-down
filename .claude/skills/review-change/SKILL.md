---
name: review-change
description: "Diagnose a change with the lenses that fit its kind and uncertainty, changing nothing. Use for a finished code change, or any change rated high uncertainty, or when asked to review a branch. Skip it for a low-uncertainty docs or harness change: the author's read of the PR is the review."
---

# Review a change

The author's attention goes to what an agent can't judge.
This review clears the rest first, with only the lenses the change needs.
A review only diagnoses: it changes nothing, and whoever asked for it decides what to do with the report.
What a tool checks stays in the tool: the repo's checks (`package.json`) aren't repeated here.

## Steps

1. **Inputs.** The diff (`git diff main...` unless one is given) and the uncertainty rating agreed for the change, if there is one.
2. **Check the rating** against the signals in [`start-change` → _Propose_](../start-change/SKILL.md), and say if they call for a higher one, and why.
3. **Run the lenses** whose _When_ matches.
4. **Report.** The rating, the choices recap, then at most a handful of findings, most important first, as `path:line [label] what and why`, with the labels of `triage-pr-comments`.
   No finding is a valid result: say so.

## Lenses

| Lens           | Looks for                                                                                                                                                                                                                                                      | When                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Choices**    | What the change decided that the plan didn't (dependency, coupling, structure, schema, a concept's name), one line each. Add a **Risk** with its reason when a choice could be costly to change later, or lacks a decision record. The author keeps or steers. | Always                                       |
| **Behaviour**  | Each execution path traced with missing, empty and malformed input: handled, or failing loudly with a clear message. Crucial behaviour covered by a test ([`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks)).                                      | Code                                         |
| **Intent**     | Names say what things do. Code and tests follow [`CONTRIBUTING.md` → _Writing code and tests_](../../../CONTRIBUTING.md#writing-code-and-tests).                                                                                                               | Code, tests                                  |
| **Simplicity** | Duplication, abstractions with one user, files or directories grown without structure, code that could say the same more simply. Clarity before optimization.                                                                                                  | Code                                         |
| **Runtime**    | No I/O or parsing in a loop when one call does, no repeated work on the same input. `security-review` for workflows, dependencies and scripts.                                                                                                                 | I/O, loops, workflows, dependencies, scripts |
| **Docs**       | What the change touches is still true, with one source per fact (`update-docs`). The PR title and description match the branch.                                                                                                                                | A change that can make a doc stale           |
