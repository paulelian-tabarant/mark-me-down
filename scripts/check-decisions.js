// Checks the decision logs, docs/product/decisions/ and docs/harness/decisions/: a valid status line, a title number matching its file, no gap in the numbering, and no record left Proposed for too many merged PRs.
// Settle a stale record: accept it, supersede it, or re-read it and update the date on its status line.

import { MAX_MERGED_PRS, readDecisions } from "./lib/decisions.js";

const decisions = await readDecisions();
let failed = false;
for (const { path, problems, stale, mergedPrsSinceProposed } of decisions) {
  if (stale) {
    problems.push(
      `still Proposed after ${mergedPrsSinceProposed} merged PRs (max ${MAX_MERGED_PRS}): accept it, supersede it, or re-read it and update its date`,
    );
  }
  for (const problem of problems) {
    console.error(`${path}: ${problem}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`${decisions.length} decision records checked, none left proposed for too long.`);
