---
status: idea
area: architecture
reviewed: 2026-12-07
---

# Two publishing layers

The web page and the PDF have different audiences and life cycles: public and complete vs private and selected.
Architecturally, that suggests one content and one parser, with two output paths on top.
