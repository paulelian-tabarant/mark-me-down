// Reads the decision logs (product and harness) and tells which records were left Proposed for too long, for `decisions:check`.
// A record is Proposed until the code that proves it merges, then Accepted in that PR.
// Stale = Proposed, with more than MAX_MERGED_PRS merged into main after the date on its status line.
// PRs merged on that day itself don't count, including the one that set it.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { mergeDatesOnMain } from "./main-history.js";

export const DECISIONS_DIRS = ["docs/product/decisions", "docs/harness/decisions"];
export const MAX_MERGED_PRS = 10;
const STATUSES = ["Proposed", "Accepted", "Superseded"];

// The status line, as in "> **Proposed** · 2026-12-21".
function statusOf(text) {
  const match = text.match(/^> \*\*(\w+)[^*]*\*\* · (\d{4}-\d{2}-\d{2})$/m);
  return match ? { status: match[1], date: match[2] } : null;
}

function problemsOf(status) {
  if (!status) return ["missing status line, like: > **Proposed** · YYYY-MM-DD"];
  if (!STATUSES.includes(status.status)) {
    return [`status must be one of: ${STATUSES.join(", ")}`];
  }
  return [];
}

export async function readDecisions() {
  const mergeDates = mergeDatesOnMain();
  const paths = [];
  for (const dir of DECISIONS_DIRS) {
    const files = (await readdir(dir)).filter((file) => file.endsWith(".md")).sort();
    paths.push(...files.map((file) => join(dir, file)));
  }
  return Promise.all(
    paths.map(async (path) => {
      const status = statusOf(await readFile(path, "utf8"));
      const problems = problemsOf(status);
      const mergedPrsSinceProposed =
        problems.length || status.status !== "Proposed"
          ? null
          : mergeDates.filter((date) => date > status.date).length;
      return {
        path,
        problems,
        mergedPrsSinceProposed,
        stale: mergedPrsSinceProposed > MAX_MERGED_PRS,
      };
    }),
  );
}
