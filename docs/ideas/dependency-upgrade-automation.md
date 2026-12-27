---
status: idea
area: tooling
reviewed: 2026-12-27
---

# Dependency upgrade automation

Renovate opens update PRs for direct dependencies.
Options it has, not yet used:

- `lockFileMaintenance`, off by default: refreshes `pnpm-lock.yaml`, so transitive dependencies move too.
  Renovate's docs call it the lowest-risk update to automerge.
- `vulnerabilityAlerts`: PRs for vulnerable versions, transitive included.
  They skip `schedule` and `minimumReleaseAge` by default.
  To check: whether it's enabled for this repo.
- `osvVulnerabilityAlerts`: direct dependencies only, and experimental.
  Probably not worth it.

These fix a vulnerability after the merge.
The preventive counterpart is [block vulnerable dependencies](block-vulnerable-dependencies.md).
