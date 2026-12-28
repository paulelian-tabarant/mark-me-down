# 0003. Vite as the build and preview engine

> [!IMPORTANT]
> **Proposed** · 2026-12-27

## Context

The renderer is written in [TypeScript with JSX](0002-typescript-and-jsx.md), which Node can't run without a transform.
The page has to be built to static HTML, and a local preview must reload when `resume.md` is saved and show its errors in the browser.
The [parser/renderer split](0001-separate-parsing-from-rendering.md) means the content is read by our own parser, not by a tool's content layer.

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

The static build runs in Node, which reads our `.ts` files by deleting their types.
Vite compiles only the renderer, because of its JSX, once per build.

```mermaid
flowchart LR
    subgraph node["Node runs the .ts as is"]
        md["resume.md"] --> parse["parseResume"] --> data["Resume<br/><i>typed data</i>"]
        write["writeFile"]
    end

    subgraph vite["Vite compiles, once per build"]
        src["renderer/render-page.tsx<br/><i>JSX, React</i>"] --> bundle["renderer bundle<br/><i>plain JS, temp folder</i>"]
    end

    data --> render["renderPage(resume)<br/><i>renderToStaticMarkup</i>"]
    bundle --> render
    render --> write --> html(["dist/index.html"])
```

## Consequences

- ✅ No dev server, watcher or reload to write and maintain.
- ✅ Nothing in Vite competes with the parser or the renderer.
- ✅ Format errors are shown by our own page, so the preview needs nothing from Vite for them.
- ⚠️ A bundler in the chain, with its own config and upgrades.
- ⚠️ A small plugin is needed so saving `resume.md` reloads the page.
- ⚠️ The JSX library that renders to HTML (React or Preact) is not decided here: it's a plan-time choice.
