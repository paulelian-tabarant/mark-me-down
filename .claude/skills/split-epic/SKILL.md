---
name: split-epic
description: Split an epic into stories on the board, with a title and a few lines of intent each. Use when asked to split, break down or cut an epic into stories.
---

# Split an epic

The process and the card format: [`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks).
Epics: `docs/product/epics.md`.
Board commands: `update-board`.

## Steps

1. **Read.** The epic's outcome in `docs/product/epics.md`, the brief, the related ideas in `docs/ideas/`, and the cards already on the board for this epic.
2. **Settle what's due.** The brief's open questions whose trigger is this epic ([`docs/product/brief.md` → _Open questions_](../../../docs/product/brief.md#open-questions)): each becomes a decision record, a story, or a change to the brief.
   A question a story will settle moves to that story's card as `Open: …` and leaves the brief.
   Ask the author before settling one.
3. **Name the results.** Break the outcome sentence into results the author can see or try.
4. **Cut.** One story per visible result, not per technical detail: fold small ones together.
   A big story is fine if the author accepts it.
5. **Order.** Don't impose a shape.
   Offer criteria (dependencies, riskiest assumption first) and let the author decide.
6. **Leave open what's open.** A decision not taken yet goes on the card as `Open: …`, never settled silently.
   A wider question becomes an idea or a brief question, not a story.
7. **Propose, then wait.** Show the stories as a table (title, intent) and discuss until the author agrees.
   Write to the board only after an explicit go for these cards.
   An "ok" to a draft isn't one while the author is still thinking: ask.
8. **Write.** One draft card per story, status Todo, `Epic` field set (`update-board`).
   The intent says why the story exists and what the author will see.
   Scope and "done when" come when the story is refined, not now.
9. **Check.** List the board and show the author the result.
