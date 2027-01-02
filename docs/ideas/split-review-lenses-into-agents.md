---
status: idea
area: tooling
reviewed: 2027-01-02
---

# Split the review lenses into specialised agents

`review-change` runs its lenses in one fresh-context agent, so the diff is read once.
A lens could get its own agent when it needs very different inputs, or when its verdict should stay independent of the others.
The cost is one more read of the diff per agent.
Trigger: across the first few reviews, the report gets long or noisy, or a lens keeps missing what it should catch.
