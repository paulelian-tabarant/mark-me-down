import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { within } from "@testing-library/dom";
import { Window } from "happy-dom";
import { buildPage } from "#build/build-page";

// Runs the production build on the given resume.md, in a temporary folder, and returns queries on the page's body.
export async function buildThePage(resumeMd: string) {
  const dir = await mkdtemp(join(tmpdir(), "mark-me-down-test-"));
  try {
    const resumePath = join(dir, "resume.md");
    const outDir = join(dir, "dist");
    await writeFile(resumePath, resumeMd);
    await buildPage({ resumePath, outDir });
    return pageFrom(await readFile(join(outDir, "index.html"), "utf8"));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function pageFrom(html: string) {
  const window = new Window();
  const document = new window.DOMParser().parseFromString(html, "text/html");
  return within(document.body as unknown as HTMLElement);
}
