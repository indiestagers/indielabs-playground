import { ImageResponse } from "next/og";

export const alt = "Indielabs. Your business, after you close.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Rendered once at build time (also required by the static export).
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#050506",
          color: "#eeeef2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 18, height: 18, borderRadius: 999, background: "#ffb020" }} />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 6 }}>INDIELABS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            Your business,
          </div>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            after you close.
          </div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#ffb020" }}>
            AI receptionist · Google ads · Follow-up · Websites
          </div>
        </div>
      </div>
    ),
    size,
  );
}
