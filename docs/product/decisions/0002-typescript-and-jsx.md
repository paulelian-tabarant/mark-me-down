# 0002. TypeScript and JSX

> [!IMPORTANT]
> **Proposed** · 2026-12-21

## Context

The renderer turns resume data into HTML, and it's the first substantial code in the repo.
The author knows JSX best and finds it the most intuitive way to render dynamic data.
The [parser/renderer decision](0001-separate-parsing-from-rendering.md) makes the data a typed object, which is worth checking across the code.

## Options considered

| Option                           | Typed                      | Runs in Node without a transform | Feels like                   |
| -------------------------------- | -------------------------- | -------------------------------- | ---------------------------- |
| JavaScript with JSDoc types      | ✅ Editor only, no check   | ✅ Yes                           | Plain JS, types in comments  |
| **TypeScript with JSX**          | ✅ Checked with `tsc`      | ❌ JSX needs a transform         | What the author knows best   |
| TypeScript with tagged templates | Partly: markup not checked | ✅ Yes                           | JSX-like, written in strings |
| MDX (Markdown with embedded JSX) | Partly                     | ❌ Needs a transform             | Mixes content and markup     |

MDX is ruled out: it mixes content and markup in one file, while `resume.md` stays plain Markdown that our own parser reads ([0001](0001-separate-parsing-from-rendering.md)).

## Decision

TypeScript, with JSX for the renderer: `.tsx` files, type-checked like the rest.

Checked on the pinned Node (26.14.0):

| File   | Runs directly                          |
| ------ | -------------------------------------- |
| `.ts`  | ✅ Types are stripped on the fly       |
| `.tsx` | ❌ Syntax error: JSX isn't transformed |

So JSX needs one transform step, and TypeScript needs `tsc --noEmit` as a check.
Which tool does the transform is not decided here: it's a plan-time choice.

## Consequences

- ✅ Types are checked across the parser, the data and the renderer.
- ✅ JSX is the language the author writes best.
- ⚠️ A transform and a type check are added to the tooling, two dependencies to keep current.
- ⚠️ JSX is not runnable as is, so every script that renders needs the transform first.
