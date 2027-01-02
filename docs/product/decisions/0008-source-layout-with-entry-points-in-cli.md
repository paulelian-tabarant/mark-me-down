# 0008. Source layout in layers, with entry points in `cli/`

> [!IMPORTANT]
> **Accepted** · 2027-01-02

## Context

[Decision 0007](0007-source-layout-in-layers.md) organised the source in layers by role, over slices by content section, and gave `commands/` two jobs: join the parser and the renderer, and run them.
The first command showed that these are two concerns.
The logic takes its paths, so the tests call it on their own sample `resume.md`.
What runs it for `pnpm build` plugs in the repo's own files, and the preview will need its own way in (story 3).
Left together, a test that imports the logic also starts the real build.

## Options considered

| Option                                                         | Logic apart from what runs it      | Imported by mistake         | Cost                         | Verdict                                       |
| -------------------------------------------------------------- | ---------------------------------- | --------------------------- | ---------------------------- | --------------------------------------------- |
| A `main.ts` next to the commands                               | ⚠️ Two files, the name says little | ❌ Nothing prevents it      | None                         | `main` doesn't say which command it starts    |
| One file per command that runs itself under `import.meta.main` | ❌ One file, two roles             | ✅ Its import runs nothing  | A condition in every command | an API Node marks "Early development"         |
| A `.cli.ts` file next to each command                          | ✅                                 | ❌ A naming convention only | None                         | the role lives in a suffix, not the structure |
| **An entry-point layer, `cli/`, that nothing else imports**    | ✅                                 | ✅ A lint rule              | One folder and a rule        | ✅ chosen                                     |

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

Two rules are lint rules ([harness 0006](../../harness/decisions/0006-biome-lints-and-formats-code.md)): nothing outside `cli/` imports from it, the tests included, and `renderer/` never imports from `parser/`.

When the PDF renderer comes, `renderer/` splits by target, into `renderer/web/` and `renderer/pdf/`.

## Consequences

- ✅ The tests call a command the way an entry point does, and importing it runs nothing.
- ✅ The split of [0001](0001-separate-parsing-from-rendering.md) and the way in from the user are both visible in the folders and checked by tooling.
- ✅ A second entry point, or a second renderer, has an obvious place.
- ⚠️ Changing one content section touches three folders.
- ⚠️ `resume.ts` grows with the content: it's split once its size asks for it, not before.
- ⚠️ The entry points aren't covered by the tests: CI runs `pnpm build`, which runs the only one so far.
- ⚠️ In Biome, when several overrides match a file, the last one replaces the earlier rule's patterns: a folder with its own rule repeats the `cli/` one.
