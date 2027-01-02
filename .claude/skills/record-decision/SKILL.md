---
name: record-decision
description: Write a decision record in docs/product/decisions/ or docs/harness/decisions/ and follow its lifecycle, from Proposed to Accepted or Superseded. Use when a choice is taken that is costly to reverse or shapes later choices, and is worth explaining, or when a record is proposed, accepted or superseded.
---

# Record a decision

What goes where: [`CONTRIBUTING.md` → _Where to record something_](../../../CONTRIBUTING.md#where-to-record-something).
Writing rules: `update-docs`.
A decision gets a record when both hold:

1. **It matters beyond its own code:** it's costly to reverse, or it shapes later choices (structure, dependencies, interfaces).
2. **It's worth explaining:** real alternatives were weighed and the code can't show why.

Otherwise the why goes in the PR description or the plan, not here.

## Steps

1. **Approval.** Get the author's explicit approval before writing.
   A leaning or an "ok" isn't a decision: ask whether it's decided.
2. **Write.** Take the next number.
   File `NNNN-kebab-title.md` in the log of its kind (`docs/product/decisions/` or `docs/harness/decisions/`), shaped like the records there: title, status line, Context, Options considered (a table), Decision, Consequences.
   The status line is `> **Proposed** · <date>`, in a `> [!IMPORTANT]` box.
   Pick the log by the question _product or harness?_ ([`CONTRIBUTING.md` → _Where to record something_](../../../CONTRIBUTING.md#where-to-record-something)): the folder says which.
3. **Propose.** A record is Proposed from the moment it's taken, on a docs branch, or with the feature it serves.
   A docs branch pays off when the feature's PR is big: the decision is read on its own, and the code is reviewed against it.
   A record written after the fact, for a choice `main` already proves, starts **Accepted**, dated the day that choice merged.
4. **Accept in the PR whose code proves it.** Change the status to **Accepted**, adjusted if building changed the decision.
5. **Never rewrite an accepted record.** A new one supersedes it.
6. **Ideas it replaces.** Promote them to the record and delete their files (`capture-idea`).
7. **Check.** `pnpm decisions:check` fails while a record stays Proposed for too many merged PRs.
   The limit lives in `scripts/lib/decisions.js`.
