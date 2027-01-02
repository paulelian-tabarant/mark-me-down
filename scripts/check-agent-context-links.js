// Checks that no human doc links to agent context (`CLAUDE.md`, `.claude/`): agent context points to the human docs, not the other way round.
// Human docs = every tracked markdown file outside agent context. Only markdown links count (inline and reference):
// plain text, code spans and code blocks, mermaid included, are not links.

import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { posix } from "node:path";
import remarkParse from "remark-parse";
import { unified } from "unified";

const AGENT_CONTEXT = ["CLAUDE.md", ".claude"];

function isAgentContext(path) {
  return AGENT_CONTEXT.some((root) => path === root || path.startsWith(`${root}/`));
}

function trackedMarkdown() {
  return execFileSync("git", ["ls-files", "-z", "*.md"], { encoding: "utf8" }).split("\0").filter(Boolean);
}

// `link` is inline, `definition` is the target of a reference-style link.
function linksIn(node) {
  const own =
    node.type === "link" || node.type === "definition" ? [{ url: node.url, line: node.position.start.line }] : [];
  return own.concat((node.children ?? []).flatMap(linksIn));
}

// The repo path a link points to, or null for an external link, a bare fragment or a path outside the repo.
function repoPathOf(file, url) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return null;
  const [target] = url.split(/[#?]/);
  if (!target) return null;
  const decoded = decodeURIComponent(target);
  const resolved = decoded.startsWith("/")
    ? posix.normalize(decoded.slice(1))
    : posix.join(posix.dirname(file), decoded);
  return resolved.startsWith("..") ? null : resolved.replace(/\/$/, "");
}

const parser = unified().use(remarkParse);
const humanDocs = trackedMarkdown().filter((file) => !isAgentContext(file));
let failed = false;
for (const file of humanDocs) {
  const tree = parser.parse(await readFile(file, "utf8"));
  for (const { url, line } of linksIn(tree)) {
    const path = repoPathOf(file, url);
    if (path && isAgentContext(path)) {
      console.error(
        `${file}:${line}: links to agent context (${path}): a rule a person needs lives in the human docs, so move it there or drop the link`,
      );
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`${humanDocs.length} human docs checked, none links to agent context.`);
