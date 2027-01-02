---
name: finish-change
description: "Finish a change once its implementation is done, up to its PR ready for the author's review: the decision records it proves accepted, checks, a look at the output, an agent review when it applies, then acting on its report. Use when a change is done, or when asked to finish, wrap up or get a PR ready for review."
---

# Finish a change

The phases and the rules that span them: [`CLAUDE.md` → _Change workflow_](../../../CLAUDE.md#change-workflow).
The PR's start: `start-change`.

## Steps

1. **Accept the records it proves.** A Proposed decision record this change's code proves is accepted in this PR, adjusted if building changed the decision (`record-decision`).
   Left Proposed, it ages until `decisions:check` blocks a later, unrelated PR.
2. **Checks.** The repo's checks (`package.json`) pass.
3. **Look at the output.** If the change affects it, build and run it with `run`, and say what you saw: the author judges the rendering.
4. **Agent review,** if `review-change` applies ([`CLAUDE.md` → _Change workflow_](../../../CLAUDE.md#change-workflow)).
   Run it in a fresh subagent, given the diff and the agreed rating but not this conversation, so the implementation doesn't bias the review.
5. **Act on the report.** Fix the clear issues.
   Put its choices recap and risks in the PR description, where the author reads them, and bring the rest to the author.
6. **Ready.** Mark the PR ready for review, and say so.
