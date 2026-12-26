import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createHeadingIds } from "@/lib/post-outline";

const isExternal = (href: string | undefined) => Boolean(href && /^https?:\/\//.test(href) && !href.startsWith("https://sami-automates.site"));

type HastNode = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HastNode[] };

const hastText = (node: HastNode): string => node.value ?? (node.children ?? []).map(hastText).join("");

/** Gives each main heading the id that the contents list links to. */
function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const nextId = createHeadingIds();
    for (const node of tree.children ?? []) {
      if (node.tagName !== "h1" && node.tagName !== "h2") continue;
      const text = hastText(node).trim();
      if (text) node.properties = { ...node.properties, id: nextId(text) };
    }
  };
}

function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children);
  return "";
}

/** A quote that opens with one of these words becomes a coloured note: "> **Short answer:** ..." */
function noteTone(children: ReactNode): string | null {
  const text = plainText(Children.toArray(children)).trim();
  if (/^(short answer|key point|key takeaways?|in short)\b/i.test(text)) return "key";
  if (/^(watch out|warning|careful)\b/i.test(text)) return "warn";
  if (/^(example|from a real build|tip)\b/i.test(text)) return "tip";
  return null;
}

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
        rehypePlugins={[rehypeHeadingIds]}
        components={{
          h1: ({ children: c, id }) => <h2 id={id}>{c}</h2>,
          a: ({ href, children: c }) =>
            isExternal(href) ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {c}
              </a>
            ) : (
              <a href={href}>{c}</a>
            ),
          // The step numbers are drawn in CSS, so a list that starts at 3 has to say so.
          ol: ({ children: c, start }) => (
            <ol start={start} style={{ counterReset: `step ${(start ?? 1) - 1}` }}>
              {c}
            </ol>
          ),
          blockquote: ({ children: c }) => {
            const tone = noteTone(c);
            return tone ? <aside className={`post-note post-note-${tone}`}>{c}</aside> : <blockquote>{c}</blockquote>;
          },
          // Images in posts come from /admin uploads or pasted URLs, with unknown dimensions.
          img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" decoding="async" />,
          table: ({ children: c }) => (
            <div className="post-table" tabIndex={0} role="region" aria-label="Table, scrolls sideways on small screens">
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
