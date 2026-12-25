import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import FinalCTASection from "@/components/sections/cta-final";
import { getPublishedPosts } from "@/lib/content";
import { formatDate, postDate, readingMinutes } from "@/lib/posts";
import { breadcrumbList, pageMetadata } from "@/lib/seo";
import { siteName, siteUrl } from "@/lib/site";

const title = "Blog: practical guides to AI agents and automation";
const description =
  "Guides from Sami Automates on AI voice agents, chatbots, lead generation and n8n workflow automation: what works, what it takes to build, and where to start.";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPublishedPosts();
  return {
    ...pageMetadata({ title, description, path: "/blog" }),
    alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
    // An empty blog page is not worth a place in search results.
    ...(posts.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Blog", path: "/blog" }])} />
      {posts.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Blog",
            name: `${siteName} blog`,
            url: `${siteUrl}/blog`,
            description,
            publisher: { "@type": "Organization", name: siteName, url: siteUrl },
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: `${siteUrl}/blog/${p.slug}`,
              datePublished: postDate(p),
            })),
          }}
        />
      )}

      <PageHeader
        title="Practical guides to AI agents and automation."
        lead="What we have learned building voice agents, chatbots and workflows for real businesses, written for the people who run them."
      />

      <div className="wrap pb-24 md:pb-32">
        {posts.length === 0 ? (
          <p className="t-body border-t border-line pt-12">The first articles are being written. In the meantime, see our work or book a call.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-7 gap-y-14 border-t border-line pt-12 md:grid-cols-2 md:pt-16 lg:grid-cols-3">
            {posts.map((post, i) => (
              <li key={post.id} className="min-w-0">
                <article>
                  <Link href={`/blog/${post.slug}`} className="group block rounded-[28px]">
                    {post.cover_url && (
                      <div className="panel relative mb-5 aspect-[3/2] overflow-hidden">
                        <Image
                          src={post.cover_url}
                          alt=""
                          fill
                          priority={i < 3}
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-[15px] text-dim-text">
                      <time dateTime={postDate(post)}>{formatDate(postDate(post))}</time> · {readingMinutes(post.body)} min read
                    </p>
                    <h2 className="mt-2 text-[22px] font-medium leading-snug tracking-[-0.025em] text-white">{post.title}</h2>
                    <p className="mt-2 text-[16.5px] leading-relaxed text-dim-text">{post.excerpt}</p>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>

      <FinalCTASection />
    </>
  );
}
