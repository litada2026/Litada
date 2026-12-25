import type { ReactNode } from "react";

import { drawingText, type Translate } from "@/dictionaries/drawings";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/*
 * One illustration per service, drawn in the brand palette (cobalt, violet,
 * magenta). They show how each service works, not product screenshots or data.
 */

const INK = "#181a45";
const MUTED = "#5b5e80";
const RULE = "#d8daf2";
const LINE = "#c9cbef";
const TINT = "#eef0ff";
const PLACEHOLDER = "#e4e5f7";

function Frame({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-labelledby={`${id}-title`}
      className={cn("h-auto w-full", className)}
      fontFamily="inherit"
    >
      <title id={`${id}-title`}>{title}</title>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3346f0" />
          <stop offset="0.5" stopColor="#6d31f0" />
          <stop offset="1" stopColor="#a42fe6" />
        </linearGradient>
        <linearGradient id={`${id}-v`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3346f0" />
          <stop offset="1" stopColor="#a42fe6" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" rx="20" fill="#f4f3ff" />
      {children}
    </svg>
  );
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
  size = 13,
  weight = 600,
  fill = INK,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  weight?: number;
  fill?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={fill}>
      {children}
    </text>
  );
}

/** Transformation Consulting: maturity rising along a phased roadmap. */
type IllustrationProps = { className?: string; tr: Translate };

function RoadmapIllustration({ className, tr }: IllustrationProps) {
  const id = "il-tc";
  const bars = [30, 50, 74, 100, 130];
  return (
    <Frame id={id} className={className} title={tr("Roadmap chuyển đổi: từ hiện trạng, qua lộ trình, đến mục tiêu")}>
      <Label x={28} y={44} anchor="start" size={15}>{tr("Roadmap chuyển đổi")}</Label>
      <rect x="28" y="56" width="110" height="6" rx="3" fill={PLACEHOLDER} />
      <rect x="28" y="68" width="80" height="6" rx="3" fill={PLACEHOLDER} />

      {bars.map((h, i) => (
        <rect
          key={h}
          x={28 + i * 30}
          y={220 - h}
          width="22"
          height={h}
          rx="5"
          fill={i < 2 ? RULE : `url(#${id}-v)`}
        />
      ))}
      <Label x={28} y={244} anchor="start" size={12} weight={400} fill={MUTED}>{tr("Mức độ trưởng thành số")}</Label>

      <path
        d="M226 205 C266 205 264 140 298 140 S336 70 372 66"
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [226, 205],
        [298, 140],
        [372, 66],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="8" fill="white" stroke={`url(#${id}-g)`} strokeWidth="4" />
      ))}
      <Label x={226} y={234} size={12}>{tr("Hiện trạng")}</Label>
      <Label x={298} y={120} size={12}>{tr("Lộ trình")}</Label>
      <Label x={388} y={44} anchor="end" size={12}>{tr("Mục tiêu")}</Label>
    </Frame>
  );
}

/** Enterprise Architecture: six layers joined to systems through an API bus. */
function LayersIllustration({ className, tr }: IllustrationProps) {
  const id = "il-ea";
  const layers = ["Business", "Process", "Data", "Application", "Integration", "Technology"];
  const fills = ["#3346f0", "#4a41ee", "#603dec", "#7738ea", "#8d34e8", "#a42fe6"];
  const systems = [
    { label: "CRM", y: 34 },
    { label: "ERP", y: 100 },
    { label: "Data", y: 166 },
  ];
  return (
    <Frame id={id} className={className} title={tr("Kiến trúc sáu tầng kết nối các hệ thống qua lớp tích hợp API")}>
      {layers.map((name, i) => {
        const y = 22 + i * 34;
        return (
          <g key={name}>
            <line x1="220" y1={y + 13} x2="262" y2={y + 13} stroke={LINE} strokeWidth="2" />
            <rect x="20" y={y} width="200" height="26" rx="7" fill={fills[i]} />
            <Label x={34} y={y + 17.5} anchor="start" fill="white">{name}</Label>
          </g>
        );
      })}
      <line x1="262" y1="28" x2="262" y2="212" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
      {systems.map((s) => (
        <g key={s.label}>
          <line x1="262" y1={s.y + 20} x2="290" y2={s.y + 20} stroke={`url(#${id}-g)`} strokeWidth="2.5" />
          <circle cx="262" cy={s.y + 20} r="4.5" fill="#3346f0" />
          <rect x="290" y={s.y} width="92" height="40" rx="10" fill="white" stroke={RULE} />
          <Label x={336} y={s.y + 25}>{s.label}</Label>
        </g>
      ))}
      <Label x={322} y={240} size={12} weight={400} fill={MUTED}>{tr("Tích hợp qua API")}</Label>
    </Frame>
  );
}

/** PMO: a portfolio view with timeline bars and red, amber, green status. */
function PortfolioIllustration({ className, tr }: IllustrationProps) {
  const id = "il-pmo";
  const rows = [
    { y: 72, off: 0, w: 120, status: "#22c55e" },
    { y: 104, off: 40, w: 110, status: "#f59e0b" },
    { y: 136, off: 90, w: 100, status: "#ef4444" },
    { y: 168, off: 20, w: 150, status: "#22c55e" },
  ];
  return (
    <Frame id={id} className={className} title={tr("Bảng theo dõi danh mục dự án với tiến độ và trạng thái từng dự án")}>
      <rect x="16" y="16" width="368" height="228" rx="14" fill="white" stroke={RULE} />
      {[34, 48, 62].map((cx) => (
        <circle key={cx} cx={cx} cy="34" r="4" fill={RULE} />
      ))}
      <Label x={84} y={39} anchor="start">{tr("Danh mục dự án")}</Label>
      <line x1="16" y1="50" x2="384" y2="50" stroke={RULE} />
      {rows.map((r) => (
        <g key={r.y}>
          <rect x="32" y={r.y - 4} width="70" height="8" rx="4" fill={PLACEHOLDER} />
          <rect x="116" y={r.y - 6} width="206" height="12" rx="6" fill={TINT} />
          <rect x={116 + r.off} y={r.y - 6} width={r.w} height="12" rx="6" fill={`url(#${id}-g)`} />
          <circle cx="350" cy={r.y} r="6" fill={r.status} />
        </g>
      ))}
      <rect x="32" y="196" width="156" height="36" rx="8" fill={TINT} />
      <Label x={44} y={219} anchor="start" size={12} weight={500} fill={MUTED}>{tr("Tiến độ")}</Label>
      <polyline
        points="112,224 128,218 144,220 160,210 176,204"
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="212" y="196" width="156" height="36" rx="8" fill={TINT} />
      <Label x={224} y={219} anchor="start" size={12} weight={500} fill={MUTED}>{tr("Rủi ro")}</Label>
      <polyline
        points="292,204 308,208 324,206 340,216 356,222"
        fill="none"
        stroke={`url(#${id}-g)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Frame>
  );
}

/** AI: internal documents feed an AI agent that answers questions. */
function KnowledgeAiIllustration({ className, tr }: IllustrationProps) {
  const id = "il-ai";
  return (
    <Frame id={id} className={className} title={tr("Tài liệu nội bộ được AI agent dùng để trả lời câu hỏi")}>
      {[
        [28, 60],
        [40, 72],
        [52, 84],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="70" height="88" rx="8" fill="white" stroke={RULE} />
      ))}
      <rect x="62" y="100" width="48" height="5" rx="2.5" fill={PLACEHOLDER} />
      <rect x="62" y="112" width="40" height="5" rx="2.5" fill={PLACEHOLDER} />
      <rect x="62" y="124" width="44" height="5" rx="2.5" fill={PLACEHOLDER} />
      <rect x="62" y="136" width="30" height="5" rx="2.5" fill={PLACEHOLDER} />
      <Label x={78} y={206} size={12} weight={400} fill={MUTED}>{tr("Tài liệu nội bộ")}</Label>

      <path d="M132 130 H156 M150 124 L157 130 L150 136" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="200" cy="130" r="58" fill="none" stroke={`url(#${id}-g)`} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6" />
      <circle cx="200" cy="130" r="40" fill={`url(#${id}-g)`} />
      <path
        d="M200 108 C202.5 122 206 126.5 220 130 C206 133.5 202.5 138 200 152 C197.5 138 194 133.5 180 130 C194 126.5 197.5 122 200 108 Z"
        fill="white"
      />
      <Label x={200} y={206} size={12} weight={400} fill={MUTED}>AI agent</Label>

      <path d="M244 130 H268 M262 124 L269 130 L262 136" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="282" y="72" width="96" height="48" rx="14" fill="white" stroke={RULE} />
      <rect x="296" y="88" width="64" height="5" rx="2.5" fill={PLACEHOLDER} />
      <rect x="296" y="100" width="44" height="5" rx="2.5" fill={PLACEHOLDER} />
      <rect x="282" y="134" width="96" height="48" rx="14" fill={TINT} stroke={RULE} />
      <rect x="296" y="150" width="60" height="5" rx="2.5" fill="#c9cdfa" />
      <rect x="296" y="162" width="40" height="5" rx="2.5" fill="#c9cdfa" />
      <Label x={330} y={206} size={12} weight={400} fill={MUTED}>{tr("Câu trả lời")}</Label>
    </Frame>
  );
}

/** Omnichannel: every channel around one customer profile. */
function OmnichannelIllustration({ className, tr }: IllustrationProps) {
  const id = "il-omni";
  const channels = [
    { label: "Web", x: 200, y: 38 },
    { label: "App", x: 290, y: 84 },
    { label: "Email", x: 290, y: 176 },
    { label: "Chat", x: 200, y: 222 },
    { label: "Cửa hàng", x: 110, y: 176 },
    { label: "Tổng đài", x: 110, y: 84 },
  ];
  return (
    <Frame id={id} className={className} title={tr("Các kênh web, app, email, chat, cửa hàng và tổng đài cùng nối về một hồ sơ khách hàng")}>
      <circle cx="200" cy="130" r="92" fill="none" stroke={`url(#${id}-g)`} strokeWidth="2" strokeDasharray="5 7" opacity="0.5" />
      {channels.map((c) => (
        <line key={c.label} x1="200" y1="130" x2={c.x} y2={c.y} stroke={LINE} strokeWidth="1.5" />
      ))}
      <circle cx="200" cy="130" r="34" fill={`url(#${id}-g)`} />
      <circle cx="200" cy="121" r="9" fill="white" />
      <path d="M184 146 a16 13 0 0 1 32 0 Z" fill="white" />
      {channels.map((c) => (
        <g key={c.label}>
          <rect x={c.x - 40} y={c.y - 14} width="80" height="28" rx="14" fill="white" stroke={RULE} />
          <Label x={c.x} y={c.y + 4.5} size={12.5}>{tr(c.label)}</Label>
        </g>
      ))}
      <Label x={24} y={246} anchor="start" size={12} weight={400} fill={MUTED}>{tr("Một hồ sơ khách hàng")}</Label>
    </Frame>
  );
}

/** ERP: business modules around one shared core and one source of data. */
function ErpIllustration({ className, tr }: IllustrationProps) {
  const id = "il-erp";
  const left = ["Tài chính", "Mua hàng", "Kho"];
  const right = ["Bán hàng", "Nhân sự", "Sản xuất"];
  const ys = [40, 113, 186];
  return (
    <Frame id={id} className={className} title={tr("Các module tài chính, mua hàng, kho, bán hàng, nhân sự và sản xuất dùng chung một hệ thống ERP")}>
      {ys.map((y, i) => (
        <g key={y}>
          <path d={`M120 ${y + 17} C140 ${y + 17} 140 130 160 130`} fill="none" stroke={LINE} strokeWidth="2" />
          <path d={`M280 ${y + 17} C260 ${y + 17} 260 130 240 130`} fill="none" stroke={LINE} strokeWidth="2" />
          <rect x="24" y={y} width="96" height="34" rx="10" fill="white" stroke={RULE} />
          <Label x={72} y={y + 21.5}>{tr(left[i])}</Label>
          <rect x="280" y={y} width="96" height="34" rx="10" fill="white" stroke={RULE} />
          <Label x={328} y={y + 21.5}>{tr(right[i])}</Label>
        </g>
      ))}
      <rect x="160" y="95" width="80" height="70" rx="16" fill={`url(#${id}-g)`} />
      <Label x={200} y={136} size={18} weight={700} fill="white">ERP</Label>
      <line x1="200" y1="165" x2="200" y2="186" stroke={LINE} strokeWidth="2" />
      <rect x="174" y="192" width="52" height="26" fill={TINT} />
      <ellipse cx="200" cy="218" rx="26" ry="7" fill={TINT} stroke={RULE} />
      <rect x="174" y="192" width="52" height="26" fill={TINT} />
      <line x1="174" y1="192" x2="174" y2="218" stroke={RULE} />
      <line x1="226" y1="192" x2="226" y2="218" stroke={RULE} />
      <ellipse cx="200" cy="192" rx="26" ry="7" fill="white" stroke={RULE} />
      <Label x={200} y={246} size={12} weight={400} fill={MUTED}>{tr("Dữ liệu chung")}</Label>
    </Frame>
  );
}

const byService: Record<string, (props: IllustrationProps) => ReactNode> = {
  "Transformation Consulting": RoadmapIllustration,
  "Enterprise Architecture": LayersIllustration,
  "PMO & Project Excellence": PortfolioIllustration,
  "AI & Intelligent Enterprise": KnowledgeAiIllustration,
  "Omnichannel & Customer Experience": OmnichannelIllustration,
  "ERP & Enterprise Systems": ErpIllustration,
};

/** The illustration for a service, by its title. Renders nothing for unknown titles. */
export function ServiceIllustration({
  service,
  lang,
  className,
}: {
  service: string;
  lang: Locale;
  className?: string;
}) {
  const Illustration = byService[service];
  return Illustration ? <Illustration className={className} tr={drawingText(lang)} /> : null;
}
