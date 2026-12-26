import Image from "next/image";
import { BookOpen, MessageSquare, PhoneCall, Target, Workflow, type LucideIcon } from "lucide-react";
import { postTopic, type TopicKey } from "@/lib/post-topics";
import type { Post } from "@/lib/types";

const icons: Record<TopicKey, LucideIcon> = {
  voice: PhoneCall,
  chat: MessageSquare,
  leads: Target,
  workflow: Workflow,
  general: BookOpen,
};

/** An article's picture: its cover image when it has one, otherwise a drawn panel in its topic's colour. */
export default function PostArt({ post, sizes, priority = false }: { post: Post; sizes: string; priority?: boolean }) {
  if (post.cover_url) {
    return (
      <div className="post-art">
        <Image src={post.cover_url} alt="" fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }
  const topic = postTopic(post);
  const Icon = icons[topic.key];
  return (
    <div className={`post-art post-art-${topic.key}`} aria-hidden="true">
      <div className="grid-bg absolute inset-0" />
      <span className="post-art-icon">
        <Icon size={26} strokeWidth={1.75} />
      </span>
      <span className="absolute inset-x-6 bottom-5 text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.03em] text-white">
        {topic.label}
      </span>
    </div>
  );
}
