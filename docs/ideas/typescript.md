---
status: idea
area: architecture
reviewed: 2026-12-20
---

# TypeScript, decided with the renderer

Scripts are plain JavaScript for now: one small script doesn't justify a type checker.
Node runs `.ts` files directly (type stripping), so moving later needs no build step, only a rename.
Real type safety would still need `tsc --noEmit` as a check, with its dependency and config.

The choice belongs to the renderer, the first substantial code: if it's TypeScript, scripts follow.
Being costly to reverse, it would then become a decision record.
Until then, JSDoc types with `// @ts-check` give editor help without tooling.
