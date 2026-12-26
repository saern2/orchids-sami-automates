import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostArt from "@/components/site/post-art";
import { formatDate, postDate, readingMinutes } from "@/lib/posts";
import type { Post } from "@/lib/types";

/** One article in a list. The featured version puts the picture beside the text on wide screens. */
export default function PostCard({
  post,
  featured = false,
  heading: Heading = "h2",
  priority = false,
}: {
  post: Post;
  featured?: boolean;
  heading?: "h2" | "h3";
  priority?: boolean;
}) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className={`post-card group ${featured ? "lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-6" : ""}`}
      >
        <PostArt
          post={post}
          priority={priority}
          sizes={featured ? "(min-width: 1024px) 640px, 92vw" : "(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"}
        />
        <div className={`flex grow flex-col px-4 pb-4 pt-6 ${featured ? "lg:py-6 lg:pr-8" : ""}`}>
          <p className="text-[15px] text-[#625d78]">
            <time dateTime={postDate(post)}>{formatDate(postDate(post))}</time> · {readingMinutes(post.body)} min read
          </p>
          <Heading
            className={`mt-3 font-medium text-[#15131f] ${
              featured ? "text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.035em]" : "text-[22px] leading-snug tracking-[-0.025em]"
            }`}
          >
            {post.title}
          </Heading>
          <p className="mb-6 mt-3 text-[16.5px] leading-relaxed text-[#55516a]">{post.excerpt}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-[16px] font-medium text-[#5a28cf]">
            Read the guide <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </article>
  );
}
