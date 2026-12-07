# 0001. Automate dependency updates and vulnerability detection

> [!IMPORTANT]
> **Accepted** · 2026-12-07

## Context

The repo's tooling (Node, pnpm, Prettier, GitHub Actions) goes stale fast.
Versions written from memory were already several majors behind on day one.
Tool versions are pinned in `mise.toml`, so local development and CI run the same ones.
Keeping all of this current by hand is easy to forget, and a known vulnerability shouldn't wait for someone to notice it.

## Options considered

| Option                                          | Covers `mise.toml` | Moving parts       | Verdict                  |
| ----------------------------------------------- | :----------------: | ------------------ | ------------------------ |
| Dependabot only                                 |         ✗          | 1, built in        | misses Node/pnpm updates |
| Dependabot + custom mise workflow               |         ✓          | 2 + custom CI code | too much to maintain     |
| **Renovate for updates, Dependabot for alerts** |         ✓          | 2, no custom code  | ✅ chosen                |

## Decision

Renovate for all updates and security fixes, Dependabot for alerts only.
Updates that pass CI merge on their own, except major versions, which need a review.

```mermaid
flowchart LR
    release["New release"] -->|"waits a few days"| renovate["Renovate PR"]
    alerts["Dependabot alerts<br/><i>continuous lockfile scan</i>"] -->|"vulnerability"| renovate
    renovate --> ci{"CI green?"}
    ci -->|"minor / patch"| merge(["auto-merge"])
    ci -->|"major"| review(["manual review"])
```

What lives where:

| Concern                            | Source of truth                                                      |
| ---------------------------------- | -------------------------------------------------------------------- |
| Update rules, schedule, auto-merge | [`renovate.json`](../../renovate.json)                               |
| Pinned tool versions               | [`mise.toml`](../../mise.toml)                                       |
| The CI check updates must pass     | [`.github/workflows/format.yml`](../../.github/workflows/format.yml) |
| Alerts on, Dependabot fix PRs off  | GitHub repo settings (not versioned)                                 |
| Auto-merge allowed, check required | GitHub repo settings and `main` protection (not versioned)           |

## Consequences

- ✅ One bot opens update PRs, not two.
- ✅ A new release waits a few days before being proposed, which limits exposure to compromised or broken releases.
- ⚠️ Auto-merge is only as safe as the CI check behind it.
  Today that check covers markdown formatting only, so it proves little about a Node or pnpm bump.
  The gate gets stronger as real code and tests arrive.
- ⚠️ Vulnerabilities are fixed after they're merged, not blocked before (see the `pnpm audit` idea in [ideas](../ideas.md)).
- ⚠️ Some of this setup lives in GitHub settings, outside the repo, and could drift unnoticed.
