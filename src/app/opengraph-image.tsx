import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "NeuraMsg: WhatsApp & Instagram automation for Indian businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** A-10: default social share image (pages without their own inherit it). */
export default async function OgImage() {
  const icon = await readFile(join(process.cwd(), "public/brand/neuramsg-app-512.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf8f4",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -160,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "#ef3d23",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${icon}`} width={72} height={72} style={{ borderRadius: 18 }} alt="" />
          <span style={{ fontSize: 40, fontWeight: 700, color: "#1e1a17" }}>neuramsg</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <span style={{ fontSize: 22, letterSpacing: 3, color: "#d4321a", textTransform: "uppercase" }}>
            WhatsApp · Instagram · SMS · Email
          </span>
          <span style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, color: "#1e1a17", marginTop: 18 }}>
            Turn every chat into a customer.
          </span>
          <span style={{ fontSize: 28, color: "#6b655d", marginTop: 22 }}>
            Bulk broadcasts from Excel · No-code chatbot · Team inbox
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
