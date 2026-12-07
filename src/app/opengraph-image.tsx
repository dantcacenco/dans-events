import { ImageResponse } from "next/og";
import { FACTS } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#3B3536",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Left red accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "10px",
            height: "100%",
            background: "#BC3021",
          }}
        />
        {/* Top-right brand name */}
        <div
          style={{
            position: "absolute",
            top: 72,
            right: 80,
            fontSize: 22,
            fontWeight: 700,
            color: "rgba(255,255,255,0.6)",
            letterSpacing: "6px",
          }}
        >
          {"DAN'S EVENTS"}
        </div>
        {/* Main line, one word per row */}
        <div style={{ display: "flex", flexDirection: "column", marginBottom: 36 }}>
          {["LIGHTS.", "SOUND.", "ACTION."].map((word) => (
            <span key={word} style={{ fontSize: 124, fontWeight: 900, color: "white", lineHeight: 0.94, letterSpacing: "-3px" }}>
              {word}
            </span>
          ))}
        </div>
        {/* Role, then the smaller proof line */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#BC3021", flexShrink: 0 }} />
          <span style={{ fontSize: 30, fontWeight: 700, color: "white", letterSpacing: "2px" }}>
            {FACTS.role.toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", marginTop: 14, fontSize: 22, color: "rgba(255,255,255,0.65)", letterSpacing: "2px" }}>
          {FACTS.proof}
        </div>
      </div>
    ),
    { ...size }
  );
}
