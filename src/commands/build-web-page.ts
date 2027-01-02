import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { findPackageJSON } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { parseResume } from "#parser/parse-resume";
import type { Resume } from "#resume";

// The repo root: the folder of the nearest package.json, wherever this file lives.
const root = findRepoRoot();

type BuildWebPageOptions = { resumePath: string; outDir: string };

// Node can't run JSX: Vite builds the web renderer for Node, then it runs on the parsed data (product decision 0003).
export async function buildWebPage({ resumePath, outDir }: BuildWebPageOptions): Promise<void> {
  const resume = parseResume(await readFile(resumePath, "utf8"));
  const renderPage = await buildRenderer();

  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), renderPage(resume));
}

type PageRenderer = (resume: Resume) => string;

async function buildRenderer(): Promise<PageRenderer> {
  const rendererDir = await mkdtemp(join(tmpdir(), "mark-me-down-renderer-"));

  try {
    await build({
      root,
      logLevel: "warn",
      // Bundles its dependencies, so it runs from a folder outside node_modules' reach.
      ssr: { noExternal: true },
      build: { ssr: resolveModulePath("#renderer/render-page"), outDir: rendererDir, emptyOutDir: false },
    });

    const renderer = await import(pathToFileURL(join(rendererDir, "render-page.js")).href);
    return renderer.renderPage;
  } finally {
    await rm(rendererDir, { recursive: true, force: true });
  }
}

// A module's file path, from its import name: dependency-cruiser counts the call as an import (see .dependency-cruiser.json).
function resolveModulePath(specifier: string): string {
  return fileURLToPath(import.meta.resolve(specifier));
}

function findRepoRoot(): string {
  const packageJson = findPackageJSON(".", import.meta.url);

  if (!packageJson) {
    throw new Error("No package.json found above src/commands/build-web-page.ts.");
  }

  return dirname(packageJson);
}
