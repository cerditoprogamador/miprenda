import { ImageResponse } from "next/og";
import { MONOGRAM_SQUARE_VIEWBOX, PATH_I, PATH_M } from "@/components/brand/paths";

// El sitio actual no tiene ninguna imagen de Open Graph: compartido en
// Instagram o WhatsApp (su único canal de tráfico) se ve como una URL
// gris pelada, sin título ni imagen.

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "#FAF7F2",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 128,
            height: 128,
            borderRadius: 28,
            background: "#DFB259",
            marginBottom: 44,
          }}
        >
          <svg viewBox={MONOGRAM_SQUARE_VIEWBOX} width="100%" height="100%">
            <path d={PATH_M} fill="#17140F" />
            <path d={PATH_I} fill="#17140F" />
          </svg>
        </div>

        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, color: "#17140F" }}>
          Mi Prenda
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#6B6154", marginTop: 18 }}>
          Uniformes e indumentaria corporativa en Mendoza
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#17140F",
            marginTop: 40,
            padding: "12px 26px",
            borderRadius: 999,
            background: "#F3E2C2",
          }}
        >
          Bordado · Serigrafía · DTF — desde 10 unidades
        </div>
      </div>
    ),
    { ...size },
  );
}
