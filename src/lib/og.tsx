import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteName, siteUrl } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** The logo as a data URL, or null if the file cannot be read (the image then shows the name as text). */
async function logoDataUrl(): Promise<string | null> {
  try {
    const file = await readFile(join(process.cwd(), "public", "logo.png"));
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

/** 1200x630 share image in the site's colours: logo, a label, and one large line of text. */
export async function renderOgImage({ label, title }: { label: string; title: string }) {
  const logo = await logoDataUrl();
  const text = title.length > 90 ? `${title.slice(0, 87).trimEnd()}...` : title;
  const fontSize = text.length > 60 ? 58 : text.length > 36 ? 68 : 82;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#07070c",
          backgroundImage:
            "radial-gradient(circle at 18% -10%, rgba(139,92,246,0.45), rgba(7,7,12,0) 55%), radial-gradient(circle at 100% 100%, rgba(59,130,246,0.22), rgba(7,7,12,0) 50%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {logo ? (
            <img src={logo} alt="" width={250} height={90} style={{ borderRadius: 12 }} />
          ) : (
            <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>{siteName}</div>
          )}
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "rgba(255,255,255,0.82)",
              border: "1px solid rgba(255,255,255,0.22)",
              borderRadius: 999,
              padding: "10px 26px",
            }}
          >
            {label}
          </div>
        </div>

        <div style={{ display: "flex", fontSize, fontWeight: 600, lineHeight: 1.06, letterSpacing: "-0.04em", maxWidth: 1040 }}>
          {text}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "rgba(255,255,255,0.6)",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex" }}>AI agents, chatbots and workflow automation</div>
          <div style={{ display: "flex" }}>{siteUrl.replace(/^https?:\/\//, "")}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
