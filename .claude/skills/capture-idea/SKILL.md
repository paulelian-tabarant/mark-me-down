---
name: capture-idea
description: Capture a thought that isn't for now as a file in docs/ideas/, or triage the existing ideas (keep, promote, delete). Use when a thought comes up during work and doesn't belong to the current story, or when ideas are triaged in a PR.
---

# Capture an idea

What goes where: [`CONTRIBUTING.md` → _Where to record something_](../../../CONTRIBUTING.md#where-to-record-something).
This skill is the procedure.
Most ideas won't survive: that's expected.

## Steps

1. **Capture.** One file per idea, `kebab-case.md`, in `docs/ideas/`.
   Frontmatter: `status` (`idea` or `question`), `area` (`architecture`, `product` or `tooling`), `reviewed` (today).
   Then a title and a few lines: the thought, why it matters, what's open.
2. **Triage** as part of the PR that's open.
   For each related idea, the author decides:
   - **keep**: bump `reviewed`;
   - **promote**: into the brief or a decision record, then delete the file;
   - **delete**.
3. **Check.** `pnpm ideas:check` fails while an idea goes untriaged for too many merged PRs.
   Valid values and the limit live in `scripts/lib/ideas.js`.
4. **Prune** by hand only: `pnpm ideas:prune` deletes the ideas over the limit.
   Deleting doesn't promote: promote or keep what's worth it first.
