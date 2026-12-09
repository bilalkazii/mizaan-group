import { ImageResponse } from "next/og";

export const alt =
  "Mizaan Group — a diversified group shaping Latur and beyond";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 78% 18%, rgba(217,182,111,0.18), transparent 52%), linear-gradient(135deg, #171615 0%, #101010 62%)",
          color: "#F1EBDD",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(217,182,111,0.55)",
              borderRadius: 12,
              color: "#D9B66F",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            M
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 26,
                letterSpacing: 10,
                color: "#F1EBDD",
              }}
            >
              MIZAAN
            </span>
            <span
              style={{
                fontSize: 12,
                letterSpacing: 8,
                color: "#D9B66F",
                marginTop: 4,
              }}
            >
              GROUP
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              lineHeight: 1.06,
              letterSpacing: -1,
              maxWidth: 900,
            }}
          >
            <span>A Diversified Group</span>
            <span style={{ color: "#EACB8C" }}>Shaping Latur &amp; Beyond</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 19,
              letterSpacing: 2,
              color: "#B7B0A3",
            }}
          >
            INFRASTRUCTURE · ENGINEERING · EDUCATION · TECHNOLOGY · RETAIL ·
            REAL ESTATE
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(217,182,111,0.25)",
            paddingTop: 24,
            fontSize: 16,
            letterSpacing: 4,
            color: "#D9B66F",
          }}
        >
          <span>MIZAANGROUP.COM</span>
          <span>LATUR · INDIA</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
