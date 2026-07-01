import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NGO Agent Skills",
  description:
    "An open, agent-agnostic library of skills for NGO program design, monitoring & evaluation, and SDG/donor reporting.",
};

const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="nav">
            <Link href="/" className="brand">
              NGO Agent Skills
            </Link>
            <div className="nav-links">
              <Link href="/topics">Topics</Link>
              <Link href="/official">Official</Link>
              <Link href="/audits">Audits</Link>
              <Link href="/docs">Docs</Link>
            </div>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <p>
            Open source, CC BY-SA 4.0. <a href={REPO_URL}>View on GitHub</a>.
          </p>
        </footer>
      </body>
    </html>
  );
}
