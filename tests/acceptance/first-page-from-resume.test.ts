import { describe, expect, test } from "vitest";
import { aResumeMd } from "#support/fixtures";
import { buildThePage } from "#support/steps";

describe("First page from resume.md", () => {
  test("shows the name from the frontmatter, as written", async () => {
    // Given a resume.md with a name in its frontmatter
    const resumeMd = aResumeMd({ name: "Marie-Hélène d'Arcy" });

    // When the page is built
    const page = await buildThePage(resumeMd);

    // Then it shows that name as written
    expect(page.queryByText("Marie-Hélène d'Arcy")).not.toBeNull();
  });
});
