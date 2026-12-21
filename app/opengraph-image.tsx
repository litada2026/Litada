import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { site } from "@/data/seo";

export const alt = "LITADA Consulting: Strategy. Architecture. Execution.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same isometric plates as the hero, simplified for a static card.
const W = 150;
const T = 10;
const GAP = 34;
const COS = 0.866;
const SIN = 0.5;
const FROM = [0x33, 0x46, 0xf0];
const TO = [0xa4, 0x2f, 0xe6];

function mix(t: number, darken = 0) {
  const [r, g, b] = FROM.map((c, i) => Math.round((c + (TO[i] - c) * t) * (1 - darken)));
  return `rgb(${r},${g},${b})`;
}

function plates() {
  const out = [];
  for (let level = 0; level < 6; level++) {
    const z = level * GAP;
    const t = level / 5;
    const A = [0, -z];
    const B = [W * COS, W * SIN - z];
    const C = [0, 2 * W * SIN - z];
    const D = [-W * COS, W * SIN - z];
    const p = (pts: number[][]) => pts.map(([x, y]) => `${x},${y}`).join(" ");
    const dn = ([x, y]: number[]) => [x, y + T];
    out.push(
      <polygon key={`l${level}`} points={p([D, C, dn(C), dn(D)])} fill={mix(t, 0.35)} />,
      <polygon key={`r${level}`} points={p([C, B, dn(B), dn(C)])} fill={mix(t, 0.18)} />,
      <polygon key={`t${level}`} points={p([A, B, C, D])} fill={mix(t)} />,
    );
  }
  return out;
}

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "app/public/logo-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "64px 80px",
          background: "#fbfbfe",
          color: "#181a45",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={52} height={52} alt="" />
            <span style={{ fontWeight: 700, letterSpacing: 1 }}>LITADA</span>
            <span style={{ color: "#5b5e80" }}>Consulting</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", color: "#3346f0", fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>
            <span>Strategy.</span>
            <span>Architecture.</span>
            <span>Execution.</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#5b5e80" }}>
            {site.url.replace("https://", "")}
          </div>
        </div>

        <svg width="400" height="440" viewBox="-140 -185 280 370">
          {plates()}
        </svg>
      </div>
    ),
    size,
  );
}
