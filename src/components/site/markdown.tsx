import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const isExternal = (href: string | undefined) => Boolean(href && /^https?:\/\//.test(href) && !href.startsWith("https://sami-automates.site"));

/**
 * Renders a post body. Raw HTML in the Markdown is not rendered (react-markdown
 * escapes it), so a post can never inject scripts. A "# heading" in the body is
 * demoted to h2 because the page already has its one h1.
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="post-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children: c }) => <h2>{c}</h2>,
          a: ({ href, children: c }) =>
            isExternal(href) ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {c}
              </a>
            ) : (
              <a href={href}>{c}</a>
            ),
          // Images in posts come from /admin uploads or pasted URLs, with unknown dimensions.
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" decoding="async" />,
          table: ({ children: c }) => (
            <div className="post-table">
              <table>{c}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
