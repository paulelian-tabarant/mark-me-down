// Reads the decision logs (product and harness) and tells which records were left Proposed for too long, for `decisions:check`.
// A record is Proposed until the code that proves it merges, then Accepted in that PR.
// Stale = Proposed, with more than MAX_MERGED_PRS merged into main after the date on its status line (see mergedPrsSince).
// PRs merged on that day itself don't count, including the one that set it.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { mergedPrsSince, mergeDatesOnMain } from "./main-history.js";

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

// A log counts 0001, 0002, … in file order, and each title repeats its file's number.
function numberProblemsOf(file, text, index) {
  const expected = String(index + 1).padStart(4, "0");
  const problems = [];
  if (!file.startsWith(`${expected}-`)) {
    problems.push(`file number must be ${expected}: a log counts 0001, 0002, … with no gap or duplicate`);
  }
  const title = text.match(/^# (\d{4})\./m)?.[1];
  if (title !== file.slice(0, 4)) {
    problems.push(`title says ${title ?? "no number"}, file says ${file.slice(0, 4)}`);
  }
  return problems;
}

export async function readDecisions() {
  const mergeDates = mergeDatesOnMain();
  const records = [];
  for (const dir of DECISIONS_DIRS) {
    const files = (await readdir(dir)).filter((file) => file.endsWith(".md")).sort();
    records.push(...files.map((file, index) => ({ dir, file, index })));
  }
  return Promise.all(
    records.map(async ({ dir, file, index }) => {
      const path = join(dir, file);
      const text = await readFile(path, "utf8");
      const status = statusOf(text);
      const problems = [...problemsOf(status), ...numberProblemsOf(file, text, index)];
      const mergedPrsSinceProposed =
        !status || !STATUSES.includes(status.status) || status.status !== "Proposed"
          ? null
          : mergedPrsSince(mergeDates, status.date);
      return {
        path,
        problems,
        mergedPrsSinceProposed,
        stale: mergedPrsSinceProposed > MAX_MERGED_PRS,
      };
    }),
  );
}
