---
status: idea
area: tooling
reviewed: 2026-12-07
---

# A consistent PR description convention

PR descriptions end up in `main`'s history (the squash commit takes them), so they deserve a consistent, readable shape: what and why, a visual summary of changes, anything changed outside the repo.
A `.github/pull_request_template.md` would prefill it on every PR; checkable parts (required sections) could be enforced in CI.
