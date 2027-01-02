import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { within } from "@testing-library/dom";
import { Window } from "happy-dom";
import { onTestFinished } from "vitest";
import { buildWebPage } from "#commands/build-web-page";

// A temporary folder, removed when the test finishes.
export async function createTempFolder(): Promise<string> {
  const folder = await mkdtemp(join(tmpdir(), "mark-me-down-test-"));
  onTestFinished(() => rm(folder, { recursive: true, force: true }));

  return folder;
}

export async function saveResumeMd(resumeMd: string, resumePath: string): Promise<void> {
  await writeFile(resumePath, resumeMd);
}

// Runs the production build on the resume.md at the given path, and returns queries on the page's body.
export async function renderResumePageFrom(resumePath: string) {
  const outDir = join(dirname(resumePath), "dist");

  await buildWebPage({ resumePath, outDir });

  return parsePage(await readFile(join(outDir, "index.html"), "utf8"));
}

function parsePage(html: string) {
  const window = new Window();
  const document = new window.DOMParser().parseFromString(html, "text/html");

  return within(document.body as unknown as HTMLElement);
}
