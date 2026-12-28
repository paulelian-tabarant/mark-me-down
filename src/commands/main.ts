import { buildPage } from "#commands/build-page";

await buildPage({ resumePath: "resume.md", outDir: "dist" });
