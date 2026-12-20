---
name: split-epic
description: Split an epic into stories on the board, with a title and a few lines of intent each. Use when asked to split, break down or cut an epic into stories.
---

# Split an epic

The process and the card format: `CONTRIBUTING.md` → _Tasks_.
Epics: `docs/epics.md`.
Board commands: `CLAUDE.md`.

## Steps

1. **Read.** The epic's outcome in `docs/epics.md`, the brief, the related ideas in `docs/ideas/`, and the cards already on the board for this epic.
2. **Name the results.** Break the outcome sentence into results the author can see or try.
3. **Cut.** One story per visible result, not per technical detail: fold small ones together.
   A big story is fine if the author accepts it.
4. **Order.** Don't impose a shape.
   Offer criteria (dependencies, riskiest assumption first) and let the author decide.
5. **Leave open what's open.** A decision not taken yet goes on the card as `Open: …`, never settled silently.
   A wider question becomes an idea or a brief question, not a story.
6. **Propose, then wait.** Show the stories as a table (title, intent) and discuss until the author agrees.
   Write to the board only after an explicit go for these cards.
   An "ok" to a draft isn't one while the author is still thinking: ask.
7. **Write.** One draft card per story, status Todo, `Epic` field set.
   The intent says why the story exists and what the author will see.
   Scope and "done when" come when the story is refined, not now.
8. **Check.** List the board and show the author the result.

## Commands

Look the ids up each time: never copy them into a card or a file.
`<board>` stands for the project number and owner given in `CLAUDE.md`.

```sh
gh project view <board> --format json | jq -r .id           # project id
gh project field-list <board> --format json                 # Epic field id and its option ids
gh project item-create <board> --title "…" --body "…" --format json   # → .id
gh project item-edit --id <item id> --project-id <project id> \
  --field-id <Epic field id> --single-select-option-id <option id>    # set Epic
gh project item-edit --id <draft id> --body "…"             # edit the notes later
```

The draft id (`DI_…`) is `.content.id` in `gh project item-list --format json`; the item id (`PVTI_…`) is `.id`.
