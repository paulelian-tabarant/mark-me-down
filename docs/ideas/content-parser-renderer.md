---
status: idea
area: architecture
reviewed: 2026-12-07
---

# Three building blocks: content, parser, renderer

The product seems to split into three parts with clear responsibilities:

```mermaid
flowchart LR
    content["<b>Content</b><br/>plain markdown files"]
    parser["<b>Parser</b><br/>reads markdown into<br/>structured resume data"]
    renderer["<b>Renderer</b><br/>turns resume data into<br/>a web page or a PDF"]

    content --> parser --> renderer
```

- **Content** is only markdown.
  It knows nothing about how it's read or displayed.
- **Parser** knows the markdown conventions and produces structured resume data, or tells exactly what's wrong.
- **Renderer** only sees structured data, never markdown.
  The web page and the PDF are two renderings of the same data.

This could become the first architecture guideline, once confirmed in a decision record.
It would also give selections a natural place: applied to the structured data, between the parser and the renderer.
