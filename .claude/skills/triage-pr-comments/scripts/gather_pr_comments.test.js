import assert from "node:assert/strict";
import { test } from "node:test";

import { captureIo, failure, fakeGh, thread, threadsJson } from "./fake_gh.js";
import { gatherPrComments } from "./gather_pr_comments.js";

function comment(id, fields = {}) {
  return {
    id,
    user: { login: "reviewer" },
    path: "src/a.js",
    line: 10,
    original_line: 8,
    in_reply_to_id: null,
    body: `body ${id}`,
    diff_hunk: "@@ -1 +1 @@",
    ...fields,
  };
}

async function gather(overrides, args = []) {
  const { gh, calls } = fakeGh(overrides);
  const io = captureIo();
  const code = await gatherPrComments(args, { gh, ...io });
  return { code, calls, stdout: io.stdout, stderr: io.stderr };
}

test("prints the PR, then each unresolved comment in the format the skill reads", async () => {
  const { code, stdout, stderr } = await gather({ comments: { stdout: JSON.stringify([[comment(1)]]) } });

  assert.equal(code, 0);
  assert.equal(
    stdout,
    [
      "=== PR ===",
      "#7: Some PR",
      "https://github.com/o/r/pull/7",
      "",
      "=== UNRESOLVED INLINE REVIEW COMMENTS (1) ===",
      "",
      "--- comment 1 by reviewer on src/a.js:10 ---",
      "body 1",
      "",
      "diff context:",
      "@@ -1 +1 @@",
      "",
      "",
    ].join("\n"),
  );
  assert.equal(stderr, "", "gh hints on stderr are ignored when the call succeeds");
});

test("filters out comments of resolved threads", async () => {
  const { stdout } = await gather({
    comments: { stdout: JSON.stringify([[comment(1), comment(2), comment(3)]]) },
    threads: { stdout: threadsJson([thread("T1", true, [1, 2]), thread("T2", false, [3])]) },
  });

  assert.match(stdout, /UNRESOLVED INLINE REVIEW COMMENTS \(1\)/);
  assert.doesNotMatch(stdout, /--- comment [12] /);
  assert.match(stdout, /--- comment 3 /);
});

test("reads comments from every page", async () => {
  const { stdout, calls } = await gather({
    comments: { stdout: JSON.stringify([[comment(1), comment(2)], [comment(3)]]) },
  });

  const commentsCall = calls.find((call) => call.kind === "comments");
  assert.ok(commentsCall.args.includes("--paginate") && commentsCall.args.includes("--slurp"));
  assert.match(stdout, /UNRESOLVED INLINE REVIEW COMMENTS \(3\)/);
  assert.match(stdout, /--- comment 3 /);
});

test("marks an outdated diff position and falls back to the original line", async () => {
  const { stdout } = await gather({
    comments: { stdout: JSON.stringify([[comment(1, { line: null })], [comment(2, { line: null, original_line: null })]]) },
  });

  assert.match(stdout, /--- comment 1 by reviewer on src\/a\.js:8 \[outdated diff position\] ---/);
  assert.match(stdout, /--- comment 2 by reviewer on src\/a\.js:\? \[outdated diff position\] ---/);
});

test("marks a reply with the comment it answers", async () => {
  const { stdout } = await gather({
    comments: { stdout: JSON.stringify([[comment(1), comment(2, { in_reply_to_id: 1, diff_hunk: null })]]) },
  });

  assert.match(stdout, /--- comment 2 by reviewer on src\/a\.js:10 \(reply to 1\) ---\nbody 2\n\ndiff context:\n\(none\)\n/);
});

test("says so when no unresolved comment is left", async () => {
  const { code, stdout } = await gather({
    comments: { stdout: JSON.stringify([[comment(1)]]) },
    threads: { stdout: threadsJson([thread("T1", true, [1])]) },
  });

  assert.equal(code, 0);
  assert.match(stdout, /=== INLINE REVIEW COMMENTS ===\nNo unresolved inline review comments found on this PR\.\n$/);
});

test("passes the ref to gh, and defaults to the current branch's PR", async () => {
  const withRef = await gather({}, ["42"]);
  const withoutRef = await gather({});

  assert.deepEqual(withRef.calls.find((call) => call.kind === "pr view").args.slice(0, 3), ["pr", "view", "42"]);
  assert.deepEqual(withoutRef.calls.find((call) => call.kind === "pr view").args.slice(0, 3), ["pr", "view", "--json"]);
});

test("shows gh's stderr and exits 1 when a call fails", async () => {
  const { code, stdout, stderr } = await gather({ comments: failure("HTTP 502: Bad Gateway\n") });

  assert.equal(code, 1);
  assert.equal(stderr, "ERROR: failed to fetch review comments\nHTTP 502: Bad Gateway\n");
  assert.doesNotMatch(stdout, /COMMENTS/);
});

test("names the ref when no PR matches it", async () => {
  const { code, stderr } = await gather({ "pr view": failure("no pull requests found for branch \"x\"\n") }, ["x"]);

  assert.equal(code, 1);
  assert.equal(stderr, "ERROR: could not resolve a PR for 'x'\nno pull requests found for branch \"x\"\n");
});

test("exits 1 when gh is missing or not logged in", async () => {
  const missing = await gather({ "auth status": { ok: false, missing: true, stderr: "" } });
  const loggedOut = await gather({ "auth status": failure("You are not logged into any GitHub hosts.\n") });

  assert.equal(missing.code, 1);
  assert.match(missing.stderr, /gh CLI not found/);
  assert.equal(loggedOut.code, 1);
  assert.match(loggedOut.stderr, /gh is not authenticated/);
});
