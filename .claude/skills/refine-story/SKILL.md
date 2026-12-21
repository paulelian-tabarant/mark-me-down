---
name: refine-story
description: Refine a Todo story on the board until it can be picked up from scratch (purpose, scenarios, decisions, open points). Use when asked to refine, detail or prepare a story or card.
---

# Refine a story

The process and the card lifecycle: `CONTRIBUTING.md` → _Tasks_.
Epics: `docs/epics.md`.
Board commands: `CLAUDE.md`.
Splitting an epic into stories comes before, see `split-epic`; picking the story up comes after, see `start-increment`.

## Principles

- **A dialogue, not a dump.** One question at a time, starting from the story's purpose.
  Never open with a full draft: the author thinks by answering, not by reviewing.
- **Capitalize what emerges.** A decision taken or a rule noticed along the way is written down where it belongs, when it's taken, not "later".
- **Start small.** No process, structure or scenario added before the need is clear.

## Steps

1. **Read.** The card, its epic, the brief, the glossary, the decision records and the related ideas in `docs/ideas/`.
2. **Purpose.** What the author will see or be able to do once the story is done, and what is out.
3. **List the decisions the story forces**, then sort each one:

   | Kind                                | Goes to                                                                         |
   | ----------------------------------- | ------------------------------------------------------------------------------- |
   | What the product does               | A scenario on the card                                                          |
   | Costly to reverse, and the _why_    | A decision record (`docs/decisions/`)                                           |
   | Cheap to change, the _how_          | The plan, made in plan mode when the story is picked up; not kept in the repo   |
   | A wider question, no story yet      | An open question in the brief, or an idea                                       |

4. **Scenarios.** Given / When / Then, written from what the author sees, never from the mechanism.
   Drop a scenario that would be true without the work.
   Say how each is verified: automated tests, or checked by hand once when it is about the pipeline itself.
   Content mistakes and the like belong to the story that owns them: check the other cards of the epic.
5. **Decisions.** A leaning or an "ok" isn't a decision: ask whether it's decided, then ask for approval before writing the record.
   Write it with status **Proposed** right after the approval, and push it on a docs branch.
   Promote the ideas it replaces and delete them.
   The story's PR accepts the record, adjusted if building changed it; an accepted record is never rewritten.
6. **Leave open what's open.** A decision not taken goes on the card as `Open: …`, never settled silently.
7. **Write the card** (notes of the draft card), updating it at the end of each session, as it is what lets anyone resume:
   - purpose, and what is out
   - the scenarios, with how each is verified
   - links to the records
   - the `Open: …` points
8. **Ready.** Move the card to Ready only when no open point blocks picking it up.
   Otherwise it stays Todo and its notes say what remains.
9. **Check.** Show the author the card as written.

Write to the board only after an explicit go from the author, the same way as for `split-epic`.

## Commands

Look the ids up each time: never copy them into a card or a file.
`<board>` stands for the project number and owner given in `CLAUDE.md`.

```sh
gh project item-list <board> --format json                  # cards, with .content.body and .status
gh project field-list <board> --format json                 # Status field id and its option ids
gh project view <board> --format json | jq -r .id           # project id
gh project item-edit --id <draft id> --body "…"             # edit the notes
gh project item-edit --id <item id> --project-id <project id> \
  --field-id <Status field id> --single-select-option-id <option id>    # move to Ready
```

The draft id (`DI_…`) is `.content.id` in `gh project item-list --format json`; the item id (`PVTI_…`) is `.id`.
