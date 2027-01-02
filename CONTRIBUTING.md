# Contributing

## Principles

- **Product first, then decisions, then code.**
  What the product does lives in the [brief](docs/product/brief.md), why it's built a certain way in decision records, for the [product](docs/product/decisions/) and the [harness](docs/harness/decisions/), open product questions in its [open questions](docs/product/brief.md#open-questions), undecided ideas in [`docs/ideas/`](docs/ideas/).
  Implementation comes one MVP step at a time and never adds behaviour the brief doesn't describe.
- **Start small.** Add structure, tooling or abstraction once the need is clear, not before.
- **Deterministic rules are enforced by tooling**, not written down.
  A rule a tool can check lives in the tool's config: prose works only while it's remembered, and drifts from what's enforced.
  Prose keeps the why.
- **Improve as you work.** A guardrail, a piece of context or a small decision noticed during any step (building, review, refinement) is taken there, not postponed, even when the task doesn't cover it.
  Like refactoring in TDD, it's part of the work, not a task of its own, even when it mixes kinds of changes in one PR.
  It stays small: reviewable with the PR, and manageable without losing sight of the task's purpose.
  Otherwise it becomes a story or an idea.

## Workflow

```mermaid
flowchart LR
    branch["short-lived branch<br/><i>docs/…, feat/…, ci/…</i>"] --> pr["pull request"] --> review["author reviews"] --> merge(["squash or rebase<br/>into main"])
```

- `main` is protected: every change goes through a PR and CI must pass.
- Only the author decides to merge, after reading the PR.
  Agents draft and push; a permission prompt makes the author approve any merge they run.
  The exception is the dependency updates that Renovate merges on its own, as [harness decision 0001](docs/harness/decisions/0001-automate-dependency-updates-and-security.md) sets.
- Commits and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/).
  The squash commit takes the PR title, so it must follow the convention too.
  CI checks the title (`pnpm pr-title:check`); the allowed types are in `scripts/check-pr-title.js`.
- The author's own extra type, `ai:`, marks changes to agent context (skills, agent instructions).
- Before merging, update the PR title and description to match the final content: the squash commit on `main` takes both.

## Tasks

Planned work is tracked on the [project board](https://github.com/users/paulelian-tabarant/projects/2), outside the repo.
There's no dated roadmap: without a deadline, dates would only go stale.
Not every change has a card: an upgrade, a refactoring or a small improvement goes through a PR without one.
A change that has a card follows its lifecycle: Todo → Ready → In Progress → Done.
A story is **Ready** only once it's refined, **In Progress** when work starts, and **Done** once its PR is merged.
The board commands are in `update-board`.

Work is planned in **epics**: user-facing outcomes, each with a horizon (MVP or Later), defined in [epics](docs/product/epics.md).
Only the epic being worked on is split into **stories**, and a story is **refined** only right before it's picked up.
Writing every story in full up front costs time, and most would change before anyone starts them.

```mermaid
flowchart LR
    epic["epic<br/><i>in epics, coarse</i>"] --> split["split into stories<br/><i>title and intent</i>"] --> refine["refine the next one<br/><i>purpose, scope, done when</i>"] --> build["build"] --> done(["merged"])
```

- One draft card per story, with its `Epic` field set to an epic from [epics](docs/product/epics.md).
  Epics have no cards: that file is their only source.
- A card becomes an issue only when it needs more (discussion, details).
- A story is done when its crucial behaviour is covered by automated tests that CI runs: a failing check blocks publishing.
  The exceptions are checked by hand once: the pipeline itself (CI and publishing configuration), and tooling scripts (helpers around the work, not the product), whose tests would cost more upkeep than they protect.

## Harness

The harness, the context and guardrails that structure how we work, follows the [harness decision records](docs/harness/decisions/).
This guide doesn't repeat them.

- **What they hold:** the choices that organise steering and guardrails, such as how checks run, where scripts live, how ideas are kept, each with its why and the options weighed.
- **What they're for:** one source for these rules.
  Read them before changing a check, a script, a skill or how ideas are kept.
- **What goes in:** a harness choice that passes the [test for a record](#worth-a-record), written with it in the PR that takes it.
  Any other stays in its PR.

## Writing code and tests

The first code and tests set the model that every later one copies, so they get the most care.
What can be checked by a tool is in its config, the layout and the test approach are in decision records ([0007](docs/product/decisions/0007-source-layout-in-layers.md), [0004](docs/product/decisions/0004-acceptance-tests-on-the-production-build.md)): this section holds the conventions that are neither.

- **A test reads from level 0.** Someone who opens it understands the behaviour without opening another file: Given / When / Then, named in the words of the story's card.
- **Steps hide how, and say what.** A step is a function named after the product's behaviour, shared by the tests that need it.
  Setup and plumbing stay inside the steps.
- **A fixture shows only what the behaviour needs.** It takes a partial object and fills in the rest, so no test depends on a field it doesn't care about.
  A test asserts only on the values it set, never on a default.
- **Cases that share their steps and differ only by data are one `test.for`** with named rows; otherwise, one test each.
- **Types are declared by name**, not inline in a signature.
- **Functions start with a verb** about what they do.
  The exception is a fixture, a test object with no side effect (no file read, no network call), named `a…` (`aResumeMd`).
- **No snapshots.** They record an output instead of stating a behaviour.

## Tooling

- Tool versions are pinned in `mise.toml`, so local and CI use the same ones.
- A new dependency or action starts at its latest stable version, checked at the source, never from memory.
- Updates are automated by Renovate (see [harness decision 0001](docs/harness/decisions/0001-automate-dependency-updates-and-security.md)).
- The `format` and `format:check` scripts set `PRETTIER_DEBUG=1`.
  Prettier formats a markdown file's front matter as embedded YAML, and by default it swallows a parse error there and reports the file as formatted.
  With the flag it fails instead, so a skill or an idea with broken front matter can't pass.

## Documentation

Docs follow living documentation principles (Cyrille Martraire, _Living Documentation_, 2019): they stay true because they never duplicate a source of truth.

### Where to record something

Prefer structure or naming.
A comment or metadata at the source comes only when they can't carry it.
Otherwise, answer three questions in order:

1. **Shared?** Would a teammate, or the author on another machine, need it to work the same way here?
   If not, it's personal: `~/.claude/CLAUDE.md` for all projects, `settings.local.json` for this repo on this machine.
2. **Code or not?** For code or config, restructure or rename first.
3. **Knowledge or methodology?** Knowledge says what's true and why; methodology says how we work, for people or for agents.
   Not decided yet: a product question with a trigger goes in the brief's open questions, or on the card of the story that settles it; anything else is an idea.

Knowledge is about the **product** or the **harness**, each with its folder: `docs/product/` and `docs/harness/`.
Product is the app and what it needs to exist, dependencies included.
Harness is what complements the product: the context and the deterministic guardrails that structure how the repo is worked on, so the developer's attention goes where it adds the most value ([harness glossary](docs/harness/glossary.md)).
Test: without it, software would still ship reliably.

#### Worth a record

A decision gets a record when both hold:

1. **It matters beyond its own code:** it's costly to reverse, or it shapes later choices (structure, dependencies, interfaces).
2. **It's worth explaining:** real alternatives were weighed and the code can't show why.

Otherwise the why goes in the PR description.

```mermaid
flowchart TD
    k["Something to record"] --> q0{"Shared in the repo?"}
    q0 -->|"no: personal"| personal["~/.claude/CLAUDE.md<br/><i>or settings.local.json</i>"]
    q0 -->|yes| q1{"About code or config?"}
    q1 -->|yes| q1b{"Can structure or naming carry it?"}
    q1b -->|yes| rename["Restructure / rename"]
    q1b -->|no| comment["Comment or metadata at the source<br/><i>(the exception)</i>"]
    q1 -->|no| q2{"Knowledge or methodology?"}
    q2 -->|knowledge| qk{"What is it?"}
    qk -->|"what the product does"| brief["docs/product/brief.md"]
    qk -->|"what's planned, in what order"| epics["docs/product/epics.md"]
    qk -->|"a product question, with a trigger"| brief
    qk -->|"a product question, a story settles"| card["story card<br/><i>Open: …</i>"]
    qk -->|"which word to use"| glossary["glossary.md<br/><i>in docs/product/ or docs/harness/</i>"]
    qk -->|"worth a record"| adr["decisions/<br/><i>in docs/product/ or docs/harness/</i>"]
    qk -->|"not decided yet"| ideas["docs/ideas/"]
    q2 -->|methodology| qm{"How do we work?"}
    qm -->|"not decided yet"| ideas
    qm -->|"for people"| contributing["CONTRIBUTING.md"]
    qm -->|"for agents, every task"| claude["CLAUDE.md"]
    qm -->|"for agents, a procedure"| skills[".claude/skills/"]
```

### How to write it

- **One source per fact.** Link to the file that holds a value instead of copying it.
  Link only when the reader needs it: every cross-reference is something to keep in sync.
  A pointer to a section, in the docs or in a skill, is a markdown link with its anchor, so `pnpm links:check` fails when the target moves.
- **Generate what the code can state.** A doc a tool derives from the code stays in sync without upkeep, where a hand-written one has its own lifecycle.
  Prefer it when such a tool exists; hand-written docs keep what code can't say, the _why_.
- **Name categories by meaning**, not by listing their current members ("decision records", not each file or path): lists go stale as the repo changes.
- **Written for people** who weren't in the conversation: short, the _why_ before the what, visual where it helps (tables, diagrams, examples).
- **Agent context points to the human docs**, not the other way round: a rule a person needs lives in the human docs, and `CLAUDE.md` or a skill points to it.
  `pnpm agent-context:check` fails on a human doc that links to agent context.
- **Open stays open.** Undecided points are marked as open questions; unconfirmed suggestions go in a `> [!TIP]` box starting with **Proposal:**.
