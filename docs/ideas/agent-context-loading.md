---
status: question
area: tooling
reviewed: 2027-01-02
---

# Should agents load all of CONTRIBUTING?

`CLAUDE.md` imports `CONTRIBUTING.md` whole (`@CONTRIBUTING.md`), so every session loads the people-oriented guide.
The procedures live in skills, which load only when needed.

Keeping the import gives agents the principles for free.
Dropping it, or importing only some sections, shrinks the context, but agents would miss rules that no skill repeats.

Open: which parts of `CONTRIBUTING.md` agents need in every session, and which only when a skill points to them.

One option: move the harness rules (read the decision records first, improve as you work) from `CONTRIBUTING.md` into a skill that loads on demand.
It only makes sense once the overlap with `update-docs` is settled, since that skill already covers agent context.
Trigger: an agent changes a check, script or skill without reading the harness records, more than once.

Another option: load by file rather than by task.
A rule in `.claude/rules/` with a `paths:` filter loads when the agent reads or edits a matching file, for instance the code conventions on `src/` and `tests/`, or the record format on `docs/harness/decisions/`.
A skill still covers a whole task.
A rule is agent context: it points to the human docs and never holds a rule a person needs.
A `CLAUDE.md` per directory loads the same way, but `agent-context:check` only knows the root one and would need extending first.
It's early with one story built: the guide is still small.
Trigger: the conventions for one part of the tree outgrow what every session should load.

First step taken: the phase map and review depth went to the agent instructions, the uncertainty rating to `start-change`, and the story lifecycle to [`CONTRIBUTING.md` → _Tasks_](../../CONTRIBUTING.md#tasks), for tracked work, so the guide keeps what binds any PR and the process for tracked work.
The rest of the audit is in [the CONTRIBUTING audit idea](audit-contributing-against-contribution-rules.md).
