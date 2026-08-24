import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#221f1b",
          borderRadius: "50%",
        }}
      >
        <span
          style={{
            fontSize: 34,
            color: "#faf8f3",
            fontFamily: "Georgia, serif",
            transform: "translateY(-1px)",
          }}
        >
          V
        </span>
      </div>
    ),
    size
  );
}
