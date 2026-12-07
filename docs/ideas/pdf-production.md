---
status: question
area: architecture
reviewed: 2026-12-07
---

# How is the PDF produced?

| Option                                          | For                                                                      | Against                                   |
| ----------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------- |
| Print the web page's HTML/CSS with print styles | one visual identity in my own CSS; PDF is a layer on top of the web page | pagination and typography are harder      |
| Dedicated document engine (Typst, LaTeX…)       | better typography and pagination                                         | second styling system, separate rendering |

The first option is what makes "web first" a natural order.
To settle in a decision record before work on the PDF starts.
