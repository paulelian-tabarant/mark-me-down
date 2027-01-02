// Reads docs/ideas/*.md and tells which ones are invalid or stale, for `ideas:check` and `ideas:prune`.
// Stale = more than MAX_MERGED_PRS merged into main after the idea's `reviewed` day.
// PRs merged on the `reviewed` day itself don't count, including the one that set it.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import { mergeDatesOnMain, mergedPrsSince } from "./main-history.js";

export const IDEAS_DIR = "docs/ideas";
export const MAX_MERGED_PRS = 10;
const ALLOWED = {
  status: ["idea", "question"],
  area: ["architecture", "product", "tooling"],
};

// The frontmatter's fields, or why they can't be read. YAML 1.2 keeps a date as a string, quoted or not.
function frontmatterOf(text) {
  const block = text.match(/^---\n([\s\S]*?)\n---/);
  if (!block) return { error: "missing frontmatter" };
  try {
    return { fields: parse(block[1]) ?? {} };
  } catch (error) {
    return { error: `frontmatter isn't valid YAML: ${error.message.split("\n")[0].replace(/:$/, "")}` };
  }
}

function titleOf(text) {
  return text.match(/^# (.+)$/m)?.[1] ?? "(no title)";
}

function problemsOf({ fields, error }) {
  if (error) return [error];
  const problems = [];
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (!values.includes(fields[field])) {
      problems.push(`${field} must be one of: ${values.join(", ")}`);
    }
  }
  const reviewed = fields.reviewed;
  if (
    typeof reviewed !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(reviewed) ||
    Number.isNaN(new Date(reviewed).getTime())
  ) {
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
      const mergedPrsSinceReviewed = problems.length ? null : mergedPrsSince(mergeDates, frontmatter.fields.reviewed);
      return {
        path,
        title: titleOf(text),
        area: frontmatter.fields?.area,
        problems,
        mergedPrsSinceReviewed,
        stale: mergedPrsSinceReviewed > MAX_MERGED_PRS,
      };
    }),
  );
}
