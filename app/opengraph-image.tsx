import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mowlid Haibe — Malitos · Devmalitos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share image: Malitos wordmark (brand artwork) on the site's reference palette. */
export default async function OpenGraphImage() {
  const svg = await readFile(
    path.join(process.cwd(), "public/brand/malitos-wordmark-light-text.svg"),
  );
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(60% 55% at 50% 45%, #10131c 0%, #04070d 100%)",
          color: "#e4e9f2",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={594} height={144} alt="" />
        <div
          style={{
            marginTop: 40,
            fontSize: 40,
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          Mowlid Haibe
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 26,
            color: "rgba(213,219,230,0.6)",
            maxWidth: 820,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          Full-stack software engineer & AI innovator · Next.js · React · Malaysia
        </div>
      </div>
    ),
    { ...size },
  );
}
