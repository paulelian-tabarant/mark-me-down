// Fetches a PR's inline review comments (attached to a file and line, not the top-level conversation)
// and prints them as plain text blocks for a model to classify and act on. Does no classification itself.
// Comments in an already-resolved review thread are filtered out: only unresolved threads are printed.
//
// Usage: node gather_pr_comments.js [ref]
//   ref - PR number, PR URL, or branch name. Defaults to the current branch's open PR.

import { currentRepo, fetchReviewThreads, reportFailure, runGh, stdio } from "./gh.js";

export async function gatherPrComments(args, { gh = runGh, out = stdio.out, err = stdio.err } = {}) {
  const ref = args[0] ?? "";

  const auth = await gh(["auth", "status"]);
  if (auth.missing) {
    err("ERROR: gh CLI not found — required to fetch PR review comments\n");
    return 1;
  }
  if (!auth.ok) {
    reportFailure(err, "gh is not authenticated — run 'gh auth login'", auth);
    return 1;
  }

  const prView = await gh(["pr", "view", ...(ref ? [ref] : []), "--json", "number,title,url,baseRefName,headRefName"]);
  if (!prView.ok) {
    reportFailure(err, `could not resolve a PR for '${ref || "<current branch>"}'`, prView);
    return 1;
  }
  const pr = JSON.parse(prView.stdout);

  out(`=== PR ===\n#${pr.number}: ${pr.title}\n${pr.url}\n\n`);

  // --slurp wraps every page in one outer array, whatever the page count.
  const commentsCall = await gh(["api", `repos/{owner}/{repo}/pulls/${pr.number}/comments`, "--paginate", "--slurp"]);
  if (!commentsCall.ok) {
    reportFailure(err, "failed to fetch review comments", commentsCall);
    return 1;
  }

  const { result: repoView, repo } = await currentRepo(gh);
  if (!repo) {
    reportFailure(err, "could not resolve owner/repo for the current directory", repoView);
    return 1;
  }

  const { result: threadsCall, threads } = await fetchReviewThreads(gh, repo, pr.number);
  if (!threadsCall.ok) {
    reportFailure(err, "failed to fetch review thread resolution status", threadsCall);
    return 1;
  }

  const resolvedIds = new Set(
    threads.filter((thread) => thread.isResolved).flatMap((thread) => thread.comments.nodes.map((c) => c.databaseId)),
  );
  const comments = JSON.parse(commentsCall.stdout)
    .flat()
    .filter((comment) => !resolvedIds.has(comment.id));

  if (comments.length === 0) {
    out("=== INLINE REVIEW COMMENTS ===\nNo unresolved inline review comments found on this PR.\n");
    return 0;
  }

  out(`=== UNRESOLVED INLINE REVIEW COMMENTS (${comments.length}) ===\n\n`);
  for (const comment of comments) out(`${commentBlock(comment)}\n`);
  return 0;
}

function commentBlock({ id, user, path, line, original_line, in_reply_to_id, body, diff_hunk }) {
  const outdated = line == null ? " [outdated diff position]" : "";
  const reply = in_reply_to_id ? ` (reply to ${in_reply_to_id})` : "";
  const header = `--- comment ${id} by ${user.login} on ${path}:${line ?? original_line ?? "?"}${outdated}${reply} ---`;
  return `${header}\n${body}\n\ndiff context:\n${diff_hunk ?? "(none)"}\n`;
}

if (import.meta.main) process.exitCode = await gatherPrComments(process.argv.slice(2));
