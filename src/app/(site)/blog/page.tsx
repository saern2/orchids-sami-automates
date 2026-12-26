import type { Metadata } from "next";
import PageHeader from "@/components/site/page-header";
import JsonLd from "@/components/site/json-ld";
import PostCard from "@/components/site/post-card";
import FinalCTASection from "@/components/sections/cta-final";
import { getPublishedPosts } from "@/lib/content";
import { postDate } from "@/lib/posts";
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

      <div className="paper py-14 md:py-20">
        <div className="wrap">
        {posts.length === 0 ? (
          <p className="text-[1.0625rem]">The first articles are being written. In the meantime, see our work or book a call.</p>
        ) : (
          <>
            <PostCard post={posts[0]} featured priority />
            {posts.length > 1 && (
              <ul className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {posts.slice(1).map((post) => (
                  <li key={post.id} className="min-w-0">
                    <PostCard post={post} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
        </div>
      </div>

      <FinalCTASection />
    </>
  );
}
