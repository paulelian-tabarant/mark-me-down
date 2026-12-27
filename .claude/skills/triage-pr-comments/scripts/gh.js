// What both triage scripts share: running gh, finding the repo, and reading its PR's review threads.
// gh prints hints on stderr, so stdout and stderr stay apart: only stdout is parsed, stderr is shown when a call fails.

import { execFile } from "node:child_process";

// Default gh runner; the scripts take any function with the same contract, so tests can fake gh.
export function runGh(args) {
  return new Promise((resolve) => {
    execFile("gh", args, { maxBuffer: 256 * 1024 * 1024 }, (error, stdout, stderr) => {
      resolve({ ok: !error, missing: error?.code === "ENOENT", stdout, stderr });
    });
  });
}

export const stdio = {
  out: (text) => process.stdout.write(text),
  err: (text) => process.stderr.write(text),
};

export function reportFailure(err, message, { stdout = "", stderr = "" } = {}) {
  err(`ERROR: ${message}\n`);
  for (const text of [stdout, stderr]) {
    if (text) err(text.endsWith("\n") ? text : `${text}\n`);
  }
}

// Owner and name of the current directory's repo, or null.
export async function currentRepo(gh) {
  const result = await gh(["repo", "view", "--json", "owner,name"]);
  if (!result.ok) return { result, repo: null };
  const { owner, name } = JSON.parse(result.stdout);
  return { result, repo: owner?.login && name ? { owner: owner.login, name } : null };
}

// The REST comments endpoint exposes neither resolution state nor thread ids: GraphQL does.
const REVIEW_THREADS_QUERY = `
  query($owner: String!, $repo: String!, $number: Int!) {
    repository(owner: $owner, name: $repo) {
      pullRequest(number: $number) {
        reviewThreads(first: 100) {
          nodes {
            id
            isResolved
            comments(first: 50) {
              nodes { databaseId }
            }
          }
        }
      }
    }
  }`;

export async function fetchReviewThreads(gh, { owner, name }, number) {
  const result = await gh([
    "api",
    "graphql",
    "-f",
    `query=${REVIEW_THREADS_QUERY}`,
    "-f",
    `owner=${owner}`,
    "-f",
    `repo=${name}`,
    "-F",
    `number=${number}`,
  ]);
  const threads = result.ok ? JSON.parse(result.stdout).data.repository.pullRequest.reviewThreads.nodes : null;
  return { result, threads };
}
