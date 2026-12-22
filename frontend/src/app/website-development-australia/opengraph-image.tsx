import { ImageResponse } from "next/og";

export const alt =
  "Website Development Australia — professional business websites from US$500";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 4,
            color: "#facc15",
            textTransform: "uppercase",
          }}
        >
          Website Development for Australian Businesses
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 32,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1,
          }}
        >
          <span>Professional Business Websites</span>
          <span>
            Starting at <span style={{ color: "#facc15" }}>US$500</span>
          </span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 30,
            lineHeight: 1.4,
            color: "#a1a1aa",
            maxWidth: 900,
          }}
        >
          Responsive web development with essential SEO setup, for Australian
          small businesses.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 24,
            fontWeight: 600,
            color: "#e4e4e7",
          }}
        >
          Rejish Khanal · rejishkhanal.com.np
        </div>
      </div>
    ),
    { ...size }
  );
}
