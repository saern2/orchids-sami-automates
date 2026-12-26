import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import Markdown from "@/components/site/markdown";
import { BookCallLink, PillLink } from "@/components/site/pill-link";
import FinalCTASection from "@/components/sections/cta-final";
import { getPublishedPosts } from "@/lib/content";
import { formatDate, postDate, readingMinutes } from "@/lib/posts";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import { founderName, siteName, siteUrl } from "@/lib/site";
import { slugSchema } from "@/lib/validation";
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
        <PageHeader title={post.title} lead={post.excerpt} back={{ href: "/blog", label: "All articles" }}>
          <p className="text-[15px] text-dim-text">
            By{" "}
            <Link href="/about" className="link-underline text-white/90">
              {founderName}
            </Link>{" "}
            · <time dateTime={postDate(post)}>{formatDate(postDate(post))}</time> · {readingMinutes(post.body)} min read
          </p>
        </PageHeader>

        <div className="wrap">
          {post.cover_url && (
            <div className="panel relative aspect-[3/2] max-w-[980px] overflow-hidden">
              <Image src={post.cover_url} alt="" fill priority sizes="(min-width: 1060px) 980px, 95vw" className="object-cover" />
            </div>
          )}

          <div className={`max-w-[72ch] pb-14 md:pb-20 ${post.cover_url ? "pt-12 md:pt-16" : ""}`}>
            <Markdown>{post.body}</Markdown>

            {post.tags.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-2" aria-label="Topics">
                {post.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-col items-start gap-4 border-t border-line py-12 sm:flex-row sm:items-center">
            <BookCallLink>Talk it through on a free call</BookCallLink>
            <PillLink href="/services" variant="ghost">
              See what we build
            </PillLink>
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="band band-raised">
          <div className="wrap">
            <h2 className="t-h2 text-white">More articles.</h2>
            <ul className="mt-12 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <p className="text-[15px] text-dim-text">
                      <time dateTime={postDate(p)}>{formatDate(postDate(p))}</time>
                    </p>
                    <h3 className="mt-2 text-[22px] font-medium leading-snug tracking-[-0.025em] text-white">{p.title}</h3>
                    <p className="mt-2 text-[16.5px] leading-relaxed text-dim-text">{p.excerpt}</p>
                  </Link>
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
