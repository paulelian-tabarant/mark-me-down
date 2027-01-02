# 0008. Biome lints and formats code, dependency-cruiser checks the architecture

> [!IMPORTANT]
> **Accepted** · 2027-01-02

## Context

[Decision 0006](0006-biome-lints-and-formats-code.md) gave Biome the lint, the format and the architecture boundaries, and proposed a tool that reads the resolved graph once boundary rules multiply.
[Product decision 0008](../../product/decisions/0008-source-layout-with-entry-points-in-cli.md) brought a second rule, and Biome's limits showed:

- **It matches the import text.** A relative path slipped past a rule, and only a convention, checked by nothing, asked code to import across folders by a stable name.
- **Its overrides repeat the rules.** The last override that matches a file replaces the earlier ones' patterns, so the `cli/` rule was written twice, and a third rule on the typed data would have been written three times.

Not every arrow of the layer diagram is settled: the records settle boundaries one at a time, and some may move (a `core/` layer, a split renderer).

## Options considered

| Option                                                                   | Reads the resolved file | One entry per rule | Where a rule lives | Verdict                                                                              |
| ------------------------------------------------------------------------ | :---------------------: | :----------------: | ------------------ | ------------------------------------------------------------------------------------ |
| Biome, with imports across folders through `../` forbidden               |            ✗            |         ✗          | lint config        | closes the gap by convention, and each rule is still repeated                        |
| Architecture tests (ArchUnitTS, tsarch, or dependency-cruiser in Vitest) |            ✓            |         ✓          | test code          | tests here state product behaviour: a broken boundary would read as a broken feature |
| **dependency-cruiser, as a check of its own**                            |            ✓            |         ✓          | declarative config | ✅ chosen                                                                            |

Which rules, two scopes weighed:

- **Only the boundaries a record settles** ✅ chosen: each rule enforces a decision already taken.
- An allowlist of the whole layer diagram: every import the diagram doesn't draw fails, which also fixes the arrows nobody has settled yet.

## Decision

Biome lints and formats the code; Prettier and textlint keep the markdown.

dependency-cruiser checks the architecture boundaries on the file each import resolves to, type-only imports included.
`pnpm architecture:check` runs it, as a step of the Code workflow ([0002](0002-every-check-is-a-package-json-script.md)).

- **Rules:** only the boundaries a record settles, as forbidden imports in `.dependency-cruiser.json`.
  Each rule's comment names its record, and the check prints it when the rule fires.
- **A record that sets a new boundary adds its rule in the same PR**, so what's checked keeps up with what's decided.
- **A module reached by a file path**, not an import, goes through a function the config names in `exoticRequireStrings`: the check counts its call as an import, and the link shows.
- **Docs stay with the repo's own checks:** dependency-cruiser reads code, not markdown links.

## Consequences

- ✅ A relative path or a type-only import can't slip past a rule.
- ✅ One entry per rule, next to the record it enforces.
- ✅ The rules grow with the records, not ahead of them.
- ⚠️ One more tool and config for code.
- ⚠️ An import no record rules on passes: the diagram's other arrows are drawn, not checked.
- ⚠️ A file path outside the named functions, in a string or built at runtime, is a link the check doesn't see, and so is a named function renamed without its config entry.
