import Link from "next/link";
import { getAllTopics, getSkillsByTopic, topicLabel } from "@/lib/registry";

export const metadata = {
  title: "Topics | NGO Agent Skills",
};

export default function TopicsPage() {
  const topics = getAllTopics();

  return (
    <>
      <h1>Topics</h1>
      <p style={{ color: "var(--muted)" }}>
        Skills grouped by the kind of NGO problem they solve. Every skill declares its topic(s)
        directly in its <code>SKILL.md</code> frontmatter — this page is generated from that, not
        maintained separately.
      </p>
      <div className="topic-grid">
        {topics.map((topic) => {
          const count = getSkillsByTopic(topic).length;
          return (
            <Link key={topic} href={`/topics/${topic}`} className="topic-card">
              <h3>{topicLabel(topic)}</h3>
              <span>
                {count} skill{count === 1 ? "" : "s"}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
