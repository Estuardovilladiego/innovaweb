import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${SITE.brandName} - ${SITE.brandTagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(59,130,246,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(59,130,246,0.1) 0%, transparent 50%)",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "rgba(59,130,246,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#60a5fa",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {SITE.brandInitials}
          </div>
          <span style={{ color: "#a1a1aa", fontSize: "24px" }}>
            {SITE.brandName}
          </span>
        </div>
        <h1
          style={{
            fontSize: "56px",
            fontWeight: 700,
            color: "#fafafa",
            lineHeight: 1.2,
            margin: 0,
            maxWidth: "900px",
          }}
        >
          {SITE.brandTagline}
        </h1>
        <p
          style={{
            fontSize: "28px",
            color: "#a1a1aa",
            marginTop: "24px",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          Páginas web, ecommerce y sistemas a medida · Barranquilla, Colombia
        </p>
      </div>
    ),
    { ...size }
  );
}
