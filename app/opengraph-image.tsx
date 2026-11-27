import { ImageResponse } from "next/og";

export const alt = "VidoMate – Multi-Platform Video & Media Downloader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          backgroundColor: "#06070D",
          backgroundImage: "linear-gradient(135deg, #06070D 0%, #0E111E 60%, #16142A 100%)",
          color: "#F8FAFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 34,
              backgroundImage: "linear-gradient(135deg, #8B5CF6, #22D3EE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 0, height: 0, marginLeft: 12, borderTop: "34px solid transparent", borderBottom: "34px solid transparent", borderLeft: "56px solid #06070D" }} />
          </div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: -3 }}>
            <span style={{ color: "#8B5CF6" }}>Vido</span>
            <span style={{ color: "#22D3EE" }}>Mate</span>
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 44, color: "#9EA8C4" }}>Download videos. Anywhere.</div>
        <div style={{ marginTop: 18, fontSize: 24, color: "#22D3EE" }}>
          TikTok · Dailymotion · Pinterest · Instagram · Facebook · Reddit · Threads · YouTube
        </div>
      </div>
    ),
    size
  );
}
