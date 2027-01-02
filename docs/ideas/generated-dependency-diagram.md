---
status: idea
area: tooling
reviewed: 2027-01-02
---

# A dependency diagram generated from the code

The layer diagram in [0008](../product/decisions/0008-source-layout-with-entry-points-in-cli.md) is drawn by hand: a copy of what the imports state.
dependency-cruiser can draw the graph collapsed to one box per folder, in mermaid, so a script could write it into the docs and a check fail when it's out of date.
Not now: the rules check what the records settle, and a generated copy needs its own sync check.
Revisit when the layers grow, for instance when `renderer/` splits by target.
