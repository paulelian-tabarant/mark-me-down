---
name: living-documentation
description: Procedure for creating or editing this repo's human-targeted documentation and agent context without duplicating sources of truth. Use this skill whenever you write, edit, review or restructure markdown meant for people or agents here (README, CONTRIBUTING, docs/product.md, docs/ideas.md, decision records in docs/decisions/, CLAUDE.md, skills), even for a one-line change, and whenever you record a decision, an idea or a convention.
---

# Living documentation: procedure

The rules are in `CONTRIBUTING.md` → *Documentation* and *Principles*. This skill only says how to apply them.

1. **Place it.** Follow the decision tree in `CONTRIBUTING.md`.
   For code or config, try restructuring or renaming before writing anything.
2. **Check it isn't already somewhere.** Search the repo (`grep -rn`) for the fact or rule you're about to write.
   If it exists, link to it or move it; never keep two copies.
3. **Question every link you add.** Keep it only if the reader needs the target to understand or act.
4. **Deterministic rule?** If what you're about to write could be checked by a tool (format, structure), propose a linter or CI check instead of a sentence.
5. **Mark what isn't decided.** Your suggestions are proposals until the author confirms; open points stay open.
6. **Agent-only content** (how agents should act here) goes in `CLAUDE.md` or a skill.
   The author's personal preferences across projects go in their user-level `~/.claude/CLAUDE.md`, not in the repo.
7. **Format** with the repo's script (`pnpm format`) before committing.
