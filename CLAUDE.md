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

Every human-targeted markdown file (`docs/`, decision records, READMEs) is written for people: a reader who wasn't in the conversation, including the author six months from now.

**Living documentation.** The code and its config files are the source of truth for *what* the system does.
Docs hold only what they can't express: the product intent, the *why* behind decisions, and ideas.
- Never copy values that live in a file (versions, settings, rules). Link to the file instead.
- Prefer documentation derived from the code (or architecture as code, once relevant) over hand-written descriptions that can drift.
- Write evergreen content: stable knowledge, not details that change with every commit.
- When something can only live outside the repo (e.g. GitHub settings), say so explicitly where it's documented.
- Reference: Cyrille Martraire, *Living Documentation* (Addison-Wesley, 2019).

**For all human-targeted markdown**

- Plain prose first.
  Use tables and lists where they help, not by default.
- Explain why, not just what.
- Keep each document short: if it takes more than about 5 minutes to read, split it.
- No machine-oriented phrasing: no SHALL/MUST requirement syntax, no scenarios, no instructions to tools.
- Link between documents instead of repeating content.
- Mark open questions as open.
  Never decide them quietly.
- Show, don't just tell: add an example or a diagram wherever prose alone would make the reader imagine something.
  Examples use real content when possible and are labelled illustrative when they hint at something undecided (syntax, formats).
- Use GitHub's rendering features where they help reading:
  - Alerts: `> [!IMPORTANT]` for document status, `> [!TIP]` starting with **Proposal:** for unconfirmed suggestions, `> [!NOTE]` for side remarks.
  - `<details>` blocks to fold long examples under a one-line summary, so the main text reads on its own.
  - Mermaid diagrams when structure or flow is clearer drawn than written.
    Skip decorative ones (no gantt without real dates, no invented scores).
- Write prose one sentence per line, so raw files read well and diffs and review comments point at single sentences.
  Break a long sentence at a natural pause (after a comma, before a clause), and indent continuation lines in lists.
- Run `pnpm format` before committing markdown. CI checks formatting on every PR.
- Visual outlines stay structural (boxes, order, placement), never styled.
  The look is the author's to design.

**Product brief** (`docs/product.md`)

- Describes behaviour and experience, never technology.
- Sections: the problem, who it's for, what it does (main uses as short stories), MVP scope and order, out of scope, open questions.

**Decision records** (`docs/decisions/NNNN-short-title.md`)

- One decision per file, about one page, using `docs/decisions/_template.md`.
- Status: proposed → accepted → superseded (link to the record that replaces it).
  Accepted records are never rewritten.
  A new record supersedes them.
- `docs/decisions/README.md` lists every record in one line.
  It's the architecture overview a newcomer reads first.
