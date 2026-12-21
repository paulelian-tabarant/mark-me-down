# 0004. Vite as the build and preview engine

> [!IMPORTANT]
> **Proposed** · 2026-12-21

## Context

The renderer is written in [TypeScript with JSX](0003-typescript-and-jsx.md), which Node can't run without a transform.
The page has to be built to static HTML, and a local preview must reload when `resume.md` is saved and show its errors in the browser.
The [parser/renderer split](0002-separate-parsing-from-rendering.md) means the content is read by our own parser, not by a tool's content layer.

## Options considered

| Option                                 | JSX transform          | Preview with reload                         | Unused weight                                         | Verdict                         |
| -------------------------------------- | ---------------------- | ------------------------------------------- | ----------------------------------------------------- | ------------------------------- |
| Own scripts on a runner (`tsx`)        | ✅                     | ❌ Watcher, server and reload, all to write | None                                                  | too much plumbing               |
| **Vite, with thin scripts of our own** | ✅                     | ✅ Dev server, full reload via a plugin     | Little                                                | ✅ chosen                       |
| Astro                                  | ✅ Via React or Preact | ✅                                          | Its content layer, markdown rendering, `.astro` pages | most of the framework sits idle |

## Decision

Vite transforms the JSX and runs the preview.
Our own scripts wire the parser to the renderer, for the preview and for the static build (Vite's documented pre-render pattern).

```mermaid
flowchart LR
    md["resume.md"] --> parser["Parser"] --> renderer["Renderer<br/><i>JSX</i>"]
    renderer -->|"vite dev"| preview(["Preview<br/>reloads on save"])
    renderer -->|"build script"| html(["Static HTML"])
```

## Consequences

- ✅ No dev server, watcher or reload to write and maintain.
- ✅ Nothing in Vite competes with the parser or the renderer.
- ⚠️ A bundler in the chain, with its own config and upgrades.
- ⚠️ A small plugin is needed so saving `resume.md` reloads the page.
- ⚠️ How format errors reach the browser is not verified yet: to check before this record is accepted.
- ⚠️ The JSX library that renders to HTML (React or Preact) is not decided here: it's a plan-time choice.
