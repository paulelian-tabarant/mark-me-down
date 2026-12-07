# CV project

A personal tool to write a resume in markdown and render it as a web page and as tailored PDFs.
Read `docs/product.md` first: it describes what the product does and why.

## How we work

1. **Product first.** What the product does is decided in `docs/product.md`, together with the author.
2. **Then structural decisions.** Each architecture choice gets a decision record in `docs/decisions/`.
3. **Then implementation, one MVP step at a time.** Each step is planned from the brief and the accepted decisions, and never introduces product behaviour that isn't in the brief.

Start small, let things grow, and add structure once their shape is clear.
This applies to code, documentation and context alike: one file before a folder, plain prose before templates, no abstraction or tooling ahead of need.
Suggest restructuring when growth makes it useful.

Durable context lives in this repo (this file and `docs/`), not in agent-local memory, so it stays visible, reviewable and shared.

Ideas and open questions that aren't ready to be decided go to `docs/ideas.md`, so nothing worth keeping gets lost.
Never treat an entry there as a decision.
When it's decided, move it to the brief or a decision record and link to it from the idea.

Claude drafts, the author decides.
A document only says "decided" or "accepted" once the author has confirmed it.
Suggestions are labelled as proposals.
Open points stay visibly open.

## Versioning

- `main` is protected: every change goes through a pull request on a short-lived branch.
  Never push to `main` directly.
- Commit messages and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/): `type(optional scope): description`, e.g. `feat(pdf): generate PDF from a selection file`.
  Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci`, `chore`.
- PRs are merged by squash or rebase, never with merge commits, so history stays linear.
  With a squash merge, the PR title becomes the commit on `main`, so it must be a valid conventional commit too.
- Branch names mirror the type: `docs/product-brief`, `feat/pdf-generation`.
- Push each finished change to its branch right away, so the PR always shows the current state.
  Say clearly when a round of work is done and ready for review.

## Dependencies

- Use the latest stable version of every dependency, tool and GitHub Action you add.
  Check it at the source (`npm view <package> version`, `gh api repos/<owner>/<repo>/releases/latest`), never from memory.
- Run commands through the repo's own scripts (`pnpm format`, …) inside the mise toolchain, not ad-hoc `npx`/`pnpm dlx` calls.
- Updates and security fixes are automated: see [decision 0001](docs/decisions/0001-automate-dependency-updates-and-security.md).

## The author owns the visual identity

The author decides the CSS and writes most of it.
Agents may scaffold structure (layout primitives, design tokens with neutral placeholder values, print setup), but must not impose an aesthetic or add a CSS framework or UI component library.

## Writing documentation

All rules for human-targeted markdown and agent context (`docs/`, decision records, READMEs, this file, skills) live in the [living-documentation skill](.claude/skills/living-documentation/SKILL.md).
