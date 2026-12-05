import { ImageResponse } from "next/og";
import { BRAND_CONFIG } from "@/config/brand";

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
          backgroundColor: "#0B0D0C",
          color: "#F4F4F0",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "#10B981",
            fontWeight: 600,
          }}
        >
          <span>{BRAND_CONFIG.name.en}</span>
          <span style={{ color: "#323C37" }}>·</span>
          <span style={{ color: "#9BA39E" }}>E-Commerce Services & Product Studio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Better Commerce. Built with Intelligence.
          </div>
          <div style={{ fontSize: "26px", color: "#9BA39E", lineHeight: 1.45 }}>
            Online store setup, store management, catalog optimization, content creation, integrations, and Product Studio for Shopify & Salla merchants.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #232A26",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#9BA39E",
          }}
        >
          <span>English & Arabic (RTL)</span>
          <span style={{ color: "#10B981" }}>Product Studio · In Development</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
