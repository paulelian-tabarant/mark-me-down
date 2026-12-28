# 0004. Acceptance tests on the production build

> [!IMPORTANT]
> **Proposed** · 2026-12-28

## Context

A story's scenarios must be [automated by default](../../../CONTRIBUTING.md#tasks), and every later story will be tested the same way as the first one.
The product is a static page built from `resume.md` by [our own scripts and Vite](0003-vite-as-build-and-preview-engine.md), through a [parser separate from the renderer](0001-separate-parsing-from-rendering.md).
The tests should survive a change of parser or JSX library, and stay close to what gets published.

## Options considered

| Option                                  | Close to what's published | Survives a parser or renderer change | CI cost                  | Verdict                                  |
| --------------------------------------- | ------------------------- | ------------------------------------ | ------------------------ | ---------------------------------------- |
| Unit tests on parser and renderer       | ❌ Parts, not the chain   | ❌ Tied to their interfaces          | None                     | for TDD inside a step, not for scenarios |
| **Build, then query the HTML as a DOM** | ✅ The published files    | ✅ Only the output counts            | A build, about a second  | ✅ chosen                                |
| Same, with a text search on the HTML    | ✅                        | ✅                                   | None                     | passes on a `<title>` or a comment       |
| Browser tests (Playwright)              | ✅✅ Real rendering       | ✅                                   | Browser download, server | nothing needs a browser yet              |
| Test the dev server build               | ❌ Differs from `build`   | ✅                                   | None                     | tests what isn't published               |

## Decision

A scenario is an acceptance test that runs the production build on a sample `resume.md` it writes, into a temporary folder.
It reads the generated HTML, queries it with Testing Library, and asserts on what the reader sees: the text, not the page structure, unless the scenario states it.
Vitest runs it.

```mermaid
flowchart LR
    fixture["sample resume.md<br/><i>written by the test</i>"] --> build["production build<br/><i>into a temp folder</i>"] --> html["index.html"] --> dom["DOM"] --> assert(["Testing Library<br/>query"])
```

The tests stay as close to production as possible, unless that makes them cumbersome.
The build therefore takes the path of its `resume.md` and of its output folder, so a test controls both.

A test reads like its scenario: Given / When / Then, named in the words of the story's card.
Each step is a function named after the product's behaviour, shared between tests when they need the same one.
How the step is done (the temporary folder, the build call, the DOM) stays inside it.
A step that builds test data takes a partial object and fills in the rest, so no test depends on a field it doesn't care about.

## Consequences

- ✅ A test fails only when the published page changes, not when the parser or the JSX library does.
- ✅ The tests check the files that get published, so they guard publication.
- ✅ No browser in CI.
- ✅ A change in how a step is done is made in one place, not in every test.
- ⚠️ A build per test run: seconds, not milliseconds.
- ⚠️ Nothing runs the link between a card's scenario and its test: the names are the only one, so they are kept aligned by hand.
- ⚠️ A DOM implementation without layout: "shown" means "in the rendered text", not "visible on screen".
- ⚠️ The build entry point has to take its input and output paths.
- ⚠️ The DOM library (happy-dom or jsdom) and the way the test calls the build are plan-time choices.

> [!TIP]
> **Proposal:** revisit with browser tests when a scenario depends on rendering or on a running server, such as the preview that reloads on save, or styling that hides content.
