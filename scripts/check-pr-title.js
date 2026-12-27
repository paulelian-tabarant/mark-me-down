// Checks that a PR title follows Conventional Commits: the squash commit on main takes it as its subject.
// The title comes from the PR_TITLE variable in CI, or from the first argument locally.
// `ai` is the author's own type, for changes to agent context (CONTRIBUTING.md → Workflow).

const TYPES = ["ai", "build", "chore", "ci", "docs", "feat", "fix", "perf", "refactor", "revert", "style", "test"];

const title = process.argv[2] ?? process.env.PR_TITLE;
if (!title) {
  console.error("No title: pass it as an argument, or set PR_TITLE.");
  process.exit(1);
}

const pattern = new RegExp(`^(${TYPES.join("|")})(\\([^)\\s]+\\))?!?: \\S`);
if (!pattern.test(title)) {
  console.error(`PR title "${title}" doesn't follow Conventional Commits: <type>(<scope>): <summary>.`);
  console.error(`Types: ${TYPES.join(", ")}.`);
  process.exit(1);
}
console.log(`PR title follows Conventional Commits: ${title}`);
