---
status: idea
area: tooling
reviewed: 2026-12-27
---

# Check the conventions that are still prose

Some rules a tool could check are still only written down.
PR titles follow Conventional Commits, and the squash commit on `main` takes the title, so a wrong one stays in history.
Record structure (sections, status line) is read by people, not checked.
Branch prefixes (`docs/`, `feat/`) are a convention the review catches late.

Each would be a CI check or a linter rule, which is what `CONTRIBUTING.md` asks for.
Not decided: which ones earn a check now, and whether a PR title check needs a workflow change first.
