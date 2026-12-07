# Product brief

> [!IMPORTANT]
> **Draft for review.** Everything here comes from conversations with the author.
> Suggestions not yet confirmed are shown in green _Proposal_ boxes.
> Open questions are listed at the end.
> Terms like _entry_ or _curate_ are defined in the [glossary](glossary.md).

## The problem

I want to keep my resume in markdown: easy to edit, easy to version, readable without any tool.
But I also want it to look like _me_, with a visual identity I design myself, and I need to send a version curated for each application.

Existing tools make me pick one.
Resume builders and formats like JSON Resume keep the content structured but impose their themes or editors.
A hand-made document gives me full control of the look, but every curated version becomes a copy to maintain by hand.
My [current JSON Resume](https://gist.github.com/paulelian-tabarant/26da097f5f54fc37eb34a4252791df6a) is already out of date: it's missing my latest talk and my latest client.

## Who it's for

Me.
It might be opened to other people one day, but for the MVP we deliberately don't design for that: we optimise for my workflow and my content, not for flexibility.

The workflow itself may be what makes it reusable later.
Plain markdown, a statically generated site and a live preview that reloads on save is a widespread pattern, familiar to anyone who has used a static site generator.

People will read what it produces:

- **Recruiters and hiring teams** get a curated PDF.
- **Anyone curious** (peers, people I meet, recruiters doing research) finds the full resume as a web page.

## At a glance

All the content lives in one markdown file.
The web page shows all of it.
Each curated PDF combines that file with a selection saying what to include and in what order.

```mermaid
flowchart LR
    md["resume.md<br/><i>all my content</i>"]
    acme["selection: Acme<br/><i>what to show, in what order</i>"]
    beta["selection: Beta Corp"]
    web(["Web page<br/>full resume"])
    pdfA(["PDF for Acme"])
    pdfB(["PDF for Beta Corp"])

    md --> web
    md --> pdfA
    md --> pdfB
    acme --> pdfA
    beta --> pdfB
```

The two outputs differ in more than format:

|                    | Web page                  | PDF                                    |
| ------------------ | ------------------------- | -------------------------------------- |
| **Audience**       | Anyone, unannounced       | One company, which I chose             |
| **Content**        | Everything                | A selection                            |
| **Life cycle**     | Republished on every push | Generated on demand, sent, not kept    |
| **Where it lives** | Public, online            | My machine, then the recipient's inbox |

> [!NOTE]
> The examples in this brief are illustrative.
> The actual markdown and selection syntax will be settled in a decision record.

## What it does

### Keeping my resume up to date

I open a single markdown file and add my new client mission under my current job.
The conventions are simple enough that I don't need to look anything up: a heading for an entry, a line for dates and place, bullets for highlights.
A live preview in my browser updates when I save.

<details>
<summary><b>Example:</b> my current job in markdown, and where each part lands on the CV</summary>

```markdown
### Consultant & Full Stack Web Developer @ OCTO Technology

2021-10 – present · Lille/Paris, France

Created and evolved Web products across various sectors (public, retail,
entertainment) in teams of 2 to 6 people.

- Delivered crucial MVP pricing features for emergency housing centers in France
- Owned the bootstrapping of Kiabi loyalty middle-office API
- Owned the integration of a new ticket type for Parc Astérix and Musée Grévin
```

On the CV (outline only; the look is designed separately):

```text
┌────────────────────────────────────────────────────────────────┐
│ Consultant & Full Stack Web Developer      Oct 2021 – present  │  ← heading line
│ OCTO Technology                            Lille/Paris, France │  ← heading + date/place line
│                                                                │
│ Created and evolved Web products across various sectors…       │  ← paragraph
│                                                                │
│  • Delivered crucial MVP pricing features for emergency…       │  ← bullets
│  • Owned the bootstrapping of Kiabi loyalty middle-office API  │
│  • Owned the integration of a new ticket type for Parc…        │
└────────────────────────────────────────────────────────────────┘
```

</details>

If I break the structure (a date in the wrong format, an entry missing its company), I'm told right away, in the preview I'm already looking at, which line is wrong and what was expected.
Content that doesn't fit the expected structure is never silently dropped or rendered wrong.

<details>
<summary><b>Example:</b> what the preview shows when a date is wrong</summary>

```text
┌─ resume.md has a problem ──────────────────────────────────────┐
│ Line 14: "2021-13 – present" isn't a valid date.               │
│ Dates are written as year-month, for example 2021-10.          │
│                                                                │
│ The preview will update as soon as the file is fixed.          │
└────────────────────────────────────────────────────────────────┘
```

</details>

A version with a problem never gets published, whether the problem is in my content or in the code that reads and renders it.
Publishing only ships working versions, and the web page keeps its last correct version until things are fixed.
Both are checked: my content against the markdown conventions, and the code against a reference file that must produce the expected page.

### Sending a curated CV

During a job search I send several applications a week.
For each one I describe a selection: which parts of my resume to include and in what order.
Leave out the volunteering, lead with the backend experience, keep only three of the OCTO bullets.
Then I generate the PDF.

Curating means **choosing and ordering**, never rewording.
Every piece of content can be selected or left out the same way: whole sections, entries, single bullets, skills, references.
My single markdown file stays the only place where content is written.

A selection is throwaway: used to generate one PDF, then forgotten.
Whether it's a small file or a query given when generating the PDF is still open.
Selections come after the MVP.

<details>
<summary><b>Example:</b> a selection for a backend role at Acme, and the PDF it produces</summary>

Written here as a file.
A query would express the same choices.

```text
Selection for: Backend developer at Acme

Sections, in this order: Experience, Skills, Education

Experience:
  OCTO Technology, only these bullets:
    - Owned the bootstrapping of Kiabi loyalty middle-office API
    - Owned the creation of an event-driven system for business action side effects
    - Implemented B2B payment flow for leisure park ticketing systems
  PIRVI
  (INRIA left out)
```

The PDF contains only that, in that order:

```text
┌──────────────────────── PDF for Acme ──────────────────────────┐
│ Paul-Elian Tabarant · Software Engineer                        │
│                                                                │
│ EXPERIENCE                                                     │
│   OCTO Technology   (3 of 9 bullets)                           │
│   PIRVI             (all bullets)                              │
│ SKILLS                                                         │
│ EDUCATION                                                      │
└────────────────────────────────────────────────────────────────┘
```

Everything else (summary, volunteering, interests, languages, references) stays in `resume.md` and on the web page, but isn't in this PDF.

</details>

### Being findable on the web

The full resume, with nothing left out, lives on a standalone web page.
When I push a change to git, the page is published automatically.

There's only ever one web version.
Curating is for PDFs: the web page is public, while a PDF goes to one company I chose.
A curated web page would duplicate the PDF and couldn't be truly private.

### Keeping my applications private

My repo and my web page are public, but where I apply is not.
Nothing public (the repo, its history, the site) may reveal which companies I'm applying to or what I sent them.
Since selections are throwaway, nothing about an application is ever stored in the repo.

### Looking like me

The web page and the PDFs share one visual identity (typography, colours, tone), each adapted to its format: the web page reads well on any screen, the PDF is laid out for paper.
I write most of the styling myself, starting from a neutral structure and a few visual references, and designing as I go.

## What the content looks like

What my resume contains, without deciding yet how it's structured:

```mermaid
mindmap
  root((My resume))
    Identity & contact
      Name, headline
      Location
      Email, phone
      Profiles
    Experiences
      Work
      Education
      Volunteering
      Projects
      Talks & publications
    Skills
      by area, with a level
    Other
      Interests
      Spoken languages
      Personal summary
      References
```

- **Experiences** have a title, an organisation, dates, a place, an optional summary and highlights.
- **Skills** carry a level, so a recruiter sees how my skills are distributed: what's sharpest, what's more basic.
- **References** are testimonials, from one line to a paragraph.

All of it must be supported, even if most CVs show only part of it.

How these pieces relate is deliberately left open.
For instance, skills could live inside the experience where I acquired them, the way a front-end component keeps its markup, style and behaviour together, and be gathered into an overview from there.

## Epics: the MVP and after

The MVP is a complete tool whose output is the web page: from markdown to a published, styled page.
Its three pillars: the chain working end to end, all the content, then my style.
Work is planned in these epics: the MVP ones in this order, the later ones ordered once the MVP is done.
The [board](../CONTRIBUTING.md#tasks) tags each story with one of them.

| Epic                       | Outcome                                                                                                                               | Horizon |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| **First page, end to end** | A minimal `resume.md` is published from `main`, with a live preview showing it and its errors; a broken version never gets published. | MVP     |
| **All my content**         | Every part of my resume renders, and my real content has moved in from my old resume.                                                 | MVP     |
| **Look like me**           | A first viable style of my own: minimal, built on CSS foundations I understand, not the final design. Then the address is shared.     | MVP     |
| **Full PDF**               | The full resume as a PDF, from the same content, with my style adapted to paper.                                                      | Later   |
| **Curated PDF**            | A PDF built from a selection; nothing about an application reaches the repo.                                                          | Later   |
| **French and English**     | Both languages maintained.                                                                                                            | Later   |

Across the MVP: English only, and all the content above.
My own `resume.md` is the reference for the markdown conventions: no separate cheat sheet.

**PDFs come after the MVP.** No application is planned soon, and my current resume covers one if needed.
Starting with the web page puts the whole chain in place early, with the "nothing broken gets published" checks running for real.

**French and English** come later: for now English works for both French- and English-speaking companies.
How languages relate to each other, and how selections work across them, will be decided then.

## Out of scope for now

- Rewording content per application.
- **A photo.** Easy to add later, not core to what this does.
- **Designing for other users.** It may be opened up one day, but the MVP has no accounts, no online editor, no themes for others, and no flexibility added "just in case".
- An interactive picker for building selections.

## Open questions

To tackle soon:

1. **Client missions.** At a consulting firm, my work is really a series of client missions under one employer.
   Is a mission its own level of content, with its own dates, that I can pick or leave out on its own?
   Or is it just a group of bullets?
   To settle when experiences are first rendered.
2. **Contact details on the web.** Should my phone number and email appear on a public page, or only on the PDFs I send?
   To settle before the web page's address is shared.
   The repo is public: anything written in `resume.md` is public, whatever the page shows.

Later:

3. **How content pieces relate**, e.g. skills inside experiences or on their own (see [What the content looks like](#what-the-content-looks-like)).
