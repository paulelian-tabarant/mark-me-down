# markdown me

My resume, written in markdown and rendered as a web page and as tailored PDFs.

> [!IMPORTANT]
> **Early stage:** product and architecture are being defined, no rendering yet.

```mermaid
flowchart LR
    md["resume.md"] --> web(["Web page<br/>full resume"])
    md --> pdf(["PDFs<br/>tailored per application"])
```

What it does and why: [product brief](docs/product.md).

## Quick start

Requires [mise](https://mise.jdx.dev/).

```sh
mise install     # Node and pnpm, at the pinned versions
pnpm install
pnpm format      # format markdown
```

Available scripts: see `package.json`.
