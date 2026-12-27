// Resolves PR review threads (GitHub's "Resolve conversation", not a reply) for the given inline comment ids.
// Each comment's thread is found by its databaseId, then resolved with resolveReviewThread.
//
// Usage: node resolve_review_threads.js <pr-number> <comment-id> [comment-id...]
//   pr-number  - the PR number (from gather_pr_comments.js's "=== PR ===" section)
//   comment-id - one or more comment ids (from gather_pr_comments.js's "--- comment <id> by ... ---" headers)

import { currentRepo, err, fetchReviewThreads, gh, out, reportFailure } from "./gh.js";

const RESOLVE_MUTATION = `
  mutation($threadId: ID!) {
    resolveReviewThread(input: { threadId: $threadId }) {
      thread { isResolved }
    }
  }`;

async function resolveReviewThreads(args) {
  if (args.length < 2) {
    err("Usage: resolve_review_threads.js <pr-number> <comment-id> [comment-id...]\n");
    return 1;
  }
  const [prNumber, ...commentIds] = args;

  const { result: repoView, repo } = await currentRepo();
  if (repoView.missing) {
    err("ERROR: gh CLI not found\n");
    return 1;
  }
  if (!repo) {
    reportFailure("could not resolve owner/repo for the current directory", repoView);
    return 1;
  }

  const { result: threadsCall, threads } = await fetchReviewThreads(repo, prNumber);
  if (!threadsCall.ok) {
    reportFailure("failed to fetch review threads", threadsCall);
    return 1;
  }

  for (const commentId of commentIds) {
    const thread = threads.find((t) => t.comments.nodes.some((c) => String(c.databaseId) === commentId));
    if (!thread) {
      out(`comment ${commentId}: no matching review thread found\n`);
      continue;
    }
    if (thread.isResolved) {
      out(`comment ${commentId}: thread already resolved, skipping\n`);
      continue;
    }
    const mutation = await gh(["api", "graphql", "-f", `query=${RESOLVE_MUTATION}`, "-f", `threadId=${thread.id}`]);
    out(
      mutation.ok
        ? `comment ${commentId}: resolved\n`
        : `comment ${commentId}: FAILED to resolve — ${mutation.stdout.trimEnd()} ${mutation.stderr.trimEnd()}\n`,
    );
  }
  return 0;
}

process.exitCode = await resolveReviewThreads(process.argv.slice(2));
