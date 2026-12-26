import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ChecklistOffer from "@/components/site/checklist-offer";
import JsonLd from "@/components/site/json-ld";
import Markdown from "@/components/site/markdown";
import PostCard from "@/components/site/post-card";
import PostContents from "@/components/site/post-contents";
import { BookCallLink } from "@/components/site/pill-link";
import FinalCTASection from "@/components/sections/cta-final";
import { getPublishedPosts } from "@/lib/content";
import { startingPrice } from "@/lib/marketing";
import { postOutline } from "@/lib/post-outline";
import { postTopic } from "@/lib/post-topics";
import { formatDate, postDate, readingMinutes } from "@/lib/posts";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import { founderName, siteName, siteUrl } from "@/lib/site";
import { slugSchema } from "@/lib/validation";
import { voiceTestCount } from "@/lib/voice-checklist";
import type { Post } from "@/lib/types";

type Params = { params: Promise<{ slug: string }> };

/** Looks the post up in the cached published list. The slug is validated before it is used. */
async function findPost(slug: string): Promise<{ post: Post; others: Post[] } | null> {
  if (!slugSchema.safeParse(slug).success) return null;
  const all = await getPublishedPosts();
  const post = all.find((p) => p.slug === slug);
  if (!post) return null;
  return { post, others: all.filter((p) => p.slug !== slug).slice(0, 3) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const found = await findPost(slug);
  if (!found) return { title: "Article not found", robots: { index: false } };
  const { post } = found;
  const base = pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, type: "article", ownImage: true });
  return {
    ...base,
    authors: [{ name: founderName, url: `${siteUrl}/about` }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: postDate(post),
      modifiedTime: post.updated_at,
      authors: [founderName],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const found = await findPost(slug);
  if (!found) notFound();
  const { post, others } = found;
  const url = `${siteUrl}/blog/${post.slug}`;
  const outline = postOutline(post.body);
  const topic = postTopic(post);
  const showOutline = outline.length >= 3;
  const published = formatDate(postDate(post));
  const updated = formatDate(post.updated_at);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url,
          mainEntityOfPage: url,
          datePublished: postDate(post),
          dateModified: post.updated_at,
          image: post.cover_url ?? `${url}/opengraph-image`,
          author: { "@type": "Person", name: founderName, url: `${siteUrl}/about` },
          publisher: { "@type": "Organization", name: siteName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` } },
          ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
          wordCount: post.body.trim().split(/\s+/).length,
        }}
      />
      <JsonLd
        data={breadcrumbList([
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article>
        <header className="wrap pb-14 pt-[120px] md:pb-20 md:pt-[150px]">
          <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-[15px] text-dim-text transition-colors hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> All articles
          </Link>

          <div className={`post-hero ${showOutline || post.cover_url ? "lg:grid-cols-[1.45fr_1fr]" : ""}`}>
            <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="text-[15px] font-medium text-[#c4b1ff]">{topic.label}</p>
              <h1 className="mt-4 text-[clamp(2.1rem,4.3vw,3.6rem)] leading-[1.05] tracking-[-0.042em] text-white">{post.title}</h1>
              <p className="t-lead mt-6 max-w-[56ch] text-white/75">{post.excerpt}</p>
              <div className="mt-8 flex items-center gap-3.5">
                <Image src="/sami.png" alt="" width={48} height={48} className="size-12 rounded-full object-cover object-top" />
                <p className="text-[15px] leading-snug text-white/70">
                  <Link href="/about" className="font-medium text-white hover:underline">
                    {founderName}
                  </Link>
                  <br />
                  <time dateTime={postDate(post)}>{published}</time>
                  {updated !== published && (
                    <>
                      {" "}
                      · Updated <time dateTime={post.updated_at}>{updated}</time>
                    </>
                  )}{" "}
                  · {readingMinutes(post.body)} min read
                </p>
              </div>
            </div>

            {post.cover_url ? (
              <div className="relative aspect-[3/2] self-center overflow-hidden rounded-[20px] border border-line">
                <Image src={post.cover_url} alt="" fill priority sizes="(min-width: 1024px) 520px, 90vw" className="object-cover" />
              </div>
            ) : (
              showOutline && (
                <nav aria-label="In this article" className="relative self-center">
                  <p className="text-[15px] text-white/60">In this article</p>
                  <ol className="post-hero-contents">
                    {outline.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )
            )}
          </div>
        </header>

        <div className="paper">
          <div className="wrap grid grid-cols-1 gap-x-16 gap-y-14 py-14 md:py-20 lg:grid-cols-[minmax(0,740px)_300px] lg:justify-between">
            <div className="min-w-0">
              {post.cover_url && showOutline && (
                <details className="paper-card mb-10 lg:hidden">
                  <summary className="cursor-pointer text-[17px] font-medium text-[#15131f]">In this article</summary>
                  <div className="mt-4">
                    <PostContents items={outline} />
                  </div>
                </details>
              )}
              <Markdown>{post.body}</Markdown>

              {topic.key === "voice" && <ChecklistOffer source={`/blog/${post.slug}`} count={voiceTestCount} />}

              {post.tags.length > 0 && (
                <ul className="mt-12 flex flex-wrap gap-2" aria-label="Topics">
                  {post.tags.map((tag) => (
                    <li key={tag} className="paper-chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <div className="paper-card mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">
                <Image src="/sami.png" alt="Samiullah Memon" width={88} height={88} className="size-[88px] shrink-0 rounded-2xl object-cover object-top" />
                <div>
                  <p className="text-[19px] font-medium tracking-[-0.02em] text-[#15131f]">Written by {founderName}</p>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-[#55516a]">
                    {founderName} runs {siteName} and builds the voice agents, chatbots and workflows these guides describe.{" "}
                    <Link href="/about" className="font-medium text-[#6330d9] underline underline-offset-4">
                      More about us
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <aside className="grid content-start gap-8 lg:sticky lg:top-[104px] lg:max-h-[calc(100vh-128px)] lg:self-start lg:overflow-y-auto">
              {showOutline && (
                <nav aria-label="Contents" className="hidden lg:block">
                  <p className="mb-3 text-[15px] font-medium text-[#15131f]">Contents</p>
                  <PostContents items={outline} />
                </nav>
              )}
              <div className="post-offer">
                <p className="text-[21px] font-medium leading-snug tracking-[-0.025em] text-white">Want this working in your business?</p>
                <p className="mb-6 mt-3 text-[16px] leading-relaxed text-white/75">
                  Tell us how it is handled today. We will say plainly whether we can help. Projects start from {startingPrice}.
                </p>
                <BookCallLink size="sm" />
              </div>
            </aside>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="paper border-t border-[#e2deef] py-16 md:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <h2 className="t-h2 text-[#15131f]">More articles.</h2>
              <Link href="/blog" className="text-[17px] font-medium text-[#5a28cf] underline underline-offset-4">
                All articles
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <li key={p.id} className="min-w-0">
                  <PostCard post={p} heading="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCTASection />
    </>
  );
}
