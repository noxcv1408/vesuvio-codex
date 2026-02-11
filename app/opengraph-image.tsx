import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vesuvio Digital Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px",
          background: "linear-gradient(135deg, #0a0f1c 0%, #1d2739 55%, #f15a2c 120%)",
          color: "#f8f8f6",
        }}
      >
        <div style={{ fontSize: 30, opacity: 0.9 }}>Vesuvio Digital Studio</div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: "90%" }}>
          Web, SEO e Automazione che acquisiscono clienti.
        </div>
        <div style={{ fontSize: 26, opacity: 0.9 }}>Napoli, Italia</div>
      </div>
    ),
    { ...size },
  );
}
