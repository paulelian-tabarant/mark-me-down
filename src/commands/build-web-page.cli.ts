import { buildWebPage } from "#commands/build-web-page";

await buildWebPage({ resumePath: "resume.md", outDir: "dist" });
