# CV project

Personal tool: resume written in markdown, rendered as a web page and tailored PDFs.
Start with `docs/product.md`.

## How we work

- Product first (`docs/product.md`), then decision records (`docs/decisions/`), then implementation, one MVP step at a time.
- Claude drafts, the author decides. Unconfirmed suggestions are labelled proposals; open points stay open.
- Undecided ideas go to `docs/ideas.md`.
- Start small; add structure, tooling or abstraction only once the need is clear.
- Durable context lives in the repo, not in agent-local memory.
- The author owns the visual identity: scaffold structure only, no imposed aesthetic, no CSS framework or UI library.

## Git

- `main` is protected: short-lived branch → PR → squash or rebase merge.
- Conventional Commits for commits and PR titles (the squash commit uses the PR title).
- Branch names mirror the type: `docs/…`, `feat/…`, `ci/…`.
- Push each finished change right away; say when a round is ready for review.

## Tooling

- Run the repo's scripts (`pnpm format`, …) within the mise toolchain, not ad-hoc `npx`/`pnpm dlx`.
- New dependencies and actions: latest stable version, checked at the source (`npm view`, GitHub releases), never from memory.
