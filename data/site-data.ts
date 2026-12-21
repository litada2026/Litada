export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Dịch vụ", href: "#services" },
  { label: "Gói dịch vụ", href: "#packages" },
  { label: "Giải pháp", href: "#solutions" },
  { label: "Academy", href: "#academy" },
  { label: "Cách làm việc", href: "#process" },
];

/** The three layers of the hero headline, each with its Vietnamese gloss. */
export const heroLayers = [
  { title: "Strategy", desc: "Chọn đúng bài toán" },
  { title: "Architecture", desc: "Thiết kế đúng cấu trúc" },
  { title: "Execution", desc: "Đưa vào thực tế" },
];

/** The six layers of an enterprise architecture, top (business) to bottom (technology). */
export const architectureLayers = [
  { id: "business", name: "Business", gloss: "Kinh doanh" },
  { id: "process", name: "Process", gloss: "Quy trình" },
  { id: "data", name: "Data", gloss: "Dữ liệu" },
  { id: "application", name: "Application", gloss: "Ứng dụng" },
  { id: "integration", name: "Integration", gloss: "Tích hợp" },
  { id: "technology", name: "Technology", gloss: "Hạ tầng" },
] as const;

export type LayerId = (typeof architectureLayers)[number]["id"];

export type Capability = {
  title: string;
  description: string;
  bullets: string[];
  /** Which architecture layers this service works on. */
  layers: LayerId[];
};

export const capabilities: Capability[] = [
  {
    title: "Transformation Consulting",
    layers: ["business", "process"],
    description:
      "Chiến lược chuyển đổi số, mô hình vận hành và roadmap ưu tiên theo giá trị kinh doanh.",
    bullets: [
      "Digital maturity assessment",
      "IT strategy & transformation roadmap",
      "CIO / executive advisory",
      "Operating model design",
    ],
  },
  {
    title: "Enterprise Architecture",
    layers: ["business", "process", "data", "application", "integration", "technology"],
    description:
      "Kiến trúc hóa từ Business, Process, Data, Application, Integration đến Technology.",
    bullets: [
      "Enterprise Architecture blueprint",
      "Solution & integration architecture",
      "API / platform landscape",
      "Technology selection",
    ],
  },
  {
    title: "PMO & Project Excellence",
    layers: ["business", "process"],
    description:
      "Thiết lập governance để dự án minh bạch, ra quyết định nhanh và kiểm soát được vendor.",
    bullets: [
      "PMO setup / PMO as a Service",
      "Project health check & rescue",
      "Program / vendor management",
      "KPI, risk & executive reporting",
    ],
  },
  {
    title: "AI & Intelligent Enterprise",
    layers: ["business", "data", "application"],
    description:
      "Đưa AI vào doanh nghiệp có chiến lược, có use case, có governance và đo được hiệu quả.",
    bullets: [
      "AI readiness assessment",
      "Use-case discovery workshop",
      "Enterprise AI roadmap",
      "AI agent / knowledge AI advisory",
    ],
  },
  {
    title: "Omnichannel & Customer Experience",
    layers: ["business", "process", "data", "application", "integration"],
    description:
      "Thiết kế trải nghiệm xuyên suốt giữa CRM, Contact Center, web/app, loyalty, data và AI.",
    bullets: [
      "Customer journey & CX blueprint",
      "CRM / omnichannel architecture",
      "Vendor selection",
      "Implementation governance",
    ],
  },
  {
    title: "ERP & Enterprise Systems",
    layers: ["process", "data", "application", "integration"],
    description:
      "Đứng về phía khách hàng để làm rõ nhu cầu, chọn giải pháp và quản trị triển khai ERP.",
    bullets: [
      "ERP readiness & process mapping",
      "RFP / vendor evaluation",
      "Implementation PMO",
      "UAT & go-live readiness",
    ],
  },
];

export type Package = {
  duration: string;
  title: string;
  description: string;
  deliverables: string[];
};

export const packages: Package[] = [
  {
    duration: "2–4 tuần",
    title: "Digital & AI Readiness Sprint",
    description: "Cho doanh nghiệp chưa biết bắt đầu chuyển đổi từ đâu.",
    deliverables: [
      "đánh giá hiện trạng",
      "các điểm nghẽn lớn nhất",
      "use case AI ưu tiên",
      "roadmap chuyển đổi",
    ],
  },
  {
    duration: "8–12 tuần",
    title: "PMO Setup Sprint",
    description: "Cho doanh nghiệp có nhiều dự án nhưng thiếu governance và báo cáo thống nhất.",
    deliverables: [
      "mô hình vận hành PMO",
      "bộ quy trình và template",
      "dashboard KPI và rủi ro",
      "nhịp báo cáo cho ban điều hành",
    ],
  },
  {
    duration: "Theo phạm vi",
    title: "OmniX Blueprint",
    description: "Cho doanh nghiệp muốn hợp nhất hành trình khách hàng và hệ sinh thái kênh.",
    deliverables: ["bản đồ hành trình khách hàng", "kiến trúc mục tiêu"],
  },
  {
    duration: "Theo tháng",
    title: "Executive Technology Advisory",
    description: "Cố vấn công nghệ định kỳ cho doanh nghiệp chưa cần CIO toàn thời gian.",
    deliverables: ["buổi cố vấn hằng tháng", "rà soát vendor và giải pháp"],
  },
];

export const solutionPillars = [
  {
    title: "Omnichannel & CX",
    desc: "CRM, Contact Center, web/app và loyalty trên một hành trình khách hàng thống nhất.",
  },
  {
    title: "Data & BI",
    desc: "Nền tảng dữ liệu, dashboard và KPI giúp ra quyết định nhanh và chính xác.",
  },
  {
    title: "AI Solutions",
    desc: "AI agent, knowledge AI và tự động hóa gắn với use case đo được hiệu quả.",
  },
];

export const academyPrograms = [
  {
    audience: "Doanh nghiệp",
    title: "AI for Executives & Managers",
    description: "Từ nhận thức đến use case và roadmap ứng dụng.",
  },
  {
    audience: "Doanh nghiệp",
    title: "PMO & Project Excellence",
    description: "Governance, rủi ro và KPI theo dõi danh mục dự án.",
  },
  {
    audience: "SME",
    title: "SME Digital Bootcamp",
    description: "Đi từ chiến lược, quy trình, AI, CRM đến KPI.",
  },
  {
    audience: "Trường đại học",
    title: "AI & Digital Career Readiness",
    description: "Kỹ năng sẵn sàng đi làm, dự án thực tế và lộ trình nghề nghiệp.",
  },
];

export const audiences = [
  { title: "Doanh nghiệp lớn", desc: "Kiến trúc, AI, PMO, ERP" },
  { title: "SME và doanh nghiệp tăng trưởng", desc: "Chuyển đổi số, AI, cố vấn định kỳ" },
  { title: "Trường đại học", desc: "Academy và chương trình hợp tác ngành" },
  { title: "Đối tác giải pháp", desc: "Omnichannel, ERP, hệ sinh thái giải pháp" },
];

export const workSteps = [
  { title: "Đánh giá", desc: "Hiểu đúng hiện trạng" },
  { title: "Thiết kế kiến trúc", desc: "Thiết kế đúng cấu trúc" },
  { title: "Lựa chọn", desc: "Chọn đúng giải pháp" },
  { title: "Triển khai", desc: "Triển khai có governance" },
  { title: "Vận hành", desc: "Đo lường và tối ưu" },
  { title: "Chuyển giao", desc: "Đào tạo và bàn giao năng lực" },
];

export const contact = {
  email: "it@litada.com",
  website: "litada.com",
  websiteUrl: "https://litada.com",
  location: "TP. Hồ Chí Minh, Việt Nam",
};

export const contactSteps = [
  { title: "Bạn gửi bài toán", desc: "Vài dòng mô tả vấn đề doanh nghiệp đang vướng là đủ để bắt đầu." },
  { title: "Hẹn buổi trao đổi", desc: "LITADA liên hệ lại để hiểu bối cảnh, mục tiêu và các ràng buộc." },
  { title: "Nhận đề xuất", desc: "Cách tiếp cận, phạm vi và mô hình triển khai phù hợp với doanh nghiệp." },
];

export const faqs = [
  {
    q: "Doanh nghiệp nhỏ có phù hợp làm việc với LITADA không?",
    a: "Có. Digital & AI Readiness Sprint (2–4 tuần) dành cho doanh nghiệp chưa biết bắt đầu từ đâu, và Executive Technology Advisory dành cho doanh nghiệp chưa cần CIO toàn thời gian.",
  },
  {
    q: "Chi phí được tính như thế nào?",
    a: "Tùy gói: có gói theo thời lượng cố định, có gói theo phạm vi hoặc theo tháng. Sau buổi trao đổi đầu tiên, LITADA gửi đề xuất phạm vi và chi phí cụ thể.",
  },
  {
    q: "LITADA có bán phần mềm không?",
    a: "LITADA tư vấn, thiết kế kiến trúc và quản trị triển khai. Nền tảng công nghệ do đối tác cung cấp. Khi đánh giá và chọn vendor, LITADA đứng về phía doanh nghiệp.",
  },
  {
    q: "Có thể bắt đầu bằng đào tạo trước không?",
    a: "Được. Các chương trình LITADA Academy có thể tổ chức in-house cho đội ngũ, theo lớp cho SME hoặc hợp tác cùng trường.",
  },
  {
    q: "Dự án cần chuyên môn LITADA chưa có thì sao?",
    a: "LITADA huy động chuyên gia và đối tác trong mạng lưới, nhưng vẫn giữ một đầu mối chịu trách nhiệm và một mô hình quản trị thống nhất.",
  },
];

export const expertNetwork = {
  summary:
    "LITADA làm việc trực tiếp với ban lãnh đạo từ lúc định hình bài toán. Khi dự án cần năng lực chuyên sâu, chúng tôi huy động chuyên gia và đối tác phù hợp, nhưng vẫn giữ một mô hình quản trị và một đầu mối chịu trách nhiệm.",
  domains: [
    "CRM",
    "Omnichannel",
    "ERP",
    "Data & AI",
    "Cloud",
    "Integration",
    "Security",
    "Training",
  ],
};
