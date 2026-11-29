import { ImageResponse } from "next/og";
import { profile } from "@/data";

export const alt = `${profile.name} – ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Gambar pratinjau saat tautan dibagikan (LinkedIn, WhatsApp, dll).
// Memakai warna yang sama dengan situs.
export default function OpengraphImage() {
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
          background: "linear-gradient(180deg, #e7eaa8 0%, #f6faf7 100%)",
          color: "#1f3a2e",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 24px",
            borderRadius: 999,
            border: "2px solid rgba(31,58,46,0.2)",
            background: "rgba(255,255,255,0.7)",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          {profile.availability}
        </div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, marginTop: 36, lineHeight: 1.05 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700, color: "#3d6b3f", marginTop: 12 }}>
          {profile.role}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#4a5d52", marginTop: 32, maxWidth: 960 }}>
          {profile.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
