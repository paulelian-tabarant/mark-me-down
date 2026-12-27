# 0005. One file per idea, triaged before going stale

> [!IMPORTANT]
> **Accepted** · 2026-12-20

## Context

Thoughts that aren't for now come up during any task, often from agents.
Kept as a list, they piled up unread.
A first expiry on a 28-day clock ticked even when no work happened.

## Options considered

| Option                                                    | Forces a read _(reconstructed)_ | Next to the docs it would change _(reconstructed)_ | Verdict                   |
| --------------------------------------------------------- | ------------------------------- | :------------------------------------------------: | ------------------------- |
| One list of ideas                                         | ✗                               |                         ✓                          | piles up                  |
| Board cards or issues                                     | ✗                               |                         ✗                          | the board is planned work |
| One file per idea, stale after a number of days           | on the calendar                 |                         ✓                          | ticks without work        |
| **One file per idea, stale after a number of merged PRs** | with activity                   |                         ✓                          | ✅ chosen                 |

## Decision

Each idea is a markdown file in `docs/ideas/`, with a frontmatter: `status`, `area`, `reviewed`.
`ideas:check` fails once an idea goes untriaged for more merged PRs than a set limit.
The author then keeps it (`reviewed` moves to today), promotes it to the brief or a decision record, or deletes it.
Pruning stale ideas (`ideas:prune`) runs by hand only.

The values, the limit and the procedure live in `scripts/lib/ideas.js` and the `capture-idea` skill.

## Consequences

- ✅ Ideas get read: CI forces a triage, tied to activity rather than the calendar.
- ✅ Agents find ideas with the docs.
- ⚠️ A triage can land in, and block, an unrelated PR.
- ⚠️ Staleness counts merges on `main`: CI needs the full history, and locally `git fetch` comes first.
