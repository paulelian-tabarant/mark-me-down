# 0007. A rule a tool can check lives in the tool

> [!IMPORTANT]
> **Accepted** · 2026-12-07

## Context

Subject: **harness**.

The author and agents follow rules on format, structure, and what needs the author's approval.
A rule written in prose works only if it's read and remembered.
Agents load part of the docs, and a written rule drifts from what's actually enforced.

## Options considered

| Option                                            | Enforced        | Source of the rule | Verdict   |
| ------------------------------------------------- | --------------- | ------------------ | --------- |
| Prose in `CONTRIBUTING.md` or `CLAUDE.md`         | when remembered | the text           | drifts    |
| **Tooling: linter, CI check, permission setting** | on every change | the tool's config  | ✅ chosen |

## Decision

A rule a tool can check goes into a tool:

- a linter: Prettier, textlint (one sentence per line);
- a CI check: stale ideas, records left Proposed;
- a Claude Code permission: `gh pr merge` asks for the author's approval (`.claude/settings.json`), instead of "never merge" in prose.

Prose keeps the why, and the rules no tool can check.

## Consequences

- ✅ The tool's config is the rule's only source: docs don't restate it.
- ✅ A mistake is caught on the change, not at review.
- ⚠️ Each guardrail is one more tool to pin, configure and update.
- ⚠️ A tool's limits become the rule's limits: textlint skips GitHub alert blocks.
