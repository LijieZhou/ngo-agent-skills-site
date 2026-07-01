import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTopics, getSkillsByTopic, topicLabel, evidenceTierLabel } from "@/lib/registry";

const REPO_URL = "https://github.com/LijieZhou/ngo-agent-skills";

export function generateStaticParams() {
  return getAllTopics().map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return { title: `${topicLabel(topic)} | NGO Agent Skills` };
}

export default async function TopicDetailPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const skills = getSkillsByTopic(topic);

  if (skills.length === 0) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href="/topics">&larr; All topics</Link>
      </p>
      <h1>{topicLabel(topic)}</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Description</th>
            <th>Evidence tier</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill.name}>
              <td>
                <a href={`${REPO_URL}/blob/main/${skill.path}`}>{skill.name}</a>
              </td>
              <td style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{skill.description}</td>
              <td>{evidenceTierLabel(skill.evidence_strength)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
