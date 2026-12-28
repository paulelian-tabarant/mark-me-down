import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { aResumeMd, aResumeMdWithFrontmatter } from "#support/fixtures";
import { createTempFolder, renderResumePageFrom, saveResumeMd } from "#support/steps";

describe("First page from resume.md", () => {
  test("shows the name from the frontmatter, as written", async () => {
    // Given a resume.md with a name in its frontmatter
    const folder = await createTempFolder();
    const resumePath = join(folder, "resume.md");
    await saveResumeMd(aResumeMd({ name: "Marie-Hélène d'Arcy" }), resumePath);

    // When the page is built
    const page = await renderResumePageFrom(resumePath);

    // Then it shows that name as written
    expect(page.queryByText("Marie-Hélène d'Arcy")).not.toBeNull();
  });

  test.for([
    { problem: "has no frontmatter", resumeMd: "# Ada Lovelace\n" },
    { problem: "has an empty frontmatter", resumeMd: aResumeMdWithFrontmatter("") },
    { problem: "has no name in its frontmatter", resumeMd: aResumeMdWithFrontmatter("title: Engineer") },
    { problem: "has a name that isn't text", resumeMd: aResumeMdWithFrontmatter("name: 42") },
  ])("refuses a resume.md that $problem", async ({ resumeMd }) => {
    // Given a resume.md that can't give a name
    const folder = await createTempFolder();
    const resumePath = join(folder, "resume.md");
    await saveResumeMd(resumeMd, resumePath);

    // When the page is built
    const build = renderResumePageFrom(resumePath);

    // Then the build fails
    await expect(build).rejects.toThrow();
  });
});
