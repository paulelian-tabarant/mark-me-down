# 0006. Biome lints and formats code

> [!IMPORTANT]
> **Superseded by [0008](0008-dependency-cruiser-checks-the-architecture.md)** · 2027-01-02

## Context

The first TypeScript and JSX arrive with the first page ([product decision 0002](../../product/decisions/0002-typescript-and-jsx.md)).
Code needs a linter for what the compiler doesn't catch, a formatter, and a way to keep the [layout's boundaries](../../product/decisions/0007-source-layout-in-layers.md) from eroding.
Prettier and textlint already check the markdown.

## Options considered

| Option                              | Tools and configs for code | Format | Architecture boundaries              | Verdict                                             |
| ----------------------------------- | :------------------------: | :----: | ------------------------------------ | --------------------------------------------------- |
| tsc only, Prettier for format       |             2              |   ✓    | ✗                                    | no lint                                             |
| ESLint, typescript-eslint, Prettier |             3              |   ✓    | Rules per folder, or a plugin        | the widest rule ecosystem, the most to keep in sync |
| **Biome**                           |           **1**            |   ✓    | Rules per folder that forbid imports | ✅ chosen                                           |

Biome's boundary rules match the import text, not the file it resolves to: a relative path can slip past them.
A tool that reads the resolved graph, such as dependency-cruiser, checks more, and can draw the graph, at the cost of one more tool.

## Decision

Biome lints and formats the code.
Prettier and textlint stay for the markdown: each tool keeps its file types.
Architecture boundaries are lint rules per folder, and each rule's message names the decision record that sets it.
`lint` is a `package.json` script, run by CI ([0002](0002-every-check-is-a-package-json-script.md)).

> [!TIP]
> **Proposal:** move to a tool that reads the resolved graph once boundary rules multiply, or when a generated diagram of the dependencies is worth having.

## Consequences

- ✅ One tool and one config for code.
- ✅ A boundary is checked in CI and explained where it fires.
- ⚠️ Two formatters in the repo, split by file type.
- ⚠️ Fewer rules and plugins than ESLint.
- ⚠️ A boundary imported through a relative path can slip past the rule: code imports across folders by a stable name instead.
