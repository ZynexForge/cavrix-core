import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Cavrix Core - AI Engineering Company"
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(to bottom right, #030712, #07111F, #0B1220)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            background: "linear-gradient(to bottom right, #00D4FF, #2563FF)",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "40px",
            boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)",
          }}
        >
          <span style={{ fontSize: "40px", fontWeight: "bold", color: "#030712" }}>C</span>
        </div>
        <h1
          style={{
            fontSize: "72px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          Cavrix Core
        </h1>
        <p
          style={{
            fontSize: "32px",
            color: "#94A3B8",
            textAlign: "center",
          }}
        >
          Engineering Intelligent Systems For The Future
        </p>
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            gap: "20px",
          }}
        >
          <span style={{ color: "#00D4FF", fontSize: "18px" }}>AI Engineering</span>
          <span style={{ color: "#2563FF", fontSize: "18px" }}>Web Development</span>
          <span style={{ color: "#00F5FF", fontSize: "18px" }}>Mobile Apps</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
