import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };

export const contentType = "image/png";

export default function OpenGraphImage() {
  const subtitle = `${site.role}. Systems, products, and applied intelligence.`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 80,
          background:
            "linear-gradient(155deg, #070a12 0%, #0b1020 55%, #070a12 100%)",
          color: "#f4f4f5",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 3,
            background: "#22d3ee",
            marginBottom: 36,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 58,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#ffffff",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 24,
            color: "#a1a1aa",
            fontWeight: 400,
            maxWidth: 820,
            lineHeight: 1.35,
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    { ...size }
  );
}
