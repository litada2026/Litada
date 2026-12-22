"use client";

import Link from "next/link";
import {
  Activity,
  AppWindow,
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowRightLeft,
  Bell,
  Blocks,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartColumn,
  ClipboardCheck,
  Cloud,
  Compass,
  Container,
  Contact,
  CreditCard,
  Database,
  DatabaseZap,
  FileSearch,
  FileText,
  FolderOpen,
  Gauge,
  Gift,
  GitBranch,
  Globe,
  HardDrive,
  Headset,
  History,
  KeyRound,
  Landmark,
  Layers,
  LayoutDashboard,
  ListChecks,
  Lock,
  MessageCircle,
  MessagesSquare,
  MonitorSmartphone,
  Network,
  Package,
  Plug,
  RefreshCw,
  Route,
  ScrollText,
  Search,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Target,
  ToggleRight,
  Truck,
  UserCheck,
  UserCog,
  Users,
  Wallet,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { Section } from "@/components/ui/section-heading";
import { capabilitySlug } from "@/data/site-data";
import { cn } from "@/lib/utils";

/*
 * Reference architecture drawings, drawn in HTML so text stays sharp and
 * selectable. They are LITADA's own generic reference models, not client work.
 * On narrow screens each drawing keeps its width and scrolls sideways.
 */

type Item = { icon: LucideIcon; label: string };

/** Cobalt → magenta, one step per layer, matching the logo gradient. */
const ramp = ["#3346f0", "#4a41ee", "#603dec", "#7738ea", "#8d34e8", "#a42fe6"];

/* ------------------------------------------------------------ primitives */

function Node({ icon: Icon, label }: Item) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-rule bg-white px-2.5 py-2 text-[0.8125rem] font-medium leading-tight text-ink">
      <Icon aria-hidden className="h-4 w-4 shrink-0 text-cobalt" />
      <span className="min-w-0">{label}</span>
    </div>
  );
}

function Layer({
  name,
  gloss,
  color,
  items,
  className,
}: {
  name: string;
  gloss?: string;
  color: string;
  items: Item[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-[8.5rem_1fr] overflow-hidden rounded-xl border border-rule bg-paper", className)}>
      <div style={{ backgroundColor: color }} className="flex flex-col justify-center px-3 py-2.5 text-white">
        <span className="text-[0.875rem] font-semibold leading-tight">{name}</span>
        {gloss && <span className="mt-0.5 text-[0.6875rem] text-white/80">{gloss}</span>}
      </div>
      <div
        className="grid gap-2 p-2.5"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map((item) => (
          <Node key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}

/** Arrow between two stacked layers, with what passes between them. */
function Down({ label, both }: { label?: string; both?: boolean }) {
  const Icon = both ? ArrowDownUp : ArrowDown;
  return (
    <div className="flex h-7 items-center justify-center gap-2 text-[0.6875rem] text-muted" aria-hidden>
      <Icon className="h-3.5 w-3.5 text-violet" />
      {label && <span>{label}</span>}
    </div>
  );
}

function Rail({ title, icon: Icon, items }: { title: string; icon: LucideIcon; items: string[] }) {
  return (
    <div className="flex flex-1 flex-col rounded-xl border border-dashed border-violet/40 bg-wash/70 p-3">
      <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
        <Icon aria-hidden className="h-4 w-4 text-violet" />
        {title}
      </p>
      <ul className="mt-2.5 space-y-1.5 text-[0.75rem] leading-snug text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-1.5">
            <span aria-hidden className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-violet" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Layers on the left, cross-cutting concerns as rails on the right. */
function Stack({ children, rails }: { children: ReactNode; rails: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_11.5rem] gap-3">
      <div>{children}</div>
      <div className="flex flex-col gap-3">{rails}</div>
    </div>
  );
}

/* --------------------------------------------------------------- drawings */

function EnterpriseDrawing() {
  return (
    <Stack
      rails={
        <>
          <Rail
            title="Quản trị kiến trúc"
            icon={Landmark}
            items={["Nguyên tắc kiến trúc", "Tiêu chuẩn công nghệ", "Hội đồng kiến trúc", "Lộ trình chuyển đổi"]}
          />
          <Rail
            title="An toàn thông tin"
            icon={ShieldCheck}
            items={["Phân quyền truy cập", "Bảo vệ dữ liệu", "Đánh giá rủi ro", "Tuân thủ quy định"]}
          />
        </>
      }
    >
      <Layer
        name="Chiến lược"
        gloss="Strategy"
        color="#181a45"
        items={[
          { icon: Compass, label: "Tầm nhìn & mục tiêu" },
          { icon: Target, label: "KPI & kết quả" },
          { icon: Workflow, label: "Chuỗi giá trị" },
          { icon: BriefcaseBusiness, label: "Danh mục đầu tư" },
        ]}
      />
      <Down both label="Chiến lược định hướng xuống, số liệu vận hành phản hồi lên" />
      <div className="space-y-1.5">
        <Layer name="Kinh doanh" gloss="Business" color={ramp[0]} items={[
          { icon: Blocks, label: "Năng lực kinh doanh" },
          { icon: Package, label: "Sản phẩm & dịch vụ" },
          { icon: Users, label: "Khách hàng & kênh" },
          { icon: Network, label: "Đơn vị tổ chức" },
        ]} />
        <Layer name="Quy trình" gloss="Process" color={ramp[1]} items={[
          { icon: Workflow, label: "Quy trình lõi" },
          { icon: UserCog, label: "Vai trò & trách nhiệm" },
          { icon: ListChecks, label: "Quy tắc nghiệp vụ" },
          { icon: Gauge, label: "Chỉ số vận hành" },
        ]} />
        <Layer name="Dữ liệu" gloss="Data" color={ramp[2]} items={[
          { icon: Database, label: "Thực thể dữ liệu" },
          { icon: DatabaseZap, label: "Dữ liệu chủ" },
          { icon: ArrowRightLeft, label: "Luồng thông tin" },
          { icon: UserCheck, label: "Chủ sở hữu dữ liệu" },
        ]} />
        <Layer name="Ứng dụng" gloss="Application" color={ramp[3]} items={[
          { icon: Contact, label: "CRM" },
          { icon: Building2, label: "ERP" },
          { icon: AppWindow, label: "Ứng dụng chuyên ngành" },
          { icon: MessagesSquare, label: "Công cụ cộng tác" },
        ]} />
        <Layer name="Tích hợp" gloss="Integration" color={ramp[4]} items={[
          { icon: Plug, label: "API" },
          { icon: Zap, label: "Sự kiện & hàng đợi" },
          { icon: RefreshCw, label: "Đồng bộ dữ liệu" },
          { icon: Route, label: "Kết nối đối tác" },
        ]} />
        <Layer name="Hạ tầng" gloss="Technology" color={ramp[5]} items={[
          { icon: Cloud, label: "Cloud" },
          { icon: Server, label: "Máy chủ & mạng" },
          { icon: MonitorSmartphone, label: "Thiết bị đầu cuối" },
          { icon: HardDrive, label: "Sao lưu & phục hồi" },
        ]} />
      </div>
    </Stack>
  );
}

function SystemDrawing() {
  return (
    <Stack
      rails={
        <>
          <Rail
            title="Bảo mật"
            icon={Lock}
            items={["Xác thực & phân quyền", "Mã hóa dữ liệu", "Tường lửa ứng dụng", "Quản lý khóa bí mật"]}
          />
          <Rail
            title="Vận hành"
            icon={Activity}
            items={["Giám sát & cảnh báo", "Nhật ký tập trung", "Triển khai tự động (CI/CD)", "Kế hoạch dự phòng"]}
          />
        </>
      }
    >
      <Layer name="Kênh tiếp cận" color={ramp[0]} items={[
        { icon: Globe, label: "Website" },
        { icon: Smartphone, label: "Ứng dụng di động" },
        { icon: MessageCircle, label: "Chat & mạng xã hội" },
        { icon: Store, label: "Cửa hàng & POS" },
      ]} />
      <Down label="HTTPS" />
      <Layer name="Lớp truy cập" color={ramp[1]} items={[
        { icon: Route, label: "Cổng API" },
        { icon: KeyRound, label: "Đăng nhập một lần" },
        { icon: Network, label: "Cân bằng tải" },
        { icon: Zap, label: "CDN" },
      ]} />
      <Down label="API" />
      <Layer name="Dịch vụ nghiệp vụ" color={ramp[2]} items={[
        { icon: Contact, label: "Khách hàng" },
        { icon: ShoppingCart, label: "Đơn hàng" },
        { icon: Truck, label: "Kho & giao vận" },
        { icon: Wallet, label: "Tài chính" },
        { icon: Users, label: "Nhân sự" },
      ]} />
      <Down both label="sự kiện & đồng bộ" />
      <Layer name="Tích hợp" color={ramp[3]} items={[
        { icon: Zap, label: "Hàng đợi sự kiện" },
        { icon: Plug, label: "API nội bộ" },
        { icon: RefreshCw, label: "ETL theo lịch" },
        { icon: Route, label: "Webhook đối tác" },
      ]} />
      <Down label="đọc / ghi" />
      <Layer name="Dữ liệu" color={ramp[4]} items={[
        { icon: Database, label: "CSDL giao dịch" },
        { icon: DatabaseZap, label: "Kho dữ liệu" },
        { icon: Gauge, label: "Bộ nhớ đệm" },
        { icon: FolderOpen, label: "Lưu trữ tệp" },
      ]} />
      <Down />
      <Layer name="Hạ tầng" color={ramp[5]} items={[
        { icon: Cloud, label: "Cloud / máy chủ" },
        { icon: Container, label: "Container" },
        { icon: HardDrive, label: "Sao lưu" },
        { icon: Layers, label: "Dev / Test / Prod" },
      ]} />
    </Stack>
  );
}

function ProductDrawing() {
  return (
    <Stack
      rails={
        <>
          <Rail
            title="Yêu cầu phi chức năng"
            icon={ListChecks}
            items={["Hiệu năng & tốc độ", "Khả năng mở rộng", "Bảo mật", "Thời gian hoạt động"]}
          />
          <Rail
            title="Đo lường sản phẩm"
            icon={ChartColumn}
            items={["Tỷ lệ kích hoạt", "Tỷ lệ quay lại", "Tỷ lệ chuyển đổi", "Mức độ hài lòng"]}
          />
        </>
      }
    >
      <Layer name="Trải nghiệm" gloss="Người dùng nhìn thấy" color={ramp[0]} items={[
        { icon: Globe, label: "Web khách hàng" },
        { icon: Smartphone, label: "App di động" },
        { icon: LayoutDashboard, label: "Trang quản trị" },
        { icon: Building2, label: "Cổng đối tác" },
      ]} />
      <Down />
      <Layer name="Mô-đun nghiệp vụ" gloss="Tính năng của sản phẩm" color={ramp[1]} items={[
        { icon: Package, label: "Danh mục" },
        { icon: ShoppingCart, label: "Đặt hàng" },
        { icon: Gift, label: "Khuyến mãi & điểm" },
        { icon: Headset, label: "Chăm sóc khách hàng" },
        { icon: ChartColumn, label: "Báo cáo" },
      ]} />
      <Down label="gọi dịch vụ dùng chung" />
      <Layer name="Dịch vụ dùng chung" gloss="Viết một lần, dùng nhiều nơi" color={ramp[2]} items={[
        { icon: KeyRound, label: "Tài khoản & quyền" },
        { icon: CreditCard, label: "Thanh toán" },
        { icon: Bell, label: "Thông báo" },
        { icon: Search, label: "Tìm kiếm" },
        { icon: FolderOpen, label: "Tệp & hình ảnh" },
      ]} />
      <Down both label="sự kiện sử dụng" />
      <Layer name="Dữ liệu & AI" color={ramp[4]} items={[
        { icon: Activity, label: "Sự kiện sử dụng" },
        { icon: UserCheck, label: "Hồ sơ khách hàng" },
        { icon: Sparkles, label: "Gợi ý cá nhân hóa" },
        { icon: LayoutDashboard, label: "Bảng điều khiển" },
      ]} />
      <Down />
      <Layer name="Nền tảng" color={ramp[5]} items={[
        { icon: Cloud, label: "Hạ tầng cloud" },
        { icon: GitBranch, label: "CI/CD" },
        { icon: ToggleRight, label: "Bật / tắt tính năng" },
        { icon: Activity, label: "Giám sát hiệu năng" },
      ]} />
    </Stack>
  );
}

function DataColumn({ title, color, items }: { title: string; color: string; items: Item[] }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-rule bg-paper">
      <p style={{ backgroundColor: color }} className="px-3 py-2 text-[0.8125rem] font-semibold text-white">
        {title}
      </p>
      <div className="flex flex-1 flex-col gap-2 p-2.5">
        {items.map((item) => (
          <Node key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}

function DataDrawing() {
  const columns: { title: string; items: Item[] }[] = [
    {
      title: "Nguồn",
      items: [
        { icon: Building2, label: "ERP" },
        { icon: Contact, label: "CRM" },
        { icon: Globe, label: "Website & app" },
        { icon: FileText, label: "Excel & tệp" },
      ],
    },
    {
      title: "Thu thập",
      items: [
        { icon: RefreshCw, label: "Đồng bộ theo lịch" },
        { icon: Zap, label: "Luồng thời gian thực" },
        { icon: Plug, label: "Kết nối API" },
      ],
    },
    {
      title: "Lưu trữ",
      items: [
        { icon: Database, label: "Vùng dữ liệu thô" },
        { icon: ListChecks, label: "Vùng đã làm sạch" },
        { icon: DatabaseZap, label: "Vùng phục vụ" },
      ],
    },
    {
      title: "Lớp ngữ nghĩa",
      items: [
        { icon: Target, label: "Định nghĩa chỉ số" },
        { icon: Blocks, label: "Mô hình dữ liệu" },
        { icon: KeyRound, label: "Quyền truy cập" },
      ],
    },
    {
      title: "Khai thác",
      items: [
        { icon: LayoutDashboard, label: "Báo cáo & BI" },
        { icon: ChartColumn, label: "Phân tích" },
        { icon: BrainCircuit, label: "Mô hình AI" },
        { icon: Plug, label: "API dữ liệu" },
      ],
    },
  ];
  return (
    <div>
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch">
        {columns.map((col, i) => (
          <div key={col.title} className="contents">
            <DataColumn title={col.title} color={ramp[i + 1]} items={col.items} />
            {i < columns.length - 1 && (
              <div aria-hidden className="flex items-center px-1.5 text-violet">
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-dashed border-violet/40 bg-wash/70 p-3">
        <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-ink">
          <Landmark aria-hidden className="h-4 w-4 text-violet" />
          Quản trị dữ liệu, áp dụng xuyên suốt
        </p>
        <div className="mt-2.5 grid grid-cols-5 gap-2">
          {[
            { icon: FileSearch, label: "Danh mục dữ liệu" },
            { icon: ClipboardCheck, label: "Chất lượng dữ liệu" },
            { icon: GitBranch, label: "Truy vết nguồn gốc" },
            { icon: Lock, label: "Bảo mật & phân quyền" },
            { icon: UserCheck, label: "Chủ sở hữu dữ liệu" },
          ].map((item) => (
            <Node key={item.label} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function AiDrawing() {
  return (
    <Stack
      rails={
        <>
          <Rail
            title="Quản trị & an toàn"
            icon={ShieldCheck}
            items={["Con người duyệt việc quan trọng", "Phân quyền theo dữ liệu", "Lọc nội dung nhạy cảm", "Nhật ký kiểm toán"]}
          />
          <Rail
            title="Đo lường"
            icon={Gauge}
            items={["Độ chính xác câu trả lời", "Chi phí mỗi tác vụ", "Thời gian phản hồi", "Mức độ sử dụng"]}
          />
        </>
      }
    >
      <Layer name="Người dùng & kênh" color={ramp[0]} items={[
        { icon: Users, label: "Nhân viên" },
        { icon: Contact, label: "Khách hàng" },
        { icon: MessageCircle, label: "Chat & email" },
        { icon: AppWindow, label: "Ứng dụng hiện có" },
      ]} />
      <Down label="yêu cầu" />
      <Layer name="Điều phối" gloss="Bộ não của hệ thống" color={ramp[1]} items={[
        { icon: Search, label: "Hiểu yêu cầu" },
        { icon: Route, label: "Chọn agent phù hợp" },
        { icon: ListChecks, label: "Lập kế hoạch" },
        { icon: ShieldCheck, label: "Kiểm tra chính sách" },
      ]} />
      <Down both />
      <Layer name="AI agents" gloss="Mỗi agent một việc" color={ramp[2]} items={[
        { icon: FileSearch, label: "Trợ lý tri thức" },
        { icon: ChartColumn, label: "Phân tích dữ liệu" },
        { icon: Bot, label: "Xử lý tác vụ" },
        { icon: Headset, label: "Chăm sóc khách hàng" },
      ]} />
      <Down both label="dùng công cụ, tra cứu tri thức" />
      <div className="grid grid-cols-2 gap-1.5">
        <Layer name="Công cụ & tích hợp" color={ramp[3]} className="grid-cols-[6.5rem_1fr]" items={[
          { icon: Building2, label: "CRM / ERP" },
          { icon: FileText, label: "Tài liệu" },
        ]} />
        <Layer name="Tri thức & bộ nhớ" color={ramp[4]} className="grid-cols-[6.5rem_1fr]" items={[
          { icon: FolderOpen, label: "Kho tài liệu" },
          { icon: History, label: "Lịch sử hội thoại" },
        ]} />
      </div>
      <Down />
      <Layer name="Nền tảng mô hình" color={ramp[5]} items={[
        { icon: BrainCircuit, label: "Mô hình ngôn ngữ" },
        { icon: Layers, label: "Mô hình nhúng" },
        { icon: Route, label: "Cổng mô hình" },
        { icon: Cloud, label: "Hạ tầng" },
      ]} />
    </Stack>
  );
}

function PmoDrawing() {
  const phases = ["Khởi động", "Lập kế hoạch", "Triển khai", "Kiểm soát", "Bàn giao"];
  const gates = ["Duyệt phạm vi", "Duyệt kế hoạch", "Duyệt nghiệm thu", "Duyệt vận hành chính thức"];
  const lanes: { name: string; icon: LucideIcon; cells: string[] }[] = [
    {
      name: "Doanh nghiệp",
      icon: Building2,
      cells: [
        "Xác định mục tiêu, người bảo trợ dự án",
        "Duyệt kế hoạch và ngân sách",
        "Cử người dùng chủ chốt tham gia",
        "Họp ban chỉ đạo hằng tháng",
        "Nghiệm thu, tiếp nhận vận hành",
      ],
    },
    {
      name: "LITADA PMO",
      icon: ClipboardCheck,
      cells: [
        "Điều lệ dự án, phạm vi, tiêu chí thành công",
        "Kế hoạch tổng thể, phân vai trách nhiệm, rủi ro",
        "Điều phối tiến độ hằng tuần",
        "Theo dõi rủi ro, kiểm soát thay đổi",
        "Đào tạo, bàn giao tài liệu",
      ],
    },
    {
      name: "Nhà cung cấp",
      icon: Package,
      cells: [
        "Khảo sát, đề xuất giải pháp",
        "Kế hoạch kỹ thuật chi tiết",
        "Cấu hình, phát triển, tích hợp",
        "Kiểm thử, sửa lỗi",
        "Hỗ trợ sau khi vận hành",
      ],
    },
  ];
  const outputs = ["Điều lệ dự án", "Kế hoạch tổng thể", "Báo cáo tiến độ", "Nhật ký rủi ro & thay đổi", "Biên bản nghiệm thu"];
  const grid = "grid grid-cols-[8.5rem_repeat(5,minmax(0,1fr))] gap-x-3";

  return (
    <div className="space-y-2">
      <div className={grid}>
        <div />
        {phases.map((phase, i) => (
          <div key={phase} className="relative">
            <p
              style={{ backgroundColor: ramp[i + 1] }}
              className="rounded-lg px-3 py-2 text-center text-[0.8125rem] font-semibold text-white"
            >
              {phase}
            </p>
            {i < gates.length && (
              <span
                title={gates[i]}
                className="absolute -right-[0.95rem] top-1/2 z-10 h-4 w-4 -translate-y-1/2 rotate-45 border-2 border-white bg-ink"
              >
                <span className="sr-only">Cổng phê duyệt: {gates[i]}</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <div className={grid}>
        <div />
        {phases.map((phase, i) => (
          <p key={phase} className="text-right text-[0.6875rem] font-medium text-ink/70">
            {i < gates.length ? `◆ ${gates[i]}` : ""}
          </p>
        ))}
      </div>
      {lanes.map((lane) => (
        <div key={lane.name} className={cn(grid, "rounded-xl border border-rule bg-paper py-2 pr-2")}>
          <p className="flex items-center gap-2 border-r border-rule px-3 text-[0.8125rem] font-semibold text-ink">
            <lane.icon aria-hidden className="h-4 w-4 shrink-0 text-cobalt" />
            {lane.name}
          </p>
          {lane.cells.map((cell) => (
            <p key={cell} className="rounded-lg border border-rule bg-white px-2.5 py-2 text-[0.75rem] leading-snug text-ink">
              {cell}
            </p>
          ))}
        </div>
      ))}
      <div className={cn(grid, "rounded-xl border border-dashed border-violet/40 bg-wash/70 py-2 pr-2")}>
        <p className="flex items-center gap-2 px-3 text-[0.8125rem] font-semibold text-ink">
          <ScrollText aria-hidden className="h-4 w-4 shrink-0 text-violet" />
          Đầu ra
        </p>
        {outputs.map((output) => (
          <p key={output} className="flex items-center gap-1.5 px-1 text-[0.75rem] font-medium text-ink">
            <FileText aria-hidden className="h-3.5 w-3.5 shrink-0 text-violet" />
            {output}
          </p>
        ))}
      </div>
      <p className="pt-1 text-[0.75rem] text-muted">
        Mỗi ◆ là một cổng phê duyệt: dự án chỉ sang giai đoạn sau khi doanh nghiệp đồng ý.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- gallery */

type Blueprint = {
  id: string;
  label: string;
  title: string;
  summary: string;
  useWhen: string[];
  link: { href: string; label: string };
  Drawing: () => ReactNode;
};

const blueprints: Blueprint[] = [
  {
    id: "doanh-nghiep",
    label: "Kiến trúc doanh nghiệp",
    title: "Từ chiến lược đến hạ tầng, trên một bản đồ",
    summary:
      "Sáu tầng kiến trúc nối mục tiêu kinh doanh với quy trình, dữ liệu, ứng dụng và hạ tầng, để mỗi khoản đầu tư công nghệ đều trả lời được: nó phục vụ mục tiêu nào.",
    useWhen: ["Có nhiều hệ thống rời rạc", "Sắp đầu tư công nghệ lớn", "Cần lộ trình chuyển đổi nhiều năm"],
    link: { href: `/dich-vu#${capabilitySlug("Enterprise Architecture")}`, label: "Dịch vụ Enterprise Architecture" },
    Drawing: EnterpriseDrawing,
  },
  {
    id: "he-thong",
    label: "Kiến trúc hệ thống",
    title: "Các hệ thống nói chuyện với nhau thế nào",
    summary:
      "Từ kênh khách hàng đi qua lớp truy cập, dịch vụ nghiệp vụ, tích hợp, dữ liệu đến hạ tầng. Bảo mật và vận hành được thiết kế xuyên suốt, không gắn thêm ở cuối.",
    useWhen: ["Kết nối CRM, ERP và các kênh bán", "Thay thế hệ thống cũ", "Đánh giá đề xuất kỹ thuật của nhà cung cấp"],
    link: { href: `/dich-vu#${capabilitySlug("ERP & Enterprise Systems")}`, label: "Dịch vụ ERP & Enterprise Systems" },
    Drawing: SystemDrawing,
  },
  {
    id: "san-pham",
    label: "Kiến trúc sản phẩm",
    title: "Một sản phẩm số gồm những khối nào",
    summary:
      "Tách phần người dùng nhìn thấy, các mô-đun nghiệp vụ và dịch vụ dùng chung, để đội phát triển làm song song và sản phẩm mở rộng được mà không phải viết lại.",
    useWhen: ["Xây app, website bán hàng hoặc cổng khách hàng", "Lên phạm vi cho phiên bản đầu tiên", "Chọn mua sẵn hay tự xây"],
    link: { href: `/dich-vu#${capabilitySlug("Omnichannel & Customer Experience")}`, label: "Dịch vụ Omnichannel & CX" },
    Drawing: ProductDrawing,
  },
  {
    id: "du-lieu",
    label: "Kiến trúc dữ liệu",
    title: "Dữ liệu đi từ nguồn đến quyết định",
    summary:
      "Dữ liệu được thu thập từ các hệ thống, làm sạch qua từng vùng lưu trữ, thống nhất định nghĩa chỉ số, rồi mới phục vụ báo cáo, phân tích và AI.",
    useWhen: ["Mỗi phòng ban một con số", "Báo cáo phải làm tay bằng Excel", "Chuẩn bị dữ liệu cho AI"],
    link: { href: "/giai-phap", label: "Giải pháp Data & BI" },
    Drawing: DataDrawing,
  },
  {
    id: "ai",
    label: "Kiến trúc AI",
    title: "AI làm việc trong doanh nghiệp, có kiểm soát",
    summary:
      "Yêu cầu được điều phối tới đúng agent. Agent dùng công cụ và tri thức nội bộ để làm việc. Con người duyệt các bước quan trọng, mọi thao tác đều được ghi lại và đo lường.",
    useWhen: ["Tìm use case AI đáng đầu tư", "Xây trợ lý tri thức nội bộ", "Đặt quy tắc dùng AI an toàn"],
    link: { href: `/dich-vu#${capabilitySlug("AI & Intelligent Enterprise")}`, label: "Dịch vụ AI & Intelligent Enterprise" },
    Drawing: AiDrawing,
  },
  {
    id: "quan-ly-du-an",
    label: "Quy trình quản lý dự án",
    title: "Ai làm gì, ở giai đoạn nào",
    summary:
      "Năm giai đoạn với cổng phê duyệt ở giữa. Vai trò của doanh nghiệp, PMO và nhà cung cấp được tách rõ, kèm đầu ra cụ thể cho từng giai đoạn.",
    useWhen: ["Dự án hay trễ hạn, vượt ngân sách", "Làm việc với nhiều nhà cung cấp", "Thiết lập PMO lần đầu"],
    link: { href: `/dich-vu#${capabilitySlug("PMO & Project Excellence")}`, label: "Dịch vụ PMO & Project Excellence" },
    Drawing: PmoDrawing,
  },
];

export function ArchitectureBlueprints({ tone = "wash" }: { tone?: "paper" | "wash" }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const blueprint = blueprints[active];
  const { Drawing } = blueprint;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + blueprints.length) % blueprints.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section
      id="ban-ve-kien-truc"
      layout="stack"
      tone={tone}
      title={
        <>
          Bản vẽ kiến trúc, <span className="text-gradient-brand">trước khi viết dòng code đầu tiên.</span>
        </>
      }
      description="Sáu mô hình tham chiếu LITADA dùng để cùng doanh nghiệp nhìn rõ bài toán. Mỗi dự án sẽ có bản vẽ riêng theo thực tế của doanh nghiệp."
    >
      <div role="tablist" aria-label="Chọn bản vẽ" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {blueprints.map((b, i) => (
          <button
            key={b.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${b.id}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              i === active
                ? "border-transparent bg-ink text-white"
                : "border-rule bg-white text-ink hover:border-cobalt/40 hover:text-cobalt",
            )}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${blueprint.id}`}
        className="mt-6 overflow-hidden rounded-3xl border border-rule bg-white shadow-xl shadow-cobalt/5"
      >
        <div className="grid gap-6 border-b border-rule p-6 sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink sm:text-2xl">{blueprint.title}</h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{blueprint.summary}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Phù hợp khi doanh nghiệp</p>
            <ul className="mt-2 space-y-1.5 text-[0.9375rem] text-muted">
              {blueprint.useWhen.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href={blueprint.link.href} className="mt-4 inline-block text-sm font-semibold text-cobalt hover:underline">
              {blueprint.link.label}
            </Link>
          </div>
        </div>

        <div className="relative bg-grid">
          <div className="overflow-x-auto">
            <figure className="min-w-[52rem] p-4 sm:p-6">
              <Drawing key={blueprint.id} />
              <figcaption className="mt-4 text-[0.75rem] text-muted">
                Mô hình tham chiếu do LITADA biên soạn để minh họa cách tiếp cận, không phải sơ đồ của một khách hàng cụ thể.
              </figcaption>
            </figure>
          </div>
          <p className="border-t border-rule px-4 py-2 text-[0.75rem] text-muted sm:hidden">Vuốt ngang để xem toàn bộ bản vẽ.</p>
        </div>
      </div>
    </Section>
  );
}
