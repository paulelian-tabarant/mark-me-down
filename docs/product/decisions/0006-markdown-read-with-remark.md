# 0006. Markdown read with remark

> [!IMPORTANT]
> **Proposed** · 2026-12-28

## Context

The [parser](0001-separate-parsing-from-rendering.md) is the only code that reads `resume.md`, and a format error must name a line and what was expected.
The [identity is in the frontmatter](0005-identity-in-the-frontmatter.md), and the body, with its own conventions, comes with the first story that renders content.
Whatever reads the frontmatter now is the base the body will be read with.

## Options considered

| Option                                         | Line numbers for errors            | Reads the body later                                  | Dependencies                                            | Verdict                              |
| ---------------------------------------------- | ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| Our own split at the `---` lines, plus `yaml`  | ⚠️ Counted by our code             | ❌ Another parser to choose and plug in               | `yaml`                                                  | defers the choice, doesn't remove it |
| A frontmatter library (gray-matter)            | ❌ Hidden behind one call          | ❌ Same                                               | One, but it hides the split that errors need            | too opaque for line-numbered errors  |
| **remark (unified) with a frontmatter plugin** | ✅ Every node carries its position | ✅ The same tree, once the body conventions are known | `unified`, `remark-parse`, `remark-frontmatter`, `yaml` | ✅ chosen                            |

## Decision

The parser reads the file with `unified`, `remark-parse` and `remark-frontmatter`.
The frontmatter comes out as a node holding its text and its position, and `yaml` turns that text into values.
Errors take their line from the node's position.

## Consequences

- ✅ Errors can name a line without counting lines ourselves.
- ✅ The body is read with the same parser, so it won't need another choice.
- ✅ Only the parser knows remark: the renderer sees typed data ([0001](0001-separate-parsing-from-rendering.md)).
- ⚠️ Four dependencies to read one name, a heavier start than a hand-written split.
- ⚠️ The syntax tree is the parser's internal shape: the typed data stays ours.
