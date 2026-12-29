import { ImageResponse } from "next/og";

export const alt = "Adarsh Kr Tiwari, full-stack AI engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#FAF8F4", color: "#16150F" }}>
        <div style={{ fontSize: 68, lineHeight: 1.15, letterSpacing: "-0.03em", maxWidth: 960 }}>
          I turn messy customer problems into AI products that run in production.
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #E0DCD2", paddingTop: 32, fontSize: 30, color: "#6B665B" }}>
          Adarsh Kr Tiwari, full-stack AI engineer
        </div>
      </div>
    ),
    size,
  );
}
