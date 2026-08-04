import { ImageResponse } from "next/og";
import { MONOGRAM_SQUARE_VIEWBOX, PATH_I, PATH_M } from "@/components/brand/paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#DFB259",
        }}
      >
        <svg viewBox={MONOGRAM_SQUARE_VIEWBOX} width="100%" height="100%">
          <path d={PATH_M} fill="#17140F" />
          <path d={PATH_I} fill="#17140F" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
