// Test double for gh: answers each kind of call from a table, records the calls, and never reaches GitHub.

const HINT = "hint: a newer version of gh is available\n";

function kindOf(args) {
  if (args[0] === "api" && args[1] === "graphql") {
    return args.some((arg) => arg.includes("resolveReviewThread")) ? "resolve" : "threads";
  }
  if (args[0] === "api") return "comments";
  return args.slice(0, 2).join(" "); // "auth status", "pr view", "repo view"
}

const DEFAULTS = {
  "auth status": { stdout: "" },
  "pr view": { stdout: JSON.stringify({ number: 7, title: "Some PR", url: "https://github.com/o/r/pull/7" }) },
  "repo view": { stdout: JSON.stringify({ owner: { login: "o" }, name: "r" }) },
  comments: { stdout: "[[]]" },
  threads: { stdout: threadsJson([]) },
  resolve: { stdout: JSON.stringify({ data: { resolveReviewThread: { thread: { isResolved: true } } } }) },
};

// Every successful call also prints a hint on stderr, as gh does, to check it never leaks into parsed output.
export function fakeGh(overrides = {}) {
  const calls = [];
  const answers = { ...DEFAULTS, ...overrides };
  const gh = async (args) => {
    const kind = kindOf(args);
    calls.push({ kind, args });
    const answer = answers[kind];
    if (!answer) throw new Error(`unexpected gh call: ${args.join(" ")}`);
    return { ok: true, missing: false, stdout: "", stderr: HINT, ...answer };
  };
  return { gh, calls };
}

export function threadsJson(threads) {
  return JSON.stringify({ data: { repository: { pullRequest: { reviewThreads: { nodes: threads } } } } });
}

export function thread(id, isResolved, commentIds) {
  return { id, isResolved, comments: { nodes: commentIds.map((databaseId) => ({ databaseId })) } };
}

export function failure(stderr, stdout = "") {
  return { ok: false, stdout, stderr };
}

export function captureIo() {
  const io = { stdout: "", stderr: "" };
  io.out = (text) => (io.stdout += text);
  io.err = (text) => (io.stderr += text);
  return io;
}
