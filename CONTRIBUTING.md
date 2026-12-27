# Contributing

## Principles

- **Product first, then decisions, then code.**
  What the product does lives in the [brief](docs/product.md), why it's built a certain way in [decision records](docs/decisions/), undecided ideas in [`docs/ideas/`](docs/ideas/).
  Implementation comes one MVP step at a time and never adds behaviour the brief doesn't describe.
- **Start small.** Add structure, tooling or abstraction once the need is clear, not before.
- **The author owns the visual identity.** Contributions scaffold structure only: no imposed aesthetic, no CSS framework, no UI library.
- **Deterministic rules are enforced by tooling**, not written down.
  If a rule can be checked automatically (formatting, structure), it belongs in a linter or CI, not in this file.
- **Improve the guardrails as you work.** Context or a check noticed missing during a task is added in that task, not postponed.
  Like refactoring in TDD, it's part of the work, not a task of its own, even when it mixes kinds of changes in one PR.

## Workflow

```mermaid
flowchart LR
    branch["short-lived branch<br/><i>docs/…, feat/…, ci/…</i>"] --> pr["pull request"] --> review["author reviews"] --> merge(["squash or rebase<br/>into main"])
```

- `main` is protected: every change goes through a PR and CI must pass.
- Only the author decides to merge, after reading the PR.
  Agents draft and push; a permission prompt in `.claude/settings.json` makes the author approve any merge they run.
- Commits and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/).
  The squash commit takes the PR title, so it must follow the convention too.
- The author's own extra type, `ai:`, marks changes to agent context (skills, agent instructions).
- Before merging, update the PR title and description to match the final content: the squash commit on `main` takes both.

## Tasks

Planned work is tracked on the [project board](https://github.com/users/paulelian-tabarant/projects/2), outside the repo.
There's no dated roadmap: without a deadline, dates would only go stale.

Work is planned in **epics**: user-facing outcomes, each with a horizon (MVP or Later), defined in [epics](docs/epics.md).
Only the epic being worked on is split into **stories**, and a story is detailed only right before it's picked up.
Writing every story in full up front costs time, and most would change before anyone starts them.

```mermaid
flowchart LR
    epic["epic<br/><i>in epics, coarse</i>"] --> split["split into stories<br/><i>title and intent</i>"] --> refine["refine the next one<br/><i>purpose, scope, done when</i>"] --> build["build"] --> done(["merged"])
```

```
Todo ──► Ready ──► In Progress ──► Done
 │         │
 │         └─ refined: enough to pick it up from scratch
 └─ a title and a few lines of intent
```

- One draft card per story, with its `Epic` field set to an epic from [epics](docs/epics.md).
  Epics have no cards: that file is their only source.
- A card becomes an issue only when it needs more (discussion, details).
- A story is done when its crucial behaviour is covered by automated tests that CI runs: a failing check blocks publishing.
  The exceptions are checked by hand once: the pipeline itself (CI and publishing configuration), and tooling scripts (helpers around the work, not the product), whose tests would cost more upkeep than they protect.
- Move the card when work starts, and to Done once its PR is merged, ending its notes with `**Done in:** #<PR> (<merge commit>)`.
- A new thought goes where it fits: a story for the current epic, an open question in the brief, or [ideas](#ideas) if it fits no epic yet.

## Tooling

- Tool versions are pinned in `mise.toml`, so local and CI use the same ones.
- Use the repo's scripts (`package.json`) rather than ad-hoc commands.
- Every check is a `package.json` script, and CI only calls scripts, so anything CI checks runs the same way locally.
- Scripts are JavaScript, the same runtime as the rest of the toolchain; shell only for one-liners in `package.json`.
- A new dependency or action starts at its latest stable version, checked at the source, never from memory.
- Updates are automated by Renovate (see [decision 0001](docs/decisions/0001-automate-dependency-updates-and-security.md)).

## Documentation

Docs follow living documentation principles (Cyrille Martraire, _Living Documentation_, 2019): they stay true because they never duplicate a source of truth.

### Where to record something

Prefer structure or naming.
A comment or metadata at the source comes only when they can't carry it.
Otherwise, pick the document that answers your question.

```mermaid
flowchart TD
    k["Something to record"] --> q0{"About code or config?"}
    q0 -->|yes| q1{"Can structure or naming carry it?"}
    q1 -->|yes| rename["Restructure / rename"]
    q1 -->|no| comment["Comment or metadata at the source<br/><i>(the exception)</i>"]
    q0 -->|no| q2{"What is it?"}
    q2 -->|"what the product does"| brief["docs/product.md"]
    q2 -->|"which word to use"| glossary["docs/glossary.md"]
    q2 -->|"what's planned, in what order"| epics["docs/epics.md"]
    q2 -->|"why it's built this way"| adr["docs/decisions/"]
    q2 -->|"not decided yet"| ideas["docs/ideas/"]
```

### How to write it

- **One source per fact.** Link to the file that holds a value instead of copying it.
  Link only when the reader needs it: every cross-reference is something to keep in sync.
- **Name categories by meaning**, not by listing their current members ("decision records", not each file or path): lists go stale as the repo changes.
- **Written for people** who weren't in the conversation: short, the _why_ before the what, visual where it helps (tables, diagrams, examples).
- **Open stays open.** Undecided points are marked as open questions; unconfirmed suggestions go in a `> [!TIP]` box starting with **Proposal:**.
- **Decision records** follow the existing ones in `docs/decisions/`.
  A record is **Proposed** from the moment it's taken, and **Accepted** in the PR whose code proves it, adjusted if building changed it.
  An accepted record is never rewritten: a new one supersedes it.
  CI fails while a record stays proposed for too many merged PRs; the limit lives in `scripts/decisions.js`.

### Ideas

`docs/ideas/` keeps thoughts that come up during work but aren't for now, so they're not forgotten.
Most won't survive: that's expected.

```mermaid
flowchart LR
    new["new idea<br/>one file, reviewed: today"] --> wait["… too many merged PRs …"] --> triage{"triage"}
    triage -->|keep| new
    triage -->|promote| dest["brief or decision record<br/>(idea file deleted)"]
    triage -->|"nobody defends it"| gone(["delete"])
```

- One file per idea, with `status`, `area` and `reviewed` in its frontmatter.
- CI fails while an idea goes untriaged for too many merged PRs, so triage happens as part of whichever PR is open.
  Valid values and the limit live in `scripts/ideas.js`.
- `pnpm ideas:prune` deletes every idea over the limit, by hand only.
  Deleting doesn't promote: promote or keep what's worth it first.
