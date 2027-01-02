---
name: update-board
description: Read and write the project board (cards, notes, status and fields) with the gh CLI. Use before any board read or write, including from other skills, and when a card's notes or status change.
---

# Update the board

The board is the GitHub project in `CLAUDE.md`: the number and the owner are there, and `<board>` below stands for them.
The process and the story lifecycle: [`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks).

## Rules

- **Look the ids up each time.** Never copy them into a card or a file.
- **Two ids per card.** The draft id (`DI_…`, `.content.id` in `item-list`) edits a draft's title and notes.
  The item id (`PVTI_…`, `.id`) sets status and fields.
- **A card that is the PR itself** is already linked to it; a draft card needs its notes written.
- **Write only after the author's explicit go** for these cards.
- **Flags:** `gh project <command> -h`.
  They aren't copied here, so they don't drift.

## Commands

```sh
gh project item-list <board> --format json                  # cards, with .content.body and .status
gh project field-list <board> --format json                 # field ids and their option ids (Status, Epic)
gh project view <board> --format json | jq -r .id           # project id
gh project item-create <board> --title "…" --body "…" --format json   # new draft card → .id
gh project item-edit --id <draft id> --title "…" --body "…" # edit a draft's title and notes
gh project item-edit --id <item id> --project-id <project id> \
  --field-id <field id> --single-select-option-id <option id>          # set a single-select field
```
