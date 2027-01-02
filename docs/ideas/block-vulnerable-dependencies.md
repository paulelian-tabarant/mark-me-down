---
status: idea
area: tooling
reviewed: 2027-01-02
---

# Block vulnerable dependencies in CI

Dependabot alerts and Renovate react after a vulnerable dependency is merged: alert, then fix PR.
A `pnpm audit` step in CI would prevent it instead, by failing the PR that introduces it.
The catch: an advisory published on a dependency already on `main` would turn every open PR red, Renovate's included, until it's fixed.
Open: whether advisories land often enough to be worth it, now that weekly lockfile maintenance keeps transitive dependencies current.
