// Reads docs/ideas/*.md and tells which ones are invalid or stale, for `ideas:check` and `ideas:prune`.
// Stale = more than MAX_MERGED_PRS merged into main after the idea's `reviewed` day.
// PRs merged on the `reviewed` day itself don't count, including the one that set it.
// Main is squash-merged, so each first-parent commit on main is one merged PR.

import { execFileSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

export const IDEAS_DIR = "docs/ideas";
export const MAX_MERGED_PRS = 10;
const MAIN = "origin/main";
const ALLOWED = {
  status: ["idea", "question"],
  area: ["architecture", "product", "tooling"],
};

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

// One YYYY-MM-DD commit date per PR merged into main.
function mergeDatesOnMain() {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    throw new Error("needs the full git history (in CI: actions/checkout with fetch-depth: 0)");
  }
  return git("log", "--first-parent", "--format=%cs", MAIN).split("\n");
}

function frontmatterOf(text) {
  const block = text.match(/^---\n([\s\S]*?)\n---/);
  if (!block) return null;
  return Object.fromEntries(
    block[1]
      .split("\n")
      .map((line) => line.match(/^(\w+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.trim()]),
  );
}

function titleOf(text) {
  return text.match(/^# (.+)$/m)?.[1] ?? "(no title)";
}

function problemsOf(frontmatter) {
  if (!frontmatter) return ["missing frontmatter"];
  const problems = [];
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (!values.includes(frontmatter[field])) {
      problems.push(`${field} must be one of: ${values.join(", ")}`);
    }
  }
  const reviewed = frontmatter.reviewed ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(reviewed) || isNaN(new Date(reviewed))) {
    problems.push("reviewed must be a date (YYYY-MM-DD)");
  }
  return problems;
}

export async function readIdeas() {
  const mergeDates = mergeDatesOnMain();
  const files = (await readdir(IDEAS_DIR)).filter((file) => file.endsWith(".md")).sort();
  return Promise.all(
    files.map(async (file) => {
      const path = join(IDEAS_DIR, file);
      const text = await readFile(path, "utf8");
      const frontmatter = frontmatterOf(text);
      const problems = problemsOf(frontmatter);
      const mergedPrsSinceReviewed = problems.length
        ? null
        : mergeDates.filter((date) => date > frontmatter.reviewed).length;
      return {
        path,
        title: titleOf(text),
        area: frontmatter?.area,
        problems,
        mergedPrsSinceReviewed,
        stale: mergedPrsSinceReviewed > MAX_MERGED_PRS,
      };
    }),
  );
}
