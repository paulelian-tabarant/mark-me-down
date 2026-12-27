# 0005. Every check is a package.json script

> [!IMPORTANT]
> **Accepted** · 2026-12-20

## Context

Subject: **harness**.

Guardrails (formatting, links, workflows, stale ideas and records) run in CI and on the contributor's machine, human or agent.
A check written inline in a workflow runs only in CI: its failure can't be reproduced locally, and an agent has to guess the command.
Some tools aren't installed by npm (lychee, jactionlint), and they need the same version in both places.

## Options considered

| Option                                            | Same command locally and in CI | Where an agent finds it      | Verdict          |
| ------------------------------------------------- | :----------------------------: | ---------------------------- | ---------------- |
| Inline commands in workflows                      |               ✗                | workflow YAML                | not reproducible |
| Makefile or task runner                           |               ✓                | one more tool                | too much for now |
| **`package.json` scripts, CI calls only scripts** |               ✓                | `package.json`, already read | ✅ chosen        |

## Decision

Every check is a `package.json` script, and a CI step only calls a script.
Tools outside npm are pinned in `mise.toml`, which CI installs too, so a script runs the same version everywhere.

## Consequences

- ✅ Anything CI checks, `pnpm <script>` reproduces locally.
- ✅ Agents run the repo's scripts instead of ad-hoc commands.
- ⚠️ A new check is a script plus a CI step: two places to touch.
- ⚠️ Tools outside npm need mise on the machine; a shell without it activated goes through `mise exec`.
