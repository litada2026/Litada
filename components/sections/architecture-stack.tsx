import { architectureLayers } from "@/data/site-data";

/*
 * Isometric drawing of the six enterprise-architecture layers.
 * Plates are drawn bottom (technology) to top (business) so upper plates
 * overlap lower ones, and they assemble in that order on page load.
 */

const W = 200; // plate width/depth in model units
const T = 12; // plate thickness
const GAP = 46; // vertical distance between plates
const COS = 0.866;
const SIN = 0.5;

// Logo gradient endpoints: cobalt at the technology base, violet at the business top.
const FROM = [0x23, 0x40, 0xd8];
const TO = [0x9b, 0x3b, 0xf5];

function mix(t: number, shade = 0) {
  const [r, g, b] = FROM.map((c, i) => c + (TO[i] - c) * t).map((c) =>
    Math.round(shade < 0 ? c * (1 + shade) : c + (255 - c) * shade),
  );
  return `rgb(${r} ${g} ${b})`;
}

const pts = (list: [number, number][]) => list.map(([x, y]) => `${x},${y}`).join(" ");

export function ArchitectureStack() {
  const count = architectureLayers.length;
  // Draw from the bottom plate up so each plate sits over the one below.
  const order = [...architectureLayers].map((layer, i) => ({ layer, i })).reverse();

  return (
    <svg
      viewBox="-185 -245 560 470"
      role="img"
      aria-labelledby="stack-title"
      className="h-auto w-full max-w-[34rem]"
    >
      <title id="stack-title">
        Sáu tầng kiến trúc doanh nghiệp: kinh doanh, quy trình, dữ liệu, ứng dụng, tích hợp và hạ
        tầng công nghệ
      </title>

      {order.map(({ layer, i }, drawIndex) => {
        const level = count - 1 - i; // 0 = bottom plate
        const z = level * GAP;
        const t = level / (count - 1);

        const A: [number, number] = [0, -z];
        const B: [number, number] = [W * COS, W * SIN - z];
        const C: [number, number] = [0, 2 * W * SIN - z];
        const D: [number, number] = [-W * COS, W * SIN - z];
        const down = ([x, y]: [number, number]): [number, number] => [x, y + T];

        const labelY = B[1];

        return (
          <g
            key={layer.id}
            className="plate-in"
            style={{ animationDelay: `${0.15 + drawIndex * 0.11}s` }}
          >
            {/* left and right side faces, then the top face */}
            <polygon points={pts([D, C, down(C), down(D)])} fill={mix(t, -0.35)} />
            <polygon points={pts([C, B, down(B), down(C)])} fill={mix(t, -0.18)} />
            <polygon points={pts([A, B, C, D])} fill={mix(t)} />
            {/* a faint inner outline on the top face, like a drawn plate */}
            <polygon
              points={pts([
                [A[0], A[1] + 14],
                [B[0] - 24, B[1]],
                [C[0], C[1] - 14],
                [D[0] + 24, D[1]],
              ])}
              fill="none"
              stroke="white"
              strokeOpacity={0.28}
            />

            {/* leader line and label to the right */}
            <line
              x1={B[0] + 8}
              y1={labelY}
              x2={B[0] + 40}
              y2={labelY}
              stroke="var(--color-rule)"
              strokeWidth={1.5}
            />
            <text x={B[0] + 48} y={labelY - 2} className="fill-ink text-[17px] font-semibold">
              {layer.name}
            </text>
            <text x={B[0] + 48} y={labelY + 17} className="fill-muted text-[14px]">
              {layer.gloss}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
