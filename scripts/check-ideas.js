// Checks docs/ideas/*.md: valid frontmatter, and no idea left untriaged too long.
// Triage = keep (update `reviewed`), promote (to the brief or a decision record), or delete.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const IDEAS_DIR = "docs/ideas";
const MAX_AGE_IN_DAYS = 28;
const ALLOWED = {
  status: ["idea", "question"],
  area: ["architecture", "product", "tooling"],
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const today = new Date(new Date().toISOString().slice(0, 10));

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

function problemsOf(frontmatter) {
  if (!frontmatter) return ["missing frontmatter"];
  const problems = [];
  for (const [field, values] of Object.entries(ALLOWED)) {
    if (!values.includes(frontmatter[field])) {
      problems.push(`${field} must be one of: ${values.join(", ")}`);
    }
  }
  const reviewed = new Date(frontmatter.reviewed);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(frontmatter.reviewed ?? "") || isNaN(reviewed)) {
    problems.push("reviewed must be a date (YYYY-MM-DD)");
  } else {
    const ageInDays = Math.floor((today - reviewed) / DAY_IN_MS);
    if (ageInDays > MAX_AGE_IN_DAYS) {
      problems.push(
        `not reviewed for ${ageInDays} days (max ${MAX_AGE_IN_DAYS}): keep (update reviewed), promote or delete`,
      );
    }
  }
  return problems;
}

const files = (await readdir(IDEAS_DIR)).filter((file) => file.endsWith(".md"));
let failed = false;
for (const file of files) {
  const path = join(IDEAS_DIR, file);
  const problems = problemsOf(frontmatterOf(await readFile(path, "utf8")));
  for (const problem of problems) {
    console.error(`${path}: ${problem}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`${files.length} ideas checked, all valid and recently reviewed.`);
