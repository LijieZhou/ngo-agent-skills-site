import { getAllSkills, evidenceTierLabel, isStale } from "@/lib/registry";

const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export const metadata = {
  title: "Audits | NGO Agent Skills",
};

export default function AuditsPage() {
  const skills = getAllSkills();

  return (
    <>
      <h1>Audits</h1>
      <div className="note">
        These are markdown instruction sets, not executable packages — so this page checks{" "}
        <strong>evidence and content-accuracy status</strong>, not the malicious-code risk a
        security scanner like Socket or Snyk would look for. The real risk in this library is a
        citation going stale (e.g. an annual government report getting superseded), not malware.
        If a skill ever ships a script, a technical/security check would belong here too — none
        currently do.
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Evidence tier</th>
            <th>Sources</th>
            <th>Last reviewed</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => {
            const stale = isStale(skill.last_reviewed);
            return (
              <tr key={skill.name}>
                <td>
                  <a href={`${REPO_URL}/blob/main/${skill.path}`}>{skill.name}</a>
                </td>
                <td>{evidenceTierLabel(skill.evidence_strength)}</td>
                <td>
                  {skill.evidence_sources.length} source
                  {skill.evidence_sources.length === 1 ? "" : "s"} —{" "}
                  <a href={`${REPO_URL}/blob/main/docs/EVIDENCE.md`}>view</a>
                </td>
                <td>
                  {skill.last_reviewed}
                  {stale && <div className="stale-flag">Needs re-review</div>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
        &quot;Needs re-review&quot; fires automatically once a skill hasn&apos;t been reviewed in over 18
        months — see <code>lib/registry.ts</code>&apos;s <code>isStale()</code> for the exact
        threshold. It does not mean the skill is wrong, only that nobody has re-checked its
        sources recently.
      </p>
    </>
  );
}
