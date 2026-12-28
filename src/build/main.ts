import { buildPage } from "#build/build-page";

await buildPage({ resumePath: "resume.md", outDir: "dist" });
