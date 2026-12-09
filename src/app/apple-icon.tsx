import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101010",
          border: "1px solid rgba(217,182,111,0.35)",
        }}
      >
        <div
          style={{
            width: 128,
            height: 128,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(217,182,111,0.55)",
            borderRadius: 24,
            color: "#D9B66F",
            fontSize: 76,
            fontWeight: 600,
          }}
        >
          M
        </div>
      </div>
    ),
    { ...size },
  );
}
