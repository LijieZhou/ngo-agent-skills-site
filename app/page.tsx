import Link from "next/link";
import { getAllSkills, topicLabel, evidenceTierLabel } from "@/lib/registry";

const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export default function HomePage() {
  const skills = getAllSkills();

  return (
    <>
      <section className="hero">
        <h1>NGO Agent Skills</h1>
        <p>
          An open, agent-agnostic library of skills for NGO program design, monitoring &amp;
          evaluation (M&amp;E), and SDG / donor reporting.
        </p>
        <pre className="install-cmd">
          <code>npx skills add LijieZhou/ngo-agent-skills</code>
        </pre>
        <p className="agent-support">
          Works with Claude (Cowork / Claude Code), Codex, and Hermes Agent.
        </p>
      </section>

      <section>
        <h2>Skills ({skills.length})</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Skill</th>
              <th>Topic</th>
              <th>Evidence tier</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.name}>
                <td>
                  <a href={`${REPO_URL}/blob/main/${skill.path}`}>{skill.name}</a>
                  <p style={{ margin: "0.25rem 0 0", color: "var(--muted)", fontSize: "0.85rem" }}>
                    {skill.description}
                  </p>
                </td>
                <td>
                  {skill.topics.map((topic) => (
                    <Link key={topic} href={`/topics/${topic}`} className="tag">
                      {topicLabel(topic)}
                    </Link>
                  ))}
                </td>
                <td>{evidenceTierLabel(skill.evidence_strength)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          No install-count leaderboard here yet — with two skills and no usage telemetry, a
          ranking would be more theater than signal. See{" "}
          <Link href="/docs">Docs</Link> for how to install and try them.
        </p>
      </section>
    </>
  );
}
