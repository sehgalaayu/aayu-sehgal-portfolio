import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

const INSET = 80;
const INK = "#f4f4f2";
const MUTED = "#8a8a86";
const FAINT = "#4a4a47";
const RULE = "rgba(255,255,255,0.08)";

const font = (file: string) => readFileSync(path.join(process.cwd(), "lib/fonts", file));
const fonts = [
  { name: "Display", data: font("Geist-Bold.ttf"), weight: 700 as const, style: "normal" as const },
  { name: "Sans", data: font("DM-Sans-Semibold.ttf"), weight: 600 as const, style: "normal" as const },
  { name: "Mono", data: font("GeistMono-Regular.ttf"), weight: 400 as const, style: "normal" as const },
];

const mark = readFileSync(path.join(process.cwd(), "public/logo-mark.svg"), "base64");

export interface OgCardInput {
  title: string;
  subtitle: string;
  /** Short mono line along the bottom edge, e.g. "Work · 2026". */
  meta: string;
}

export function renderOgCard({ title, subtitle, meta }: OgCardInput) {
  const titleSize = title.length > 16 ? 92 : 120;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: `${INSET - 8}px ${INSET}px`,
          backgroundColor: "#151210",
          backgroundImage:
            "radial-gradient(900px 420px at 88% -10%, rgba(220,108,52,0.24), transparent 70%)",
          color: INK,
          fontFamily: "Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {createElement("img", {
              src: `data:image/svg+xml;base64,${mark}`,
              alt: "",
              width: 44,
              height: 44,
            })}
            <span style={{ fontSize: 24, letterSpacing: "-0.01em" }}>Aayu Sehgal</span>
          </div>
          <span style={{ fontFamily: "Mono", fontSize: 18, color: MUTED }}>
            aayu-sehgal-portfolio.vercel.app
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div
            style={{
              fontFamily: "Display",
              fontWeight: 700,
              fontSize: titleSize,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 28,
              maxWidth: 820,
              fontSize: 30,
              lineHeight: 1.35,
              color: MUTED,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 56,
            paddingTop: 24,
            borderTop: `1px solid ${RULE}`,
            fontFamily: "Mono",
            fontSize: 18,
            color: FAINT,
          }}
        >
          <span style={{ color: MUTED }}>{meta}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: MUTED }}>
            <div style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: "#e0703a" }} />
            Building AI at Skribe
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
