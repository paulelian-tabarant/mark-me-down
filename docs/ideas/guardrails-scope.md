---
status: question
area: architecture
reviewed: 2026-12-07
---

# What do the guardrails check?

"Nothing broken gets published" can be guaranteed in two complementary ways:

| Check       | Catches                  | Example                                                    |
| ----------- | ------------------------ | ---------------------------------------------------------- |
| The content | mistakes in what I write | invalid date, entry without an organisation                |
| The code    | mistakes in the logic    | a reference markdown file must produce the expected output |

Probably both, since the pipeline ships content and code together.
How each one works is still open.
