import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/** Link preview image, set in the site's heading face. */
export async function ogImage(title: string, line: string) {
  const font = await readFile(join(process.cwd(), "assets", "Newsreader.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#FAF8F4", color: "#16150F", fontFamily: "Newsreader" }}>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1, letterSpacing: "-0.028em", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #E0DCD2", paddingTop: 32, fontSize: 34, lineHeight: 1.35 }}>
          <div style={{ display: "flex" }}>{site.name}</div>
          <div style={{ display: "flex", color: "#6B665B" }}>{line}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Newsreader", data: font, weight: 400, style: "normal" }] },
  );
}
