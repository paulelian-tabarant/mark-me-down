# Mark me down

My resume, written in markdown and rendered as a web page and as curated PDFs.

> [!IMPORTANT]
> **Early stage:** product and architecture are being defined, no rendering yet.

```mermaid
flowchart LR
    md["resume.md"] --> web(["Web page<br/>full resume"])
    md --> pdf(["PDFs<br/>curated per application"])
```

What it does and why: [product brief](docs/product/brief.md).

## Quick start

Requires [mise](https://mise.jdx.dev/).

```sh
mise install     # Node and pnpm, at the pinned versions
pnpm install
pnpm format      # format markdown
```

Available scripts: see `package.json`.
