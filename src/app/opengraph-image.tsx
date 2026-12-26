import { ImageResponse } from "next/og";

export const alt = "Brian Kimeli - Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #030712 0%, #0a1124 55%, #0f172a 100%)",
          color: "#f9fafb",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(59,130,246,0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#60a5fa",
            letterSpacing: "0.02em",
          }}
        >
          kimeli.vercel.app
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Brian Kimeli
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 38,
              fontWeight: 500,
              color: "#93c5fd",
            }}
          >
            Software Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#9ca3af",
            borderTop: "1px solid rgba(148,163,184,0.2)",
            paddingTop: "24px",
          }}
        >
          Full-stack · Mobile · AI · IoT
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
