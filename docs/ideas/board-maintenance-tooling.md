---
status: idea
area: tooling
reviewed: 2026-12-07
---

# Tooling for board maintenance

Moving a card with `gh project` takes four ID lookups (project, status field, option, item), repeated in every session.

| If                                                           | Then                                                        |
| ------------------------------------------------------------ | ----------------------------------------------------------- |
| the friction keeps coming back                               | a small script, e.g. `scripts/board.sh move "<title>" Done` |
| the procedure grows (creating cards with notes, conventions) | a skill on top of the script                                |

Two procedures may deserve a skill each: splitting an epic into stories, and refining a story.
Wait until each has been done by hand at least once, so the skill records what worked rather than a guess.
