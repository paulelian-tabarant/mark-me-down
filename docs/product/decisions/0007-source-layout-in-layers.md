# 0007. Source layout in layers

> [!IMPORTANT]
> **Superseded by [0008](0008-source-layout-with-entry-points-in-cli.md)** · 2027-01-02

## Context

The first code sets the shape every later file will copy.
[Decision 0001](0001-separate-parsing-from-rendering.md) splits the parser from the renderers, and the PDF renderer will join the web one later.
The folders should make that split visible, and let a lint rule enforce it.

## Options considered

| Option                                           | Changing one content section          | The parser/renderer split                           | A PDF renderer later                              | Verdict                                      |
| ------------------------------------------------ | ------------------------------------- | --------------------------------------------------- | ------------------------------------------------- | -------------------------------------------- |
| **Layers, by role** (parser, renderer, commands) | Touches the parser, data and renderer | ✅ A folder rule: `renderer/` never reads `parser/` | ✅ `renderer/` splits by target, any engine       | ✅ chosen                                    |
| Slices, by content section (identity, skills…)   | ✅ One folder                         | ⚠️ A file-role rule, easier to slip                 | ❌ No obvious place, a non-JSX engine doesn't fit | focus on a section, at the cost of the split |

## Decision

The source is organised by role.
`parser/` and `renderer/` are named after what they are, `commands/` after what the app does with them: one command per thing you can run, such as rendering a static page from a resume file.

```
src/
  resume.ts     typed data: what the parser produces and the renderers read
  parser/       the only code that reads markdown
  renderer/     the web renderer, in JSX
  commands/     what the app does: each joins parser and renderer, and runs it
tests/
  acceptance/   the scenarios of a story
  support/      steps and fixtures the tests share
```

When the PDF renderer comes, `renderer/` splits by target, into `renderer/web/` and `renderer/pdf/`.
`renderer/` never imports from `parser/`: [a lint rule](../../harness/decisions/0006-biome-lints-and-formats-code.md) enforces it.

## Consequences

- ✅ The split of 0001 is visible in the folders and checked by tooling.
- ✅ A second renderer has an obvious place.
- ⚠️ Changing one content section touches three folders.
- ⚠️ `resume.ts` grows with the content: it's split once its size asks for it, not before.
