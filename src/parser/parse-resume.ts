import remarkFrontmatter from "remark-frontmatter";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { parse as parseYaml } from "yaml";
import type { Resume } from "#resume";

export function parseResume(markdown: string): Resume {
  const processor = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]);
  const tree = processor.parse(markdown);

  const frontmatter = tree.children.find((node) => node.type === "yaml");

  if (!frontmatter) {
    throw new Error('resume.md has no frontmatter: expected a "---" block at the top, holding "name: …".');
  }

  const identity: unknown = parseYaml(frontmatter.value);

  if (typeof identity !== "object" || identity === null) {
    throw new Error('The frontmatter of resume.md holds no keys: expected a line "name: …".');
  }

  if (!("name" in identity) || typeof identity.name !== "string") {
    throw new Error('The frontmatter of resume.md has no name: expected a line "name: …".');
  }

  return { name: identity.name };
}
