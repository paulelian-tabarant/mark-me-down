---
status: idea
area: architecture
reviewed: 2026-12-27
---

# Validate parsed data at the boundary

Types check the renderer's code, not the data that reaches it from the parser.
A schema library such as zod would check that data at runtime, at the boundary between parser and renderer ([0001](../product/decisions/0001-separate-parsing-from-rendering.md)).
To decide when the parser is built, since that's when its output exists.
