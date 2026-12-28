type Identity = {
  name: string;
};

const anIdentity: Identity = {
  name: "Ada Lovelace",
};

// A resume.md whose frontmatter holds the identity; unset fields keep a default.
export function aResumeMd(identity: Partial<Identity> = {}): string {
  const { name } = { ...anIdentity, ...identity };
  // JSON quotes are valid YAML: the value is read exactly as written.
  return `---\nname: ${JSON.stringify(name)}\n---\n`;
}
