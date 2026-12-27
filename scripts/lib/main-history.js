// What happened on main, for the checks that age things in merged PRs (`ideas:check`, `decisions:check`).
// Main is squash-merged, so each first-parent commit on main is one merged PR.

import { execFileSync } from "node:child_process";

const MAIN = "origin/main";

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

// One YYYY-MM-DD commit date per PR merged into main.
export function mergeDatesOnMain() {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    throw new Error("needs the full git history (in CI: actions/checkout with fetch-depth: 0)");
  }
  return git("log", "--first-parent", "--format=%cs", MAIN).split("\n");
}
