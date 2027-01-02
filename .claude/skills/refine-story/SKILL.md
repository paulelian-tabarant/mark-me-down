---
name: refine-story
description: Refine a Todo card on the board, a story or any other, until it can be picked up from scratch (purpose, scenarios, decisions, open points). Use when asked to refine, detail or prepare a story or card, or when start-change finds its card still in Todo.
---

# Refine a story

The process and the card lifecycle: [`CONTRIBUTING.md` → _Tasks_](../../../CONTRIBUTING.md#tasks).
Epics: `docs/product/epics.md`.
Board commands: `update-board`.
Splitting an epic into stories comes before, see `split-epic`; picking the story up comes after, see `start-change`.

## Principles

- **A dialogue, not a dump.** One question at a time, starting from the story's purpose.
  Never open with a full draft: the author thinks by answering, not by reviewing.
- **Most structuring first.** Scenarios and decisions are each taken one at a time, from the most significant to the least.
  Once the first are stated, the later ones are often ruled out or solved, so listing them all up front is wasted reading.
- **Capitalize what emerges.** A decision taken or a rule noticed along the way is written down where it belongs, when it's taken, not "later".
- **Start small.** No process, structure or scenario added before the need is clear.

## Steps

1. **Read.** The card, its epic, the brief, the glossary, the decision records and the related ideas in `docs/ideas/`.
2. **Purpose.** What the author will see or be able to do once the story is done, and what is out.
3. **Scenarios**, one at a time: how the app behaves once the story is done, from the one that carries its value to the least significant.
   Given / When / Then, written from what the author sees, never from the mechanism.
   Keep a scenario only if both hold:
   - It is strictly necessary to deliver the story's value.
     Anything else is noise: it goes to the story that owns it, check the other cards of the epic.
   - It guides the implementation as a test does in TDD: it would fail without the work.

   Automated by default.
   Checked by hand once only for a good reason: the requirement is met by the pipeline or by configuration (CI, publishing), where an acceptance test is the wrong tool.
   Acceptance tests are for application behaviour only.

4. **Decisions the story forces**, the building blocks of the plan.
   Settle them one at a time, the most structuring first (the testing strategy, for instance), then sort each one:

   | Kind                              | Goes to                                                                       |
   | --------------------------------- | ----------------------------------------------------------------------------- |
   | What the product does             | A scenario on the card                                                        |
   | Passes the `record-decision` test | A decision record, `record-decision`                                          |
   | Cheap to change, the _how_        | The plan, made in plan mode when the story is picked up; not kept in the repo |
   | A wider question, no story yet    | An open question in the brief, or an idea (`capture-idea`)                    |

5. **Decisions.** A leaning or an "ok" isn't a decision: ask whether it's decided, then ask for approval before writing the record.
   Write it with `record-decision`, status **Proposed** right after the approval, where `record-decision` says.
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
