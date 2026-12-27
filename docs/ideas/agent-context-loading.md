---
status: question
area: tooling
reviewed: 2026-12-27
---

# Should agents load all of CONTRIBUTING?

`CLAUDE.md` imports `CONTRIBUTING.md` whole (`@CONTRIBUTING.md`), so every session loads the people-oriented guide.
The procedures live in skills, which load only when needed.

Keeping the import gives agents the principles for free.
Dropping it, or importing only some sections, shrinks the context, but agents would miss rules that no skill repeats.

Open: which parts of `CONTRIBUTING.md` agents need in every session, and which only when a skill points to them.
