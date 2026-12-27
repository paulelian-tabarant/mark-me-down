// What happened on main, for the checks that age things in merged PRs (`ideas:check`, `decisions:check`).
// Main is squash-merged, so each first-parent commit on main is one merged PR.
// Renovate's dependency bumps don't count: the limits measure the author's activity, and a bot merging
// on its own schedule would age ideas and records with no work done.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const MAIN = "origin/main";
const BOT = "renovate[bot]";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

// One YYYY-MM-DD commit date per PR merged into main, except Renovate's.
export function mergeDatesOnMain() {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    throw new Error("needs the full git history (in CI: actions/checkout with fetch-depth: 0)");
  }
  return git("log", "--first-parent", "--format=%cs\t%an", MAIN)
    .split("\n")
    .map((line) => line.split("\t"))
    .filter(([, author]) => author !== BOT)
    .map(([date]) => date);
}

// In CI, whether the pull request being checked is Renovate's: the event payload says who opened it.
function isRenovatePr() {
  const path = process.env.GITHUB_EVENT_PATH;
  if (!path) return false;
  return JSON.parse(readFileSync(path, "utf8")).pull_request?.user?.login === BOT;
}

// Merged PRs after `day`, as the limit counts them. On a pull request in CI, the PR's own merge
// counts too (unless Renovate opened it): it isn't on main yet, and it's the one that would cross the
// limit. Otherwise the check stays green until main moves, and nothing runs when the PR merges.
export function mergedPrsSince(mergeDates, day) {
  const ownMerge = process.env.GITHUB_EVENT_NAME === "pull_request" && !isRenovatePr() ? 1 : 0;
  return mergeDates.filter((date) => date > day).length + ownMerge;
}
