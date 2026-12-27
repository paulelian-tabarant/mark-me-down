# 0006. Scripts in JavaScript, next to what calls them

> [!IMPORTANT]
> **Accepted** · 2026-12-27

## Context

Subject: **harness**.

Scripts run the checks and the helpers around the work: staleness of ideas and records, pruning, PR comment triage.
The toolchain already runs on Node.
The first skill helpers were bash with `jq`: a second language to read and one more tool to install.
Some helpers serve a single skill and mean nothing outside its procedure.

## Options considered

| Option                                | Extra runtime | Where a helper is found    | Verdict                 |
| ------------------------------------- | ------------- | -------------------------- | ----------------------- |
| Bash, with `jq`                       | `jq`          | anywhere                   | second language         |
| Python                                | Python        | anywhere                   | second runtime to pin   |
| JavaScript, all in `scripts/`         | none          | `scripts/`, apart from use | skill helpers scattered |
| **JavaScript, next to what calls it** | none          | with its caller            | ✅ chosen               |

## Decision

Scripts are JavaScript, on the Node version pinned in `mise.toml`; shell only for one-liners inside `package.json`.
A script lives next to what calls it:

- declared in `package.json` (checks, and maintenance such as `ideas:prune`): `scripts/`, with shared modules in `scripts/lib/`;
- called by one skill only: that skill's `scripts/` folder, run by path from its `SKILL.md`.

## Consequences

- ✅ One language and one runtime to read and pin.
- ✅ A skill carries its helpers: moving or deleting it takes them along.
- ⚠️ A helper a second caller needs moves to `scripts/`.
- ⚠️ These are tooling scripts: checked by hand once, not tested (`CONTRIBUTING.md` → _Tasks_).
