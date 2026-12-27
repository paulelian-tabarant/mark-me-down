// Checks docs/ideas/*.md: valid frontmatter, and no idea left untriaged for too many merged PRs.
// Triage = keep (update `reviewed`), promote (to the brief or a decision record), or delete.

import { MAX_MERGED_PRS, readIdeas } from "./lib/ideas.js";

const ideas = await readIdeas();
let failed = false;
for (const { path, problems, stale, mergedPrsSinceReviewed } of ideas) {
  if (stale) {
    problems.push(
      `${mergedPrsSinceReviewed} PRs merged since reviewed (max ${MAX_MERGED_PRS}): keep (update reviewed), promote or delete`,
    );
  }
  for (const problem of problems) {
    console.error(`${path}: ${problem}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`${ideas.length} ideas checked, all valid and recently reviewed.`);
