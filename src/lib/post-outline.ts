export interface OutlineItem {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/[\s-]+/g, "-") || "section";

/** Returns a function that turns heading text into an id, adding -2, -3 ... to repeats. */
export function createHeadingIds() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = slugify(text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };
}

/** Main headings of a Markdown body ("#" and "##", which both render as h2), skipping code blocks. */
export function postOutline(body: string): OutlineItem[] {
  const nextId = createHeadingIds();
  const items: OutlineItem[] = [];
  let fence: string | null = null;
  for (const line of body.split(/\r?\n/)) {
    const mark = line.match(/^ {0,3}(```|~~~)/)?.[1];
    if (mark) {
      if (!fence) fence = mark;
      else if (fence === mark) fence = null;
      continue;
    }
    if (fence) continue;
    const raw = line.match(/^ {0,3}#{1,2}\s+(.+?)\s*#*\s*$/)?.[1];
    if (!raw) continue;
    const text = raw
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*`~]|(?<!\w)_|_(?!\w)/g, "")
      .trim();
    if (text) items.push({ id: nextId(text), text });
  }
  return items;
}
