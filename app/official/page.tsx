import { getOfficialSkills, topicLabel, evidenceTierLabel } from "@/lib/registry";

const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export const metadata = {
  title: "Official | NGO Agent Skills",
};

export default function OfficialPage() {
  const skills = getOfficialSkills();

  return (
    <>
      <h1>Official</h1>
      <div className="note">
        Right now, &quot;official&quot; means <strong>maintained by this project&apos;s core team</strong> —
        it does not yet mean &quot;endorsed by an external NGO or accreditation body.&quot; That distinction
        will matter more once this library accepts outside contributions (see{" "}
        <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>CONTRIBUTING.md</a>) or indexes skills
        from other organizations. Every skill below carries the same evidence-sourcing bar
        regardless of who wrote it — see <a href="/audits">Audits</a> for that.
      </div>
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
              </td>
              <td>{skill.topics.map(topicLabel).join(", ")}</td>
              <td>{evidenceTierLabel(skill.evidence_strength)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
