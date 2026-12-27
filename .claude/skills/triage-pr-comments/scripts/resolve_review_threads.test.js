import assert from "node:assert/strict";
import { test } from "node:test";

import { captureIo, failure, fakeGh, thread, threadsJson } from "./fake_gh.js";
import { resolveReviewThreads } from "./resolve_review_threads.js";

const THREADS = { stdout: threadsJson([thread("T1", false, [1, 2]), thread("T2", true, [3])]) };

async function resolve(args, overrides = {}) {
  const { gh, calls } = fakeGh({ threads: THREADS, ...overrides });
  const io = captureIo();
  const code = await resolveReviewThreads(args, { gh, ...io });
  const resolvedThreads = calls.filter((call) => call.kind === "resolve").map((call) => call.args.at(-1));
  return { code, resolvedThreads, stdout: io.stdout, stderr: io.stderr };
}

test("resolves the thread of each comment", async () => {
  const { code, stdout, stderr, resolvedThreads } = await resolve(["7", "2"]);

  assert.equal(code, 0);
  assert.equal(stdout, "comment 2: resolved\n");
  assert.equal(stderr, "", "gh hints on stderr are ignored when the call succeeds");
  assert.deepEqual(resolvedThreads, ["threadId=T1"]);
});

test("skips a thread that is already resolved", async () => {
  const { stdout, resolvedThreads } = await resolve(["7", "3"]);

  assert.equal(stdout, "comment 3: thread already resolved, skipping\n");
  assert.deepEqual(resolvedThreads, []);
});

test("reports a comment with no matching thread, then goes on", async () => {
  const { code, stdout, resolvedThreads } = await resolve(["7", "99", "1"]);

  assert.equal(code, 0);
  assert.equal(stdout, "comment 99: no matching review thread found\ncomment 1: resolved\n");
  assert.deepEqual(resolvedThreads, ["threadId=T1"]);
});

test("shows gh's output when resolving fails, and goes on", async () => {
  const { code, stdout } = await resolve(["7", "1", "3"], {
    resolve: failure("GraphQL: Resource not accessible by integration\n", '{"errors":[]}\n'),
  });

  assert.equal(code, 0);
  assert.equal(
    stdout,
    'comment 1: FAILED to resolve — {"errors":[]} GraphQL: Resource not accessible by integration\n' +
      "comment 3: thread already resolved, skipping\n",
  );
});

test("shows gh's stderr and exits 1 when the threads can't be fetched", async () => {
  const { code, stdout, stderr } = await resolve(["7", "1"], { threads: failure("HTTP 401: Bad credentials\n") });

  assert.equal(code, 1);
  assert.equal(stdout, "");
  assert.equal(stderr, "ERROR: failed to fetch review threads\nHTTP 401: Bad credentials\n");
});

test("exits 1 with usage when the PR or the comment ids are missing", async () => {
  const { code, stderr } = await resolve(["7"]);

  assert.equal(code, 1);
  assert.match(stderr, /^Usage: /);
});

test("exits 1 when gh is missing", async () => {
  const { code, stderr } = await resolve(["7", "1"], { "repo view": { ok: false, missing: true, stderr: "" } });

  assert.equal(code, 1);
  assert.equal(stderr, "ERROR: gh CLI not found\n");
});
