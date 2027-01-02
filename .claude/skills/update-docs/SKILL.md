---
name: update-docs
description: Procedure for writing or editing this repo's documentation and agent context (brief, contribution guide, decision records, ideas, agent instructions, skills) without duplicating sources of truth. Use whenever you write, edit, review or restructure markdown meant for people or agents here, even for a one-line change.
---

# Document this project

The rules are in [`CONTRIBUTING.md` → _Documentation_](../../../CONTRIBUTING.md#documentation) and [_Principles_](../../../CONTRIBUTING.md#principles).
This skill says how to apply them, and it points to the skills for decision records and ideas.

Living documentation (Cyrille Martraire, _Living Documentation_, 2019) is the reference for the principles behind them.
The ones this repo applies:

- **One source per fact.** A doc that copies a value goes stale; it links to the file that holds it.
- **A rule a tool can check belongs in the tool.** A sentence that restates a check drifts from it.
- **Say the why first.** A reader who wasn't in the conversation needs the reason before the rule.

## Steps

1. **Place it.** Follow the questions and the decision tree in [`CONTRIBUTING.md` → _Where to record something_](../../../CONTRIBUTING.md#where-to-record-something).
   For code or config, try restructuring or renaming before writing anything.
2. **Check it isn't already somewhere.** Search the repo (`rg`) for the fact or rule you're about to write.
   If it exists, link to it or move it; never keep two copies.
   Anything that changes faster than the doc is a copy too: a version, a tool's output, code, a count, a list of current members.
   Name the claim and link its source, so the doc doesn't go stale at the next change.
3. **Shape it like its siblings.** A new file of a kind that exists (a decision record of either log, an idea, a skill) follows one or two of them: sections, frontmatter, length.
   The existing files are the template, so none is written down to drift.
4. **Question every link you add.** Keep it only if the reader needs the target to understand or act.
5. **Deterministic rule?** If what you're about to write could be checked by a tool (format, structure), propose a linter or CI check instead of a sentence.
   Likewise for a fact a tool could derive from the code: propose generating it instead of writing it.
6. **Mark what isn't decided.** Your suggestions are proposals until the author confirms; open points stay open.
7. **Decision records and ideas**: use `record-decision` and `capture-idea`.
   A skill names another skill only to invoke it whole, never to point at a step inside it.
8. **Format** with the repo's script (`pnpm format`) before committing.
