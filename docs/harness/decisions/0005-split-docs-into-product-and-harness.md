# 0005. Split the docs into product and harness

> [!IMPORTANT]
> **Proposed** · 2026-12-27

## Context

The docs mix two kinds of knowledge: what the product is and does, and how the repo is worked on by the author and by agents.
Both sat in one `docs/` with one decision log, so a harness choice (how checks run, how ideas are kept) read like a product one, and the decision tree asked "product or harness?" at every step.
Harness decisions were also never recorded, though they were being quoted in conversations.

## Options considered

| Option                                                     | Product and harness told apart | Where a harness record goes | Verdict   |
| ---------------------------------------------------------- | :----------------------------: | --------------------------- | --------- |
| One `docs/`, a `Subject:` line in each record              |            by text             | the same log as product     | mixes     |
| Two logs, one per folder: `docs/product/`, `docs/harness/` |           by folder            | `docs/harness/decisions/`   | ✅ chosen |

Ideas stay in one `docs/ideas/`, each tagged by `area`: an idea is not yet either kind, and one folder keeps one triage.

## Decision

Knowledge is split into two folders, each with its glossary and its decision log:

```
docs/product/    brief, glossary, epics, decisions (product)
docs/harness/    glossary, decisions (harness)
docs/ideas/      ideas, tagged by area
```

Each log numbers its own records.
The folder answers the "product or harness?" question, so records no longer open with a `Subject:` line.

## Consequences

- ✅ The folder says what a record is about, before reading it.
- ✅ Harness choices get a home, and the checks read both logs.
- ⚠️ Links and paths change in every doc and skill that names them.
- ⚠️ A decision that touches both kinds needs a record in each log, or one in the harness log that cites the product one.
