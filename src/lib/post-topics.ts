import type { Post } from "@/lib/types";

export type TopicKey = "voice" | "chat" | "leads" | "workflow" | "general";

const topics: { key: TopicKey; label: string; match: RegExp }[] = [
  { key: "voice", label: "AI voice agents", match: /voice|call|phone|receptionist|vapi|retell/i },
  { key: "chat", label: "AI chatbots", match: /chat|whatsapp|messag|slack|telegram/i },
  { key: "leads", label: "Leads and CRM", match: /lead|crm|sales|hubspot|outreach/i },
  { key: "workflow", label: "Workflow automation", match: /n8n|workflow|automation|zapier|make\.com/i },
];

/** The article's main topic, from its tags in order and then its title. Sets the card colour, icon and label. */
export function postTopic(post: Pick<Post, "tags" | "title">): { key: TopicKey; label: string } {
  for (const text of [...post.tags, post.title]) {
    const topic = topics.find((t) => t.match.test(text));
    if (topic) return { key: topic.key, label: topic.label };
  }
  return { key: "general", label: "Guide" };
}
