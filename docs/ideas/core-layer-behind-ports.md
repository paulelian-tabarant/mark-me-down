---
status: idea
area: architecture
reviewed: 2027-01-02
---

# A core layer that never imports parsing or rendering

The typed data and the commands would move into a `core/` folder that never imports `parser/` or `renderer/` directly.
The typed data would become the core's domain object, standing alone by construction.
It's more than a folder move: a command joins the parser and the renderer ([0008](../product/decisions/0008-source-layout-with-entry-points-in-cli.md)), so it would receive them as parameters typed in `core/`, and `cli/` and the tests would plug them in.
Not now: with one parser, one renderer and one command, nothing is swapped yet.
Revisit when the PDF renderer or a second command (the live preview) arrives, designed against two real cases.
Open: how a command reaches a renderer that Vite builds from a file path, not through an import.
