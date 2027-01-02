---
name: review-change
description: Review a finished change before it's marked ready for the author's review, with the lenses that fit its kind and uncertainty. Use when an implementation is done and before saying a PR is ready, or when asked to review a branch.
---

# Review a change

The author's attention goes to what an agent can't judge.
This review clears the rest first, with only the lenses the change needs.
What a tool checks stays in the tool: the repo's checks (`package.json`) run clean before the review, and the review doesn't repeat them.

## Steps

1. **Run it.** If the change affects the output, build it and look at it with `run`, and say what you saw.
   The author judges the rendering.
2. **Pass on the rating.** Hand the reviewer the uncertainty rating agreed when the change was proposed (`start-change`).
3. **Review in a fresh context.** A subagent gets the diff (`git diff main...`), the rating from step 2, and the sources of the lenses below, not this conversation.
   It first checks the rating: it raises it if the change is the first of its kind (a layer, directory, dependency or test type), or takes or changes a decision record.
   The author has the last word, and high uncertainty means the author reads the change more closely.
   These signals are a first definition: refine them after the first reviews.
   Then it runs only the lenses whose _When_ matches.
4. **Report.** The rating, the choices recap, then at most a handful of findings, most important first, as `path:line [label] what and why`, with the labels of `triage-pr-comments`.
   No finding is a valid result: say so.

## Lenses

| Lens           | Looks for                                                                                                                                                                                                                                                      | When                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Choices**    | What the change decided that the plan didn't (dependency, coupling, structure, schema, a concept's name), one line each. Add a **Risk** with its reason when a choice could be costly to change later, or lacks a decision record. The author keeps or steers. | Always                                                       |
| **Behaviour**  | Each execution path traced with missing, empty and malformed input: handled, or failing loudly with a clear message. Crucial behaviour covered by a test (`CONTRIBUTING.md` → _Tasks_).                                                                        | Code                                                         |
| **Intent**     | Names say what things do. Code and tests follow `CONTRIBUTING.md` → _Writing code and tests_.                                                                                                                                                                  | Code, tests                                                  |
| **Simplicity** | `simplify` first, then duplication, abstractions with one user, files or directories grown without structure. Clarity before optimization.                                                                                                                     | Code                                                         |
| **Runtime**    | No I/O or parsing in a loop when one call does, no repeated work on the same input. `security-review` for workflows, dependencies and scripts.                                                                                                                 | I/O, loops, workflows, dependencies, scripts                 |
| **Docs**       | What the change touches is still true, with one source per fact (`update-docs`). The PR title and description match the branch.                                                                                                                                | A change that can make a doc stale, docs and harness changes |
