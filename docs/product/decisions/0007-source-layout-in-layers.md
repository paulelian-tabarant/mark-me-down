# 0007. Source layout in layers

> [!IMPORTANT]
> **Proposed** · 2026-12-28

## Context

The first code sets the shape every later file will copy.
[Decision 0001](0001-separate-parsing-from-rendering.md) splits the parser from the renderers, and the PDF renderer will join the web one later.
The folders should make that split visible, and let a lint rule enforce it.

## Options considered

| Option                                         | Changing one content section     | The parser/renderer split                      | A PDF renderer later                              | Verdict                                      |
| ---------------------------------------------- | -------------------------------- | ---------------------------------------------- | ------------------------------------------------- | -------------------------------------------- |
| **Layers, by role** (parser, web, build)       | Touches the parser, data and web | ✅ A folder rule: `web/` never reads `parser/` | ✅ A `pdf/` folder beside `web/`, any engine      | ✅ chosen                                    |
| Slices, by content section (identity, skills…) | ✅ One folder                    | ⚠️ A file-role rule, easier to slip            | ❌ No obvious place, a non-JSX engine doesn't fit | focus on a section, at the cost of the split |

## Decision

The source is organised by role.

```
src/
  resume.ts     typed data: what the parser produces and the renderers read
  parser/       the only code that reads markdown
  web/          the web renderer, in JSX
  build/        joins parser and renderer, and runs the build
tests/
  acceptance/   the scenarios of a story
  support/      steps and fixtures the tests share
```

A PDF renderer would sit in `pdf/`, beside `web/`.
`web/` never imports from `parser/`: [a lint rule](../../harness/decisions/0006-biome-lints-and-formats-code.md) enforces it.

## Consequences

- ✅ The split of 0001 is visible in the folders and checked by tooling.
- ✅ A second renderer has an obvious place.
- ⚠️ Changing one content section touches three folders.
- ⚠️ `resume.ts` grows with the content: it's split once its size asks for it, not before.
