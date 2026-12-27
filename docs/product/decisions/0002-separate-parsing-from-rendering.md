# 0002. Separate parsing from rendering

> [!IMPORTANT]
> **Proposed** · 2026-12-21

## Context

The resume is one markdown file, and it has to produce several outputs: the web page now, and curated PDFs later.
Format errors must name a line and what was expected, and the brief promises content is never silently dropped or rendered wrong.
Both need something that knows the markdown conventions and can say exactly what's wrong.

## Options considered

| Option                               | Validation with line and expectation | Selections and PDF                  | Cost now                        |
| ------------------------------------ | ------------------------------------ | ----------------------------------- | ------------------------------- |
| Markdown straight to JSX             | Hard: the markdown is rendered as is | The structure stays in the markdown | Least code                      |
| **Markdown → typed data → renderer** | ✅ The parser can point at the line  | ✅ Selections apply to the data     | A parser and a small data shape |

## Decision

The parser is the only code that reads markdown.
It produces typed resume data, or fails with what's wrong and where.
The renderer only sees that data, never markdown.

```mermaid
flowchart LR
    content["resume.md<br/><i>only content</i>"]
    parser["Parser<br/><i>markdown conventions</i>"]
    data["Resume data<br/><i>typed</i>"]
    web(["Web page"])
    pdf(["PDF, later"])

    content --> parser --> data
    data --> web
    data --> pdf
```

The web page and the PDFs are two renderers of the same data, so one content file and one parser serve both.

The data grows with the content: it starts with the name alone, and no schema is written before the content needs it.

## Consequences

- ✅ Errors with a line and an expectation come from one place, for the preview and the build.
- ✅ Selections can be applied to the data between parser and renderer, without touching markdown.
- ✅ The renderer can be swapped without touching the markdown conventions.
- ⚠️ One more layer to write and test, even for a single name.
- ⚠️ How the parser reads markdown (by hand or with a syntax tree library) is not decided here: it's a plan-time choice.
