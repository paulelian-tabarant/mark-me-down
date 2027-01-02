# 0008. Source layout in layers, with entry points in `cli/`

> [!IMPORTANT]
> **Accepted** · 2027-01-02

## Context

[Decision 0007](0007-source-layout-in-layers.md) organised the source in layers by role, over slices by content section, and gave `commands/` two jobs: join the parser and the renderer, and run them.
The first command showed that these are two concerns, kept side by side in `commands/`: `build-page.ts` held the logic, and `main.ts` ran it for `pnpm build`.
The logic takes its paths, so the tests call it on their own sample `resume.md`.
What runs it plugs in the repo's own files, and the live preview will need its own way in.
The name `main` doesn't say which command it starts, and nothing kept a command from importing it.

## Options considered

| Option                                                         | Logic apart from what runs it | Where the role lives            | Verdict                                         |
| -------------------------------------------------------------- | ----------------------------- | ------------------------------- | ----------------------------------------------- |
| A `main.ts` next to the commands                               | ✅ Two files                  | ❌ Nowhere: `main` says little  | doesn't say which command it starts             |
| One file per command that runs itself under `import.meta.main` | ❌ One file, two roles        | ⚠️ A condition in every command | relies on an API Node marks "Early development" |
| A `.cli.ts` file next to each command                          | ✅ Two files                  | ⚠️ A suffix                     | the role lives in a name, not the structure     |
| **An entry-point layer, `cli/`**                               | ✅ Two files, in two layers   | ✅ The folder                   | ✅ chosen                                       |

Each option but the single file can forbid importing an entry point with a rule on its path: that doesn't set them apart.

## Decision

The source is organised by role.
`parser/` and `renderer/` are named after what they are, `commands/` after what the app does with them, and `cli/` after how a user reaches it.

```
src/
  resume.ts     typed data: what the parser produces and the renderers read
  parser/       the only code that reads markdown
  renderer/     the web renderer, in JSX
  commands/     what the app does: each joins parser and renderer, and knows nothing of its caller
  cli/          the user-side adapters: each turns what the user runs into a call to a command
tests/
  acceptance/   the scenarios of a story
  support/      steps and fixtures the tests share
```

An entry point in `cli/` is named after the command it starts, and holds no logic of its own.

Dependencies point one way:

```mermaid
flowchart LR
    cli["cli/"] --> commands["commands/"]
    commands --> parser["parser/"]
    commands --> renderer["renderer/"]
    parser --> resume["resume.ts"]
    renderer --> resume
```

Tooling checks two of these rules in CI: nothing outside `cli/` imports from it, the tests included, and `renderer/` never imports from `parser/`.

When the PDF renderer comes, `renderer/` splits by target, into `renderer/web/` and `renderer/pdf/`.

## Consequences

- ✅ The tests call a command the way an entry point does, and importing it starts no build.
- ✅ The split of [0001](0001-separate-parsing-from-rendering.md) and the way in from the user are both visible in the folders and checked by tooling.
- ✅ A second entry point, or a second renderer, has an obvious place.
- ⚠️ Changing one content section touches three folders.
- ⚠️ `resume.ts` grows with the content: it's split once its size asks for it, not before.
- ⚠️ The entry points aren't covered by the tests: CI runs `pnpm build`, which runs the only one so far.
