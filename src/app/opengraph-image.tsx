import { ImageResponse } from "next/og";

export const alt = "CODABHI IT SOLUTIONS | Web Development, SEO, SMO";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#f1f1f1",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: "-0.02em" }}>
          <span style={{ color: "#6b7280" }}>COD</span>
          <span style={{ color: "#ff6a00" }}>ABHI</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            color: "#737373",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
          }}
        >
          IT SOLUTIONS
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 32, color: "#404040" }}>
          Web Development · SEO · SMO
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 24, color: "#737373" }}>
          New Delhi, India
        </div>
      </div>
    ),
    { ...size }
  );
}
