const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export const metadata = {
  title: "Docs | NGO Agent Skills",
};

const DOC_LINKS = [
  {
    title: "Overview & install (README)",
    href: `${REPO_URL}/blob/main/README.md`,
    description:
      "What this library is, the agent-agnostic philosophy, and install instructions for Claude, Codex, and Hermes Agent.",
  },
  {
    title: "Contributing",
    href: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
    description: "Inclusion criteria, required frontmatter fields, and validation steps for a pull request.",
  },
  {
    title: "Evidence policy",
    href: `${REPO_URL}/blob/main/docs/EVIDENCE.md`,
    description: "The bibliography every skill's evidence_sources draws from, and the four evidence tiers.",
  },
  {
    title: "Exclusions",
    href: `${REPO_URL}/blob/main/docs/EXCLUSIONS.md`,
    description: "Frameworks and approaches deliberately left out of this library, and why.",
  },
  {
    title: "Website plan",
    href: `${REPO_URL}/blob/main/docs/WEBSITE_PLAN.md`,
    description: "The phased plan this site was built from, including what Phase 2 (multi-org directory) would require.",
  },
];

export default function DocsPage() {
  return (
    <>
      <h1>Docs</h1>
      <p style={{ color: "var(--muted)" }}>
        This page links to the actual files in the repo rather than duplicating their content —
        one source of truth, no risk of the site and the repo drifting apart.
      </p>
      <ul className="doc-links">
        {DOC_LINKS.map((doc) => (
          <li key={doc.href}>
            <a href={doc.href}>{doc.title}</a>
            <p>{doc.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
