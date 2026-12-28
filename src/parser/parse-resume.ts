import remarkFrontmatter from "remark-frontmatter";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import type { Resume } from "#resume";

export function parseResume(markdown: string): Resume {
  const tree = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]).parse(markdown);
  const frontmatter = tree.children.find((node) => node.type === "yaml");
  const identity = parseYaml(frontmatter?.value ?? "") ?? {};
  if (typeof identity.name !== "string") {
    throw new Error("resume.md has no name in its frontmatter.");
  }
  return { name: identity.name };
}
