# 0001. Automate dependency updates and vulnerability detection

- **Status:** accepted
- **Date:** 2026-12-07

## Context

The repo's tooling (Node, pnpm, Prettier, GitHub Actions) goes stale fast.
Versions written from memory were already several majors behind on day one.
Tool versions are pinned in `mise.toml`, so local development and CI run the same ones.
Keeping all of this current by hand is easy to forget, and a known vulnerability shouldn't wait for someone to notice it.

## Options considered

### Dependabot only

Built into GitHub, nothing to install.
But it can't read `mise.toml`, so Node and pnpm updates would be missed.

### Dependabot + a custom workflow for mise

Covers everything, but two mechanisms and custom CI code to maintain.

### Renovate for updates, Dependabot alerts for detection

Renovate reads `mise.toml`, GitHub Actions and pnpm dependencies in one tool.
GitHub's Dependabot alerts scan the lockfile continuously, and Renovate turns them into fix PRs.

## Decision

Renovate for all updates and security fixes, Dependabot for alerts only.
Updates that pass CI merge on their own, except major versions, which need a review.

What lives where:

| Concern                            | Source of truth                                                      |
| ---------------------------------- | -------------------------------------------------------------------- |
| Update rules, schedule, auto-merge | [`renovate.json`](../../renovate.json)                               |
| Pinned tool versions               | [`mise.toml`](../../mise.toml)                                       |
| The CI check updates must pass     | [`.github/workflows/format.yml`](../../.github/workflows/format.yml) |
| Alerts on, Dependabot fix PRs off  | GitHub repo settings (not versioned)                                 |
| Auto-merge allowed, check required | GitHub repo settings and `main` protection (not versioned)           |

## Consequences

- One bot opens update PRs, not two.
- A new release waits a few days before being proposed, which limits exposure to compromised or broken releases.
- Auto-merge is only as safe as the CI check behind it.
  Today that check covers markdown formatting only, so it proves little about a Node or pnpm bump.
  The gate gets stronger as real code and tests arrive.
- Vulnerabilities are fixed after they're merged, not blocked before (see the `pnpm audit` idea in [ideas](../ideas.md)).
- Some of this setup lives in GitHub settings, outside the repo, and could drift unnoticed.
