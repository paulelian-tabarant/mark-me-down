import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { parseResume } from "#parser/parse-resume";
import type { Resume } from "#resume";

const root = fileURLToPath(new URL("../..", import.meta.url));

// Vite's pre-render pattern (product decision 0003): the web renderer is built for Node, then run on the parsed data.
export async function buildPage({ resumePath, outDir }: { resumePath: string; outDir: string }): Promise<void> {
  const resume = parseResume(await readFile(resumePath, "utf8"));
  const renderPage = await buildRenderer();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), renderPage(resume));
}

async function buildRenderer(): Promise<(resume: Resume) => string> {
  const rendererDir = await mkdtemp(join(tmpdir(), "mark-me-down-renderer-"));
  try {
    await build({
      root,
      logLevel: "warn",
      // Bundles its dependencies, so it runs from a folder outside node_modules' reach.
      ssr: { noExternal: true },
      build: { ssr: "src/web/render-page.tsx", outDir: rendererDir, emptyOutDir: false },
    });
    const renderer = await import(pathToFileURL(join(rendererDir, "render-page.js")).href);
    return renderer.renderPage;
  } finally {
    await rm(rendererDir, { recursive: true, force: true });
  }
}
