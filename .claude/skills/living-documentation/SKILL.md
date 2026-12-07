---
name: living-documentation
description: Rules for writing and editing this repo's human-targeted documentation and agent context, following living documentation principles. Use this skill whenever you create, edit, review or restructure any markdown meant for people or agents here, including docs/product.md (product brief), docs/ideas.md, decision records (ADRs) in docs/decisions/, READMEs, CLAUDE.md and skill files, even for a one-line change, and whenever you record a decision, an idea or a convention.
---

# Living documentation

Documentation here follows living documentation principles (Cyrille Martraire, *Living Documentation*, 2019).
The goal: docs that stay true with minimal upkeep, because they never duplicate what already has a source of truth.

## 1. Find the single source of truth first

Before writing anything, ask where this knowledge already lives.

```mermaid
flowchart TD
    k["Knowledge to record"] --> q0{"About code or config?"}
    q0 -->|yes| q1{"Can structure or naming<br/>carry it?"}
    q1 -->|yes| restructure["Restructure / rename<br/>so it reads on its own"]
    q1 -->|"no, the syntax can't"| meta["Comment or metadata<br/>at the source<br/><i>(the exception)</i>"]
    q0 -->|no| q2{"What kind?"}
    q2 -->|"what the product does, for whom"| brief["docs/product.md"]
    q2 -->|"why something is built this way"| adr["docs/decisions/NNNN-*.md"]
    q2 -->|"not decided yet"| ideas["docs/ideas.md"]
    q2 -->|"how agents should work here"| ctx["CLAUDE.md or a skill"]
```

- Code and config files say *what* the system does. Docs hold only what they can't: product intent, the *why* behind decisions, and ideas.
- Never copy values that live in a file (versions, settings, rules, schedules). Link to the file, so updating it can't leave the doc stale.
- Prefer documentation derived from the code (or architecture as code, once relevant) over hand-written descriptions, which drift.
- For code and config, change the structure or naming first so they explain themselves (e.g. matching by file name instead of an obscure tool name).
  Add a comment or metadata (a `description` field) only when the language or syntax can't carry the information. That's the exception.
  Separate docs are for the *why* that has no natural place in the code.
- Write evergreen content: stable knowledge, not details that change with every commit.
- When something can only live outside the repo (e.g. GitHub settings), say so explicitly where it's documented.
- Every rule or fact lives in exactly one document. Others link to it. If you find a duplicate while editing, remove it and link.
- Don't create dependencies between files that don't need each other.
  Link only when the reader needs the target to understand or act, not for navigation or completeness.
  Pointers, indexes and cross-references are things to keep in sync: each one is a future way for docs to drift.

## 2. Write for a human reader

The reader wasn't in the conversation. Often it's the author, six months later, with little time.

- **Show before telling.** A table, diagram or short example beats a paragraph whenever the reader would otherwise have to imagine something. Prose is for reasoning and nuance.
- **Short.** If a document takes more than about 5 minutes to read, split it.
- **Explain why**, not only what.
- **No machine phrasing**: no SHALL/MUST requirement syntax, no test scenarios, no instructions aimed at tools.
- **Open stays open.** Mark undecided points as open questions. Never settle them quietly, and label your own suggestions as proposals until the author confirms them.
- **Examples** use real content when possible, and are labelled illustrative when they hint at something undecided (syntax, formats).
- **Visual outlines stay structural** (boxes, order, placement), never styled. The author owns the look of the product.

## 3. Use GitHub's rendering

These files are read on GitHub, so use what it renders:

| Feature | Use for |
| --- | --- |
| `> [!IMPORTANT]` | Document status (draft, accepted…) |
| `> [!TIP]` starting with **Proposal:** | Unconfirmed suggestions |
| `> [!NOTE]` | Side remarks |
| `<details><summary>…</summary>` | Folding long examples so the main text reads on its own (blank lines around the inner markdown) |
| Mermaid | Structure or flow that's clearer drawn than written |
| Tables | Comparisons, options, "what lives where" |
| ✅ ⚠️ ❓ 💡 | Quick status markers in lists |

Skip decorative visuals: no gantt without real dates, no charts with invented numbers.

## 4. Keep raw files readable

- One sentence per line. Raw files read well, and diffs and review comments point at single sentences.
- Break a long sentence at a natural pause (after a comma, before a clause). Indent continuation lines in lists.
- Run `pnpm format` before committing. CI checks formatting on every PR.

## 5. Document-specific conventions

### Product brief (`docs/product.md`)

- Behaviour and experience, never technology.
- Sections: the problem, who it's for, at a glance, what it does (main uses as short stories), what the content looks like, MVP, out of scope, open questions.

### Decision records (`docs/decisions/NNNN-short-title.md`)

- One decision per file, about one page. Numbered file names make the folder itself the index; don't maintain a separate one.
- Status: proposed → accepted → superseded (link to the replacement). Accepted records are never rewritten; a new record supersedes them.
- Include a "what lives where" table linking to the files that implement the decision, instead of restating their content.

Skeleton:

```markdown
# NNNN. Decision title

> [!IMPORTANT]
> **Proposed** · YYYY-MM-DD

## Context
What forces a decision here.

## Options considered
| Option | … criteria … | Verdict |

## Decision
What we chose and the main reason. "What lives where" table.

## Consequences
- ✅ what gets easier
- ⚠️ what gets harder or needs watching
```

### Ideas (`docs/ideas.md`)

- For anything worth keeping that isn't decided: ideas, directions, open technical questions.
- Each entry has a status: 💡 idea, ❓ open question, ✅ decided (kept briefly, with a link to where it was decided).
- Nothing there is a decision. When an entry is decided, move the substance to the brief or a decision record and link to it.

### Agent context (`CLAUDE.md`, skills)

- Same single-source rule: a convention lives in one place. `CLAUDE.md` holds always-relevant working rules; topic-specific rules belong in a skill that `CLAUDE.md` points to.
- Personal preferences of the author that apply across projects belong in their user-level `~/.claude/CLAUDE.md`, not here.
- Keep it short: everything in `CLAUDE.md` costs context in every session.
