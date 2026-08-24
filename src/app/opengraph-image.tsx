import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf8f3",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#a9724b", letterSpacing: 4 }}>VEYA</div>
        <div
          style={{
            display: "flex",
            fontFamily: "Georgia, serif",
            fontSize: 64,
            lineHeight: 1.15,
            color: "#221f1b",
            maxWidth: 900,
          }}
        >
          Feel more like yourself in your skin.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#46423a" }}>
          Consultation-first aesthetic care
        </div>
      </div>
    ),
    size
  );
}
