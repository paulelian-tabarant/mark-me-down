# Ideas and things to decide

A place to capture ideas, directions and open technical questions before they're decided, so good ideas aren't lost along the way.

Nothing here is a decision.
When something gets decided, it moves to the [product brief](product.md) (what the product does) or to a [decision record](decisions/README.md) (how it's built), and its entry here links to it.

Each entry has a status:

- 💡 **Idea:** worth keeping in mind, nobody has committed to it.
- ❓ **Open question:** we know it needs an answer, not yet when.
- ✅ **Decided:** kept briefly with a link to where it was decided.

## Architecture

### 💡 Three building blocks: content, parser, renderer

The product already seems to split into three parts with clear responsibilities:

```mermaid
flowchart LR
    content["<b>Content</b><br/>plain markdown files"]
    parser["<b>Parser</b><br/>reads markdown into<br/>structured resume data"]
    renderer["<b>Renderer</b><br/>turns resume data into<br/>a web page or a PDF"]

    content --> parser --> renderer
```

- **Content** is only markdown.
  It knows nothing about how it's read or displayed.
- **Parser** knows the markdown conventions and produces structured resume data, or tells exactly what's wrong.
- **Renderer** only sees structured data, never markdown.
  The web page and the PDF are two renderings of the same data.

This could become the first architecture guideline, once confirmed in a decision record.
It would also give selections a natural place: something applied to the structured data between the parser and the renderer.

### 💡 Two publishing layers

The web page and the PDF have different audiences and life cycles (see the table in the [brief](product.md#at-a-glance)).
Architecturally, that suggests one content and one parser, with two output paths on top.

### ❓ What do the guardrails check?

"Nothing broken gets published" can be guaranteed in two complementary ways:

1. **Checking the content:** my markdown follows the conventions the parser expects (valid dates, every entry has an organisation, and so on).
   This catches mistakes in what I write.
2. **Checking the code:** the parser and renderer do their job correctly, e.g. a reference markdown file produces the expected data and the expected rendering.
   This catches mistakes in the logic.

Probably both, since the pipeline ships content and code together, but how each one works is still open.

### ❓ How is the PDF produced?

The likely option is printing the same HTML and CSS as the web page, with print-specific styles (page size, breaks, density).
That keeps one visual identity in CSS I write myself, and makes the PDF a layer on top of the web page, which is what makes "web first" a natural order.

The alternative is a dedicated document engine (e.g. Typst or LaTeX).
It's better at typography and pagination, but would mean a second styling system and a separate rendering path.
To settle in a decision record before work on the PDF starts.

### ✅ Pin the Node version

Done earlier than planned: `mise.toml` pins Node and pnpm for both local development and CI, and Renovate keeps them up to date.
See [PR #2](https://github.com/paulelian-tabarant/markdown-me/pull/2).

### 💡 Block vulnerable dependencies in CI

Dependabot alerts and Renovate react after a vulnerable dependency is merged: alert, then fix PR.
A `pnpm audit` step in CI would prevent it instead, by failing the PR that introduces it.
Little value while Prettier is the only dependency; add it with the first PR that brings the stack.

### 💡 A board for feature iterations

Not needed while the roadmap is a short list of epics in the docs.
Once it outgrows that: GitHub Issues + Projects (kanban, linked to PRs), or Beads if a local-first tracker fits better.

### 💡 Repo settings as code

Branch protection, auto-merge and security settings live in GitHub's settings, outside the repo, so they can drift unnoticed.
Versioning them (e.g. a settings file applied by an app or by CI) would bring them under the same review as the code.

## Product

### ❓ Selection: a file or a query?

A selection could be a small file per application, kept and versioned, or a query given when generating a PDF ("experience and skills, backend bullets only").
It might also come after the MVP.
See the [brief](product.md#sending-a-tailored-cv).

Either way, selections name companies, and the repo is public.
A file would have to live outside the repo or be ignored by git; a query leaves no trace by default.
See [Keeping my applications private](product.md#keeping-my-applications-private).

### ✅ Tailored web pages: no

Considered and rejected.
The web page is public, so a tailored version couldn't be truly private, and it would duplicate the PDF the company already has.
See [Being findable on the web](product.md#being-findable-on-the-web).

### 💡 Opening the tool to others

Not a goal for the MVP.
The workflow (markdown, a static site, live preview) is common enough that it might make the tool reusable without designing for it.
Worth revisiting once the MVP is done.

### 💡 Several languages

French and English, both maintained, after the MVP.
Open sub-questions: one file per language or shared structure with translations, and whether a selection applies across languages.
See the [brief](product.md#out-of-scope-for-now).
