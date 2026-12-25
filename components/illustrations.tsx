/*
 * Section illustrations, drawn in the same technical-drawing language as the
 * hero stack: cobalt ink lines, pale fills, the logo gradient only on the one
 * node that is LITADA itself. Each drawing carries information from the
 * section it sits in rather than decorating it.
 */

import { drawingText } from "@/dictionaries/drawings";
import type { Locale } from "@/lib/i18n";

const COBALT = "var(--color-cobalt)";
const RULE = "var(--color-rule)";

/* ---------- Packages: how long each package runs ---------- */

export function PackageTimeline({ lang }: { lang: Locale }) {
  const tr = drawingText(lang);
  const x = (week: number) => 92 + week * 19; // weeks 0–12 → 92..320
  const rows = [
    { label: "Readiness", y: 34, min: 2, max: 4 },
    { label: "PMO Setup", y: 76, min: 8, max: 12 },
  ];

  return (
    <svg viewBox="0 0 340 236" role="img" aria-labelledby="pkg-title" className="mt-10 w-full max-w-[22rem]">
      <title id="pkg-title">
        {tr("Thời lượng các gói: Readiness Sprint 2 đến 4 tuần, PMO Setup 8 đến 12 tuần, OmniX theo phạm vi, Advisory hằng tháng")}
      </title>

      {[0, 4, 8, 12].map((w) => (
        <g key={w}>
          <line x1={x(w)} y1={14} x2={x(w)} y2={190} stroke={RULE} strokeDasharray="2 4" />
          <text x={x(w)} y={208} textAnchor="middle" className="fill-muted text-[12px]">
            {w}
          </text>
        </g>
      ))}
      <text x={x(12)} y={226} textAnchor="end" className="fill-muted text-[12px]">
        {tr("tuần")}
      </text>

      {rows.map((row) => (
        <g key={row.label}>
          <text x={0} y={row.y + 11} className="fill-ink text-[13px] font-semibold">
            {row.label}
          </text>
          <rect x={x(0)} y={row.y} width={x(row.min) - x(0)} height={15} rx={2} fill={COBALT} />
          <rect
            x={x(row.min)}
            y={row.y}
            width={x(row.max) - x(row.min)}
            height={15}
            rx={2}
            fill={COBALT}
            fillOpacity={0.28}
          />
        </g>
      ))}

      <text x={0} y={129} className="fill-ink text-[13px] font-semibold">
        OmniX
      </text>
      <rect
        x={x(0)}
        y={114}
        width={x(12) - x(0)}
        height={22}
        rx={2}
        fill="none"
        stroke={COBALT}
        strokeDasharray="5 4"
      />
      <text x={(x(0) + x(12)) / 2} y={129.5} textAnchor="middle" className="fill-cobalt text-[12px]">
        {tr("theo phạm vi")}
      </text>

      <text x={0} y={171} className="fill-ink text-[13px] font-semibold">
        Advisory
      </text>
      <line x1={x(0)} y1={167} x2={x(12)} y2={167} stroke={COBALT} strokeDasharray="1 5" strokeLinecap="round" strokeWidth={2} />
      {[0, 4, 8, 12].map((w) => (
        <circle key={w} cx={x(w)} cy={167} r={6} fill={COBALT} />
      ))}
    </svg>
  );
}

/* ---------- Solutions: who does what ---------- */

const platformColumns = [
  { title: "Omnichannel & CX", items: ["CRM", "Contact Center", "Web/App & Loyalty"] },
  { title: "Data & BI", items: ["Nền tảng dữ liệu", "Dashboard", "KPI"] },
  { title: "AI Solutions", items: ["AI agent", "Knowledge AI", "Tự động hóa"] },
];

export function SolutionsDiagram({ lang }: { lang: Locale }) {
  const tr = drawingText(lang);
  const colX = [0, 350, 700];
  const LIGHT = "#7d93ff";

  return (
    <svg viewBox="0 0 1000 300" role="img" aria-labelledby="sol-title" className="hidden w-full md:block">
      <title id="sol-title">
        {tr("LITADA phụ trách tư vấn, kiến trúc và quản trị triển khai phía trên; đối tác công nghệ cung cấp nền tảng cho ba nhóm giải pháp phía dưới")}
      </title>
      <defs>
        <linearGradient id="sol-band" x1="0" x2="1">
          <stop offset="0" stopColor="#3346f0" />
          <stop offset="1" stopColor="#a42fe6" />
        </linearGradient>
      </defs>

      <rect x={0} y={0} width={1000} height={58} rx={4} fill="url(#sol-band)" />
      <text x={24} y={36} className="fill-white text-[19px] font-semibold">
        LITADA
      </text>
      <text x={104} y={36} className="fill-white/85 text-[17px]">
        {tr("tư vấn, kiến trúc và quản trị triển khai")}
      </text>

      <text x={168} y={90} className="fill-white/55 text-[14px]">
        {tr("Nền tảng do đối tác công nghệ cung cấp")}
      </text>

      {platformColumns.map((col, c) => (
        <g key={col.title}>
          <line x1={colX[c] + 150} y1={58} x2={colX[c] + 150} y2={110} stroke={LIGHT} strokeWidth={2} />
          <circle cx={colX[c] + 150} cy={110} r={4} fill={LIGHT} />
          <text x={colX[c]} y={140} className="fill-white text-[18px] font-semibold">
            {col.title}
          </text>
          {col.items.map((item, i) => (
            <g key={item}>
              <rect
                x={colX[c]}
                y={156 + i * 46}
                width={300}
                height={36}
                rx={3}
                fill="white"
                fillOpacity={0.05}
                stroke="white"
                strokeOpacity={0.22}
              />
              <text x={colX[c] + 14} y={179 + i * 46} className="fill-white/85 text-[15px]">
                {tr(item)}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/* ---------- Academy: the four-step learning loop ---------- */

const academySteps = [
  { name: "Learn", gloss: "Kiến thức ngành" },
  { name: "Practice", gloss: "Case doanh nghiệp" },
  { name: "Build", gloss: "Dự án thực hành" },
  { name: "Present", gloss: "Trình bày kết quả" },
];

export function AcademyLoop({ lang }: { lang: Locale }) {
  const tr = drawingText(lang);
  const cx = 170;
  const cy = 150;
  const r = 84;
  const angles = [-90, 0, 90, 180];
  const pt = (deg: number, radius = r) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)] as const;
  };

  // label placement around each node: top, right, bottom, left
  const labelAt = [
    { dx: 0, dy: -42, anchor: "middle" },
    { dx: 24, dy: -4, anchor: "start" },
    { dx: 0, dy: 36, anchor: "middle" },
    { dx: -24, dy: -4, anchor: "end" },
  ] as const;

  return (
    <svg viewBox="-62 0 464 300" role="img" aria-labelledby="acad-title" className="mt-10 w-full max-w-[24rem]">
      <title id="acad-title">
        {tr("Mỗi chương trình Academy đi qua bốn bước: học kiến thức ngành, thực hành với case doanh nghiệp, làm dự án thực hành và trình bày kết quả")}
      </title>
      <defs>
        <marker id="acad-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 z" fill={COBALT} />
        </marker>
      </defs>

      {angles.map((a) => {
        const [x1, y1] = pt(a + 16);
        const [x2, y2] = pt(a + 74);
        return (
          <path
            key={a}
            d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
            fill="none"
            stroke={COBALT}
            strokeWidth={1.75}
            markerEnd="url(#acad-arrow)"
          />
        );
      })}

      {academySteps.map((step, i) => {
        const [x, y] = pt(angles[i]);
        const l = labelAt[i];
        return (
          <g key={step.name}>
            <circle cx={x} cy={y} r={15} fill={COBALT} />
            <text x={x} y={y + 5} textAnchor="middle" className="fill-white text-[14px] font-semibold">
              {i + 1}
            </text>
            <text x={x + l.dx} y={y + l.dy} textAnchor={l.anchor} className="fill-ink text-[16px] font-semibold">
              {step.name}
            </text>
            <text x={x + l.dx} y={y + l.dy + 17} textAnchor={l.anchor} className="fill-muted text-[13px]">
              {tr(step.gloss)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- Expert network: one point of contact ---------- */

export function ExpertHub({ domains, lang }: { domains: string[]; lang: Locale }) {
  const tr = drawingText(lang);
  const hub = { x: 330, y: 160 };
  const chipX = 500;
  const step = 300 / domains.length;

  return (
    <svg viewBox="0 0 700 330" role="img" aria-labelledby="hub-title" className="mt-12 hidden w-full sm:block">
      {/* <title> must receive a single string, or React fails to hydrate it */}
      <title id="hub-title">
        {`${tr("Doanh nghiệp làm việc với một đầu mối là LITADA; LITADA điều phối chuyên gia và đối tác về")} ${domains.join(", ")}`}
      </title>
      <defs>
        <linearGradient id="hub-fill" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#3346f0" />
          <stop offset="1" stopColor="#a42fe6" />
        </linearGradient>
      </defs>

      {/* client */}
      <rect x={0} y={hub.y - 30} width={150} height={60} rx={4} fill="white" stroke={COBALT} strokeWidth={1.5} />
      <text x={75} y={hub.y + 6} textAnchor="middle" className="fill-ink text-[16px] font-semibold">
        {tr("Doanh nghiệp")}
      </text>

      {/* the single line of contact */}
      <line x1={150} y1={hub.y} x2={hub.x - 56} y2={hub.y} stroke={COBALT} strokeWidth={3} />
      <text x={(150 + hub.x - 56) / 2} y={hub.y - 12} textAnchor="middle" className="fill-muted text-[12px]">
        {tr("một đầu mối")}
      </text>

      {/* fan out to the experts */}
      {domains.map((d, i) => {
        const y = 16 + i * step + step / 2 - 2;
        return (
          <g key={d}>
            <path
              d={`M ${hub.x + 56} ${hub.y} C ${hub.x + 110} ${hub.y}, ${chipX - 60} ${y}, ${chipX} ${y}`}
              fill="none"
              stroke={RULE}
              strokeWidth={1.5}
            />
            <rect x={chipX} y={y - 13} width={190} height={26} rx={3} fill="var(--color-wash)" />
            <text x={chipX + 12} y={y + 5} className="fill-ink text-[13px]">
              {d}
            </text>
          </g>
        );
      })}

      {/* LITADA hub drawn last so it sits over the lines */}
      <circle cx={hub.x} cy={hub.y} r={56} fill="url(#hub-fill)" />
      <text x={hub.x} y={hub.y + 6} textAnchor="middle" className="fill-white text-[17px] font-bold tracking-[0.04em]">
        LITADA
      </text>
    </svg>
  );
}
