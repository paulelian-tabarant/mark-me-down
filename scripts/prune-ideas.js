// Deletes the ideas left untriaged for too many merged PRs. Run by hand only, never in CI.
// Deleting doesn't promote: anything worth keeping must be promoted or bumped first.

import { rm } from "node:fs/promises";
import { MAX_MERGED_PRS, readIdeas } from "./lib/ideas.js";

const stale = (await readIdeas()).filter((idea) => idea.stale);
if (stale.length === 0) {
  console.log(`No idea over ${MAX_MERGED_PRS} merged PRs since reviewed, nothing to delete.`);
  process.exit(0);
}

console.log(`Deleting ${stale.length} ideas over ${MAX_MERGED_PRS} merged PRs since reviewed:`);
for (const { path, title, area, mergedPrsSinceReviewed } of stale) {
  console.log(`- ${path} (${area}, ${mergedPrsSinceReviewed} PRs): ${title}`);
}
await Promise.all(stale.map(({ path }) => rm(path)));
console.log(`Undo with: git restore ${stale.map(({ path }) => path).join(" ")}`);
