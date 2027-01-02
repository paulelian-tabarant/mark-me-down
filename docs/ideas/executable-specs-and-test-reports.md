---
status: idea
area: tooling
reviewed: 2027-01-02
---

# Executable specs and test reports

A story's scenarios live in its notes and again in the tests: two sources for one fact.
Gherkin tooling would make the test the only source (Cucumber, or a Gherkin adapter running inside Vitest), and a reporter such as Allure or Serenity would present the runs.
Not now: the author is the only reader, and the glue code and the reports cost more than they return.
Revisit when the stories and the tests drift apart, or when someone other than the author reads the specs.
Until then, the tests are named after their scenario ([CONTRIBUTING](../../CONTRIBUTING.md#writing-code-and-tests)).
