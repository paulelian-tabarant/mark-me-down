---
name: record-decision
description: Write a decision record in docs/decisions/ and follow its lifecycle, from Proposed to Accepted or Superseded. Use when a costly-to-reverse choice is taken, or when a record is proposed, accepted or superseded.
---

# Record a decision

What goes where: `CONTRIBUTING.md` → _Where to record something_. Writing rules: `document`.
A decision is costly to reverse and worth explaining. A cheap choice goes in the plan, not here.

## Steps

1. **Approval.** Get the author's explicit approval before writing. A leaning or an "ok" isn't a decision: ask whether it's decided.
2. **Write.** Take the next number. File `NNNN-kebab-title.md`, shaped like the existing records in `docs/decisions/`: title, status line, Context, Options considered (a table), Decision, Consequences.
   The status line is `> **Proposed** · <date>`, in a `> [!IMPORTANT]` box.
   The Context names its subject, so one log serves both and a reader sees what the choice shapes:
   - **product**: the app and what it needs to exist, dependencies included (0001 is product);
   - **harness**, as `docs/glossary.md` defines it: steering (context) and guardrails (checks).
3. **Propose on a docs branch.** A record is Proposed from the moment it's taken.
4. **Accept in the PR whose code proves it.** Change the status to **Accepted**, adjusted if building changed the decision.
5. **Never rewrite an accepted record.** A new one supersedes it.
6. **Ideas it replaces.** Promote them to the record and delete their files (`capture-idea`).
7. **Check.** `pnpm decisions:check` fails while a record stays Proposed for too many merged PRs. The limit lives in `scripts/lib/decisions.js`.
