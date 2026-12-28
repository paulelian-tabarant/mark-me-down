# 0005. Identity in the frontmatter

> [!IMPORTANT]
> **Proposed** · 2026-12-28

## Context

The brief leaves the markdown syntax to decision records, and its identity block is a set of short values: name, headline, location, email, phone, profiles.
The page shows the name first, and the identity grows field by field in later stories.
Each value must be read reliably, and a mistake must be reported with what was expected ([0001](0001-separate-parsing-from-rendering.md)).

## Options considered

| Option                                         | Reading each value                                                    | Verdict                                       |
| ---------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------- |
| **Key/value pairs in the frontmatter**         | ✅ By its key: explicit, links built from the values                  | ✅ chosen                                     |
| Markdown semantics: links typed by their URL   | ⚠️ By the scheme or domain: a custom domain or unknown site breaks it | not robust enough                             |
| Position: line 1 headline, line 2 location…    | ❌ By order: one missing line shifts the rest                         | too fragile                                   |
| A separate file, such as `identity.yml`        | ✅ By its key                                                         | splits the content, so focus is lost          |
| A heading for the name, the rest decided later | ✅ For the name alone                                                 | the name would move once the identity arrives |

## Decision

The identity, name included, is written as key/value pairs in the frontmatter of `resume.md`.
The renderer builds what the values imply, such as an email link from an email.
All the content stays in that one file, as a component keeps its markup, style and logic together.

```markdown
---
name: Paul-Elian Tabarant
---
```

The name is a single value, written as it's shown.
It's split into parts only when something needs one of them.

## Consequences

- ✅ Each identity value is read by its key, and a wrong or missing key can be reported.
- ✅ The name is in its final place from the first story.
- ⚠️ A YAML parser in the chain, with its quirks: a value containing ": " needs quotes.
- ⚠️ GitHub shows the frontmatter as a table above the content, not as a title.
- ⚠️ The conventions for the rest of the content, in the body, are not decided here.
