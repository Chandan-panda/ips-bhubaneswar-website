import { ImageResponse } from "next/og";
import { INSTITUTE } from "@/data/institute";

export const runtime = "edge";
export const alt =
  "Institute of Paramedical Science — Bhubaneswar, Odisha";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#0A2447",
          color: "#F6F5F1",
          padding: "64px 72px",
          borderBottom: "14px solid #C69214",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: "#D9A426",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#D9A426",
              fontFamily: "system-ui, sans-serif",
              fontWeight: 600,
            }}
          >
            Baramunda, Bhubaneswar · Odisha
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.06,
              color: "#FFFFFF",
            }}
          >
            {INSTITUTE.name}
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#D5DCE6",
              fontFamily: "system-ui, sans-serif",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            1-Year Programmes in Medical Lab Technology · Physiotherapy · Nursing
            (GDA)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "28px",
            fontFamily: "system-ui, sans-serif",
            fontSize: "24px",
          }}
        >
          <span style={{ color: "#D9A426", fontWeight: 700 }}>
            Total Fee: ₹25,000 (₹5,000 Adm. + ₹20,000 Course) · 10th / +2 Eligible
          </span>
          <span style={{ color: "#FFFFFF" }}>{INSTITUTE.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
