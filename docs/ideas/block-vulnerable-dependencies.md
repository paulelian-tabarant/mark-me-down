---
status: idea
area: tooling
reviewed: 2026-12-07
---

# Block vulnerable dependencies in CI

Dependabot alerts and Renovate react after a vulnerable dependency is merged: alert, then fix PR.
A `pnpm audit` step in CI would prevent it instead, by failing the PR that introduces it.
Little value while Prettier is the only dependency; add it with the first PR that brings the stack.
