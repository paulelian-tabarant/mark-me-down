# Product brief

> **Status: draft for review.** Everything here comes from conversations with the author. Points marked *proposal* are suggestions not yet confirmed. Open questions are listed at the end.

## The problem

I want to keep my resume in markdown: easy to edit, easy to version, readable without any tool. But I also want it to look like *me*, with a visual identity I design myself, and I need to send a version tailored to each application.

Existing tools make me pick one. Resume builders and formats like JSON Resume keep the content structured but impose their themes or editors. A hand-made document gives me full control of the look, but every tailored version becomes a copy to maintain by hand. My current JSON Resume is already out of date: it's missing my latest talk and my latest client.

## Who it's for

Me, and only me. It's a personal tool, not a product for other people. That means we optimise for my workflow and my content, not for flexibility.

People will read what it produces:
- **Recruiters and hiring teams** get a tailored PDF.
- **Anyone curious** (peers, people I meet, recruiters doing research) finds the full resume as a web page.

## What it does

### Keeping my resume up to date
I open a single markdown file and add my new client mission under my current job. The conventions are simple enough that I don't need to look anything up: a heading for an entry, a line for dates and place, bullets for highlights. A live preview in my browser updates when I save.

If I break the structure (a date in the wrong format, an entry missing its company), I'm told right away which line is wrong and what was expected. Content that doesn't fit the expected structure never gets silently dropped or rendered wrong.

### Sending a tailored CV
During a job search I send several applications a week. For each one I create a small selection file that says which parts of my resume to include and in what order: leave out the volunteering, lead with the backend experience, keep only three of the OCTO bullets. Then I generate the PDF.

I never reword content for one application. Tailoring means **choosing and ordering**, not rewriting. My single markdown file stays the only place where content is written.

### Being findable on the web
The full resume, with nothing left out, lives on a standalone web page. When I push a change to git, the page is published automatically.

### Looking like me
The web page and the PDFs share one visual identity (typography, colours, tone), each adapted to its format: the web page reads well on any screen, the PDF is laid out for paper. I write most of the styling myself, starting from a neutral structure and a few visual references, and designing as I go.

## What the content looks like

From my current resume, the content has three shapes:

- **Entries with highlights:** jobs, education, volunteering, and later projects and talks. Each has a title, an organisation, dates, a place, an optional summary and a list of bullets.
- **Grouped short items:** skills by area, interests by theme, spoken languages. A group name, maybe a level, and a list of keywords.
- **Free text:** a short personal summary (currently a quote), and longer texts such as a reference.

Identity and contact details (name, headline, location, email, phone, profiles, photo) sit apart from the sections.

All these section types must be supported, even if most CVs show only some of them.

## MVP

- English only.
- All section types above.
- Live preview while editing.
- Clear errors when the markdown doesn't match the conventions, plus a short reference of the conventions.
- PDF generation, full or from a selection file.
- The full resume as a web page, published automatically on push.

**Suggested order** *(proposal)*. Most of the work is shared between web and PDF, so the first step builds that shared core:
1. Markdown → checked content → a page in live preview.
2. A PDF of the full resume.
3. Selection files for tailored PDFs.
4. Web page polish and automatic publishing.

This gives me a usable PDF at step 2, which is what matters during a job search.

## Out of scope for now

- **Several languages.** I'll need both French and English eventually, but for now English works for both French- and English-speaking companies. How languages relate to each other, and how selections work across them, will be decided later.
- Rewording content per application.
- Anyone other than me using the tool: no accounts, no online editor, no themes for others.
- An interactive picker for building selections. A text file is enough.

## Open questions

1. **Client missions.** At a consulting firm, my work is really a series of client missions under one employer. Is a mission its own level of content, with its own dates, that I can pick or leave out on its own? Or is it just a group of bullets?
2. **Contact details on the web.** Should my phone number and email appear on a public page, or only on the PDFs I send?
3. **Photo.** It depends on the target, but which way: in some PDFs and not others? On the web? Is it a choice made in the selection file?
4. **Keeping selection files.** PDFs won't be kept. Should selection files be committed to the repo as a record of what each application received, or thrown away?
5. **Skill levels.** My current resume rates each skill group (beginner → advanced). Keep that, or drop it?
6. **References.** Do long testimonials belong in the resume (maybe only in some PDFs), or do they go away?
