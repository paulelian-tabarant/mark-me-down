# 0007. Human docs never link to agent context

> [!IMPORTANT]
> **Proposed** · 2027-01-02

## Context

A rule a person needs must live in the human docs.
A human doc that sends its reader into agent context (the agent instructions, a skill) hides that rule where people don't read, and it drifts: the guide said "agent context points to the human docs, not the other way round" in prose only, and two links already broke it.
The other direction is fine: agent context is short because it links to the docs.
The [contribution guide](../../../CONTRIBUTING.md#how-to-write-it) states the rule; this record is about enforcing it, against the principle that a deterministic rule is enforced by tooling.

## Options considered

| Option                      | Resolves a relative link | Can fail on a given target                       | Verdict                                    |
| --------------------------- | :----------------------: | ------------------------------------------------ | ------------------------------------------ |
| Prose rule only             |            –             | ✗ remembered                                     | drifts, as it already did                  |
| lychee, already in the repo |            ✓             | ✗ `--exclude` skips a link, it can't fail on one | can't forbid a target                      |
| A custom textlint rule      |  by hand, from the path  | ✓ a `Link` node carries its URL                  | a rule to write, and globs to keep in step |
| **A script of ours**        |            ✓             | ✓                                                | ✅ chosen                                  |

The script reads every tracked markdown file, so no glob lists the human docs: a new doc is covered without touching the check.

What counts as pointing, three scopes weighed:

- **Markdown links only** ✅ chosen: the one kind of reference a tool finds without a list of names to keep up to date.
  A real pointer gets written as a link, so the check catches it and it goes.
- Links and paths to agent context in plain text: flags places where the guide names a destination, and can't tell a pointer from a category.
- Links, paths and every skill name: needs a list of skills derived from the folder, and makes the human docs hard to write.

A mention of a category ("agent instructions", "a skill") sends nobody anywhere, so it stays in plain text.

## Decision

A markdown link, inline or reference, from a human doc to agent context fails `pnpm agent-context:check`, run by the Docs job ([0002](0002-every-check-is-a-package-json-script.md)).

- **Human docs:** every tracked markdown file outside agent context, ideas and decision records included.
- **Agent context:** the agent instructions file and the folder of skills.
- **When a rule a person needs is only in agent context,** it moves into the human docs and the skill links to it.
  The test for when a choice gets a record moved this way.
- The script is `scripts/check-agent-context-links.js`, in JavaScript next to its caller ([0003](0003-scripts-in-javascript-next-to-their-caller.md)).

## Consequences

- ✅ The rule is enforced, not remembered, and the failure says what to do.
- ✅ Rules a person needs have one home, so skills can stay thin and link to it.
- ⚠️ Only links are checked: a skill named in prose, with no link, passes, and a reviewer reads for it.
- ⚠️ A tooling script, checked by hand once and not tested (0003).
- ⚠️ An accepted record can't be rewritten, so one that names a skill as plain text stays as is.
