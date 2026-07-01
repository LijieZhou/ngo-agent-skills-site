import registryData from "@/data/registry.json";

export type Skill = {
  name: string;
  description: string;
  version: string;
  license: string;
  evidence_strength: "established-standard" | "evidence-based" | "emerging-practice" | "original-framework" | string;
  evidence_sources: string[];
  topics: string[];
  official: boolean;
  last_reviewed: string; // YYYY-MM-DD
  path: string;
};

export type Registry = {
  skill_count: number;
  skills: Skill[];
};

const registry = registryData as Registry;

export function getAllSkills(): Skill[] {
  return registry.skills;
}

export function getSkillByName(name: string): Skill | undefined {
  return registry.skills.find((s) => s.name === name);
}

export function getAllTopics(): string[] {
  const set = new Set<string>();
  for (const skill of registry.skills) {
    for (const topic of skill.topics) set.add(topic);
  }
  return Array.from(set).sort();
}

export function getSkillsByTopic(topic: string): Skill[] {
  return registry.skills.filter((s) => s.topics.includes(topic));
}

export function getOfficialSkills(): Skill[] {
  return registry.skills.filter((s) => s.official);
}

// Human-readable labels for topic slugs. Add an entry here whenever a new
// topic slug is introduced in a skill's frontmatter.
const TOPIC_LABELS: Record<string, string> = {
  "sdg-alignment": "SDG Alignment",
  "me-program-design": "M&E / Program Design",
};

export function topicLabel(topic: string): string {
  return TOPIC_LABELS[topic] ?? topic;
}

const EVIDENCE_TIER_LABELS: Record<string, string> = {
  "established-standard": "Established standard",
  "evidence-based": "Evidence-based",
  "emerging-practice": "Emerging practice",
  "original-framework": "Original framework",
};

export function evidenceTierLabel(tier: string): string {
  return EVIDENCE_TIER_LABELS[tier] ?? tier;
}

// A skill is flagged stale on the Audit page if it hasn't been reviewed in
// over ~18 months (547 days) — long enough not to nag over annual data
// releases, short enough to catch a skill nobody has revisited in years.
const STALE_AFTER_DAYS = 547;

export function isStale(lastReviewed: string): boolean {
  const reviewed = new Date(lastReviewed);
  if (Number.isNaN(reviewed.getTime())) return false;
  const daysSince = (Date.now() - reviewed.getTime()) / (1000 * 60 * 60 * 24);
  return daysSince > STALE_AFTER_DAYS;
}
