// What happened on main, for the checks that age things in merged PRs (`ideas:check`, `decisions:check`).
// Main is squash-merged, so each first-parent commit on main is one merged PR.
// Renovate's dependency bumps don't count: the limits measure the author's activity, and a bot merging
// on its own schedule would age ideas and records with no work done.

import { execFileSync } from "node:child_process";

const MAIN_BRANCH = "main";
const MAIN = `origin/${MAIN_BRANCH}`;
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

let ownMerge; // read once, on the first call

// Merged PRs after `day`, as the limit counts them. On any branch but main, the branch's own merge
// counts too: it isn't on main yet, and it's the one that would cross the limit. Otherwise the check
// stays green until main moves, and nothing runs when the PR merges.
// CI checks out a pull request detached, on no branch, so its merge counts there as well.
// Renovate's PRs don't run these checks (`.github/workflows/docs.yml`): their merges don't age anything.
export function mergedPrsSince(mergeDates, day) {
  ownMerge ??= git("branch", "--show-current") === MAIN_BRANCH ? 0 : 1;
  return mergeDates.filter((date) => date > day).length + ownMerge;
}
