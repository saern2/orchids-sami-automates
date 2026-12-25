import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import ChatWidget from "@/components/site/chat-widget";
import Analytics from "@/components/site/analytics";
import { gaId } from "@/lib/analytics";
import { getPublishedPosts, getSetting } from "@/lib/content";
import { bookingIsExternal, bookingUrl } from "@/lib/site";

/** Shared chrome for every public page. The admin panel sits outside this group. */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [contact, posts] = await Promise.all([getSetting("contact"), getPublishedPosts()]);
  // The Blog link appears once the first post is published.
  const showBlog = posts.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-black"
      >
        Skip to content
      </a>
      <Navbar showBlog={showBlog} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer contact={contact} showBlog={showBlog} />
      <ChatWidget bookingUrl={bookingUrl} bookingIsExternal={bookingIsExternal} />
      {/* Off by default: nothing is loaded unless NEXT_PUBLIC_GA_ID is set at build time. */}
      {gaId && <Analytics gaId={gaId} bookingUrl={bookingIsExternal ? bookingUrl : null} />}
    </div>
  );
}
