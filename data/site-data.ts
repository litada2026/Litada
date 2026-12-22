import {
  ClipboardCheck,
  Gauge,
  PencilRuler,
  Rocket,
  Search,
  Users,
} from "lucide-react";

export type NavLink = { label: string; href: string };

/** Main pages shown as tabs in the header. Contact is the header's button. */
export const navLinks: NavLink[] = [
  { label: "Dịch vụ", href: "/dich-vu" },
  { label: "Giải pháp", href: "/giai-phap" },
  { label: "Academy", href: "/academy" },
  { label: "Về LITADA", href: "/ve-litada" },
];

export const contactLink: NavLink = { label: "Liên hệ", href: "/lien-he" };

/** URL-safe anchor for a service, e.g. "PMO & Project Excellence" → "pmo-project-excellence". */
export const capabilitySlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Service tags that scroll under the hero. */
export const heroTags = [
  "Digital Transformation",
  "Enterprise Architecture",
  "PMO & Project Excellence",
  "AI for Business",
  "Omnichannel & CX",
  "Corporate Training",
];

/** The three words of the hero headline, each with its Vietnamese gloss. */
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
  /** English service name; also the anchor id on /dich-vu (see capabilitySlug). */
  title: string;
  /** Vietnamese name shown first to visitors. */
  vi: string;
  description: string;
  bullets: string[];
  /** Which architecture layers this service works on. */
  layers: LayerId[];
};

export const capabilities: Capability[] = [
  {
    title: "Transformation Consulting",
    vi: "Chiến lược chuyển đổi số",
    layers: ["business", "process"],
    description:
      "Xác định nên đầu tư công nghệ vào đâu trước, theo thứ tự nào, để ra kết quả kinh doanh.",
    bullets: [
      "Đánh giá mức độ trưởng thành số",
      "Chiến lược công nghệ và lộ trình chuyển đổi",
      "Cố vấn công nghệ cho ban lãnh đạo",
      "Thiết kế mô hình vận hành",
    ],
  },
  {
    title: "Enterprise Architecture",
    vi: "Kiến trúc doanh nghiệp",
    layers: ["business", "process", "data", "application", "integration", "technology"],
    description:
      "Vẽ bản đồ kinh doanh, quy trình, dữ liệu, ứng dụng và hạ tầng để hệ thống không còn chắp vá.",
    bullets: [
      "Bản đồ kiến trúc tổng thể",
      "Kiến trúc giải pháp và tích hợp",
      "Bức tranh API và nền tảng",
      "Tư vấn chọn công nghệ",
    ],
  },
  {
    title: "PMO & Project Excellence",
    vi: "Quản lý dự án & PMO",
    layers: ["business", "process"],
    description:
      "Giúp dự án minh bạch tiến độ, ra quyết định nhanh và kiểm soát được nhà cung cấp.",
    bullets: [
      "Thiết lập PMO hoặc thuê PMO theo tháng",
      "Kiểm tra sức khỏe và cứu dự án đang trễ",
      "Quản lý chương trình và nhà cung cấp",
      "KPI, rủi ro và báo cáo cho lãnh đạo",
    ],
  },
  {
    title: "AI & Intelligent Enterprise",
    vi: "Ứng dụng AI trong doanh nghiệp",
    layers: ["business", "data", "application"],
    description:
      "Tìm đúng việc nên dùng AI, triển khai có kiểm soát và đo được hiệu quả.",
    bullets: [
      "Đánh giá mức sẵn sàng cho AI",
      "Buổi làm việc tìm ứng dụng AI phù hợp",
      "Lộ trình AI cho doanh nghiệp",
      "Tư vấn trợ lý AI và AI tra cứu tài liệu",
    ],
  },
  {
    title: "Omnichannel & Customer Experience",
    vi: "Bán hàng đa kênh & trải nghiệm khách hàng",
    layers: ["business", "process", "data", "application", "integration"],
    description:
      "Kết nối CRM, tổng đài, web, app và chương trình khách hàng thân thiết thành một trải nghiệm liền mạch.",
    bullets: [
      "Bản đồ hành trình khách hàng",
      "Kiến trúc CRM và bán hàng đa kênh",
      "Chọn nhà cung cấp phù hợp",
      "Giám sát triển khai",
    ],
  },
  {
    title: "ERP & Enterprise Systems",
    vi: "Triển khai ERP & hệ thống quản trị",
    layers: ["process", "data", "application", "integration"],
    description:
      "Đứng về phía doanh nghiệp để làm rõ nhu cầu, chọn đúng ERP và giám sát triển khai.",
    bullets: [
      "Rà soát quy trình trước khi mua ERP",
      "Hồ sơ mời thầu và đánh giá nhà cung cấp",
      "PMO cho dự án triển khai",
      "Kiểm thử, nghiệm thu và sẵn sàng vận hành",
    ],
  },
];

/** Vietnamese name of a service, looked up by its English title. */
export const serviceViName = (title: string) =>
  capabilities.find((cap) => cap.title === title)?.vi ?? title;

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
    description: "Cho doanh nghiệp có nhiều dự án nhưng thiếu cơ chế quản lý và báo cáo thống nhất.",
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
    deliverables: ["buổi cố vấn hằng tháng", "rà soát nhà cung cấp và giải pháp"],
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
  { title: "Đánh giá", desc: "Hiểu đúng hiện trạng", icon: Search },
  { title: "Thiết kế kiến trúc", desc: "Thiết kế đúng cấu trúc", icon: PencilRuler },
  { title: "Lựa chọn", desc: "Chọn đúng giải pháp", icon: ClipboardCheck },
  { title: "Triển khai", desc: "Triển khai có kiểm soát", icon: Rocket },
  { title: "Vận hành", desc: "Đo lường và tối ưu", icon: Gauge },
  { title: "Chuyển giao", desc: "Đào tạo và bàn giao năng lực", icon: Users },
];

export const contact = {
  email: "it@litada.com",
  website: "litada.com",
  websiteUrl: "https://litada.com",
  location: "TP. Hồ Chí Minh, Việt Nam",
  /**
   * Fill these in to show the call and Zalo buttons across the site.
   * phone: as dialled, e.g. "0901234567". zalo: the number or OA id after zalo.me/.
   * Left empty on purpose: never put a made-up number here.
   */
  phone: "",
  zalo: "",
};

/** First conversation with a prospect. Set free to true only once the company decides to offer it. */
export const firstMeeting = {
  minutes: "30–45 phút",
  free: false,
  online: true,
};

export const contactSteps = [
  {
    title: "Bạn gửi bài toán",
    desc: "Vài dòng mô tả vấn đề doanh nghiệp đang vướng là đủ, không cần chuẩn bị tài liệu.",
  },
  {
    title: "Buổi trao đổi đầu tiên",
    desc: `Khoảng ${firstMeeting.minutes}${firstMeeting.online ? ", trực tuyến hoặc tại văn phòng" : ""}${firstMeeting.free ? ", miễn phí" : ""}. LITADA hỏi về bối cảnh, mục tiêu và các ràng buộc.`,
  },
  {
    title: "Nhận đề xuất bằng văn bản",
    desc: "Cách tiếp cận, phạm vi, thời gian và chi phí cụ thể. Doanh nghiệp quyết định có đi tiếp hay không.",
  },
];

/** Problems as customers describe them, each leading to the service that addresses it. */
export const customerProblems = [
  {
    problem: "Mỗi phòng ban một con số",
    symptom: "Báo cáo phải gom tay từ nhiều file Excel, họp nửa buổi chỉ để thống nhất số liệu.",
    service: "Enterprise Architecture",
    href: "/giai-phap",
    linkLabel: "Giải pháp dữ liệu & báo cáo",
  },
  {
    problem: "Phần mềm nhiều mà không nói chuyện với nhau",
    symptom: "Một dữ liệu nhập ở ba nơi, CRM một kiểu, kế toán một kiểu, kho một kiểu.",
    service: "Enterprise Architecture",
  },
  {
    problem: "Dự án công nghệ cứ trễ hạn, đội chi phí",
    symptom: "Nhà cung cấp báo đúng tiến độ, nhưng ngày vận hành cứ lùi và không ai nói rõ vì sao.",
    service: "PMO & Project Excellence",
  },
  {
    problem: "Muốn dùng AI nhưng không biết bắt đầu từ đâu",
    symptom: "Nhân viên tự dùng các công cụ AI mỗi người một kiểu, công ty chưa có định hướng hay quy tắc chung.",
    service: "AI & Intelligent Enterprise",
  },
  {
    problem: "Sắp mua ERP nhưng sợ chọn sai",
    symptom: "Báo giá chênh nhau nhiều lần, bản demo nào cũng đẹp, khó so sánh cho công bằng.",
    service: "ERP & Enterprise Systems",
  },
  {
    problem: "Khách hàng đến từ nhiều kênh, chăm sóc rời rạc",
    symptom: "Website, Zalo, cửa hàng, tổng đài mỗi nơi giữ một danh sách khách hàng riêng.",
    service: "Omnichannel & Customer Experience",
  },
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
    a: "LITADA tư vấn, thiết kế kiến trúc và quản trị triển khai. Nền tảng công nghệ do đối tác cung cấp. Khi đánh giá và chọn nhà cung cấp, LITADA đứng về phía doanh nghiệp.",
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

/* ------------------------------------------------------------------------ */
/* Detail content for the inner pages                                        */
/* ------------------------------------------------------------------------ */

export type ServiceDetail = {
  /** Must match a capability title. */
  title: string;
  signs: string[];
  activities: string[];
  outputs: string[];
};

/** /dich-vu: when a business needs each service, what LITADA does and what it hands over. */
export const serviceDetails: ServiceDetail[] = [
  {
    title: "Transformation Consulting",
    signs: [
      "Đã đầu tư nhiều hệ thống nhưng chưa thấy hiệu quả kinh doanh rõ ràng.",
      "Ban lãnh đạo chưa thống nhất nên ưu tiên chuyển đổi ở đâu trước.",
      "Mỗi phòng ban tự chọn công cụ, dữ liệu và quy trình rời rạc.",
    ],
    activities: [
      "Phỏng vấn lãnh đạo và các bộ phận để đánh giá mức độ trưởng thành số.",
      "Xác định điểm nghẽn và cơ hội theo giá trị kinh doanh.",
      "Thiết kế mô hình vận hành và vai trò của bộ phận công nghệ.",
      "Xây dựng roadmap theo giai đoạn, mỗi giai đoạn có chỉ số đo.",
    ],
    outputs: [
      "Báo cáo đánh giá hiện trạng",
      "Danh mục sáng kiến ưu tiên",
      "Roadmap chuyển đổi theo giai đoạn",
      "Mô hình vận hành mục tiêu",
    ],
  },
  {
    title: "Enterprise Architecture",
    signs: [
      "Hệ thống chồng chéo, cùng một dữ liệu phải nhập ở nhiều nơi.",
      "Mỗi lần thêm hệ thống mới lại phát sinh bài toán tích hợp.",
      "Thiếu bức tranh tổng thể để ra quyết định đầu tư công nghệ.",
    ],
    activities: [
      "Lập bản đồ hiện trạng trên sáu tầng: kinh doanh, quy trình, dữ liệu, ứng dụng, tích hợp, hạ tầng.",
      "Thiết kế kiến trúc mục tiêu và bộ nguyên tắc kiến trúc.",
      "Xác định chiến lược tích hợp và nền tảng API.",
      "Đánh giá và đề xuất lựa chọn công nghệ.",
    ],
    outputs: [
      "Enterprise Architecture blueprint",
      "Kiến trúc mục tiêu và lộ trình chuyển tiếp",
      "Bản đồ ứng dụng và tích hợp",
      "Bộ nguyên tắc kiến trúc",
    ],
  },
  {
    title: "PMO & Project Excellence",
    signs: [
      "Nhiều dự án chạy song song, ban điều hành thiếu bức tranh chung.",
      "Dự án trễ tiến độ, vượt ngân sách mà không rõ nguyên nhân.",
      "Khó kiểm soát cam kết và chất lượng bàn giao của nhà cung cấp.",
    ],
    activities: [
      "Thiết lập mô hình PMO phù hợp với quy mô doanh nghiệp.",
      "Chuẩn hóa quy trình, template và nhịp báo cáo.",
      "Health check và lập kế hoạch cứu các dự án đang gặp vấn đề.",
      "Quản lý nhà cung cấp và rủi ro theo KPI đã thống nhất.",
    ],
    outputs: [
      "Mô hình vận hành PMO",
      "Bộ quy trình và template",
      "Dashboard KPI và rủi ro",
      "Báo cáo định kỳ cho ban điều hành",
    ],
  },
  {
    title: "AI & Intelligent Enterprise",
    signs: [
      "Muốn ứng dụng AI nhưng chưa biết bắt đầu từ use case nào.",
      "Đã thử công cụ AI ở vài bộ phận nhưng khó nhân rộng.",
      "Lo ngại về dữ liệu, bảo mật và trách nhiệm khi dùng AI.",
    ],
    activities: [
      "Đánh giá mức độ sẵn sàng về dữ liệu, con người và quy trình.",
      "Tổ chức workshop khám phá use case, chấm điểm theo giá trị và độ khả thi.",
      "Thiết kế roadmap và nguyên tắc quản trị AI.",
      "Tư vấn kiến trúc cho AI agent và knowledge AI.",
    ],
    outputs: [
      "Báo cáo AI readiness",
      "Danh mục use case ưu tiên",
      "Enterprise AI roadmap",
      "Khung quản trị AI",
    ],
  },
  {
    title: "Omnichannel & Customer Experience",
    signs: [
      "Khách hàng phải lặp lại thông tin mỗi khi chuyển kênh.",
      "Dữ liệu khách hàng nằm rải rác ở CRM, tổng đài, web và app.",
      "Chương trình loyalty chưa gắn với dữ liệu hành vi.",
    ],
    activities: [
      "Vẽ hành trình khách hàng hiện tại và hành trình mục tiêu.",
      "Thiết kế kiến trúc CRM, Contact Center và dữ liệu khách hàng.",
      "Hỗ trợ chọn nhà cung cấp dựa trên yêu cầu đã làm rõ.",
      "Quản trị triển khai cùng đối tác công nghệ.",
    ],
    outputs: [
      "Bản đồ hành trình khách hàng",
      "CX blueprint và kiến trúc mục tiêu",
      "Bộ tiêu chí chọn nhà cung cấp",
      "Kế hoạch triển khai theo giai đoạn",
    ],
  },
  {
    title: "ERP & Enterprise Systems",
    signs: [
      "Chuẩn bị triển khai ERP nhưng yêu cầu chưa rõ ràng.",
      "Khó so sánh đề xuất giữa các nhà cung cấp.",
      "Dự án ERP đang chạy nhưng rủi ro go-live cao.",
    ],
    activities: [
      "Khảo sát và lập bản đồ quy trình hiện tại.",
      "Viết yêu cầu và hồ sơ RFP.",
      "Đánh giá nhà cung cấp bằng demo theo kịch bản và tiêu chí có trọng số.",
      "Vận hành PMO triển khai, điều phối UAT và chuẩn bị go-live.",
    ],
    outputs: [
      "Bản đồ quy trình",
      "Hồ sơ RFP",
      "Báo cáo đánh giá nhà cung cấp",
      "Checklist UAT và go-live readiness",
    ],
  },
];

/** /dich-vu: the ways a business can engage LITADA. */
export const engagementModels = [
  {
    title: "Sprint ngắn",
    desc: "Phạm vi và thời gian cố định. Phù hợp khi cần đánh giá nhanh hoặc cần cơ sở để ra một quyết định.",
  },
  {
    title: "Dự án tư vấn",
    desc: "Theo phạm vi thống nhất, có mốc bàn giao và tiêu chí nghiệm thu rõ ràng cho từng giai đoạn.",
  },
  {
    title: "Cố vấn định kỳ",
    desc: "Theo tháng, cho doanh nghiệp cần một cố vấn công nghệ đi cùng ban lãnh đạo mà chưa cần CIO toàn thời gian.",
  },
  {
    title: "Quản trị triển khai",
    desc: "LITADA làm PMO hoặc đại diện doanh nghiệp làm việc với nhà cung cấp trong suốt quá trình triển khai.",
  },
];

export const serviceFaqs = [
  {
    q: "Nên bắt đầu với dịch vụ nào?",
    a: "Nếu chưa rõ điểm nghẽn nằm ở đâu, hãy bắt đầu với Digital & AI Readiness Sprint. Kết quả đánh giá sẽ cho biết nên đi tiếp vào kiến trúc, PMO, AI hay một hệ thống cụ thể.",
  },
  {
    q: "LITADA có thay thế đội IT nội bộ không?",
    a: "Không. LITADA làm việc cùng đội IT nội bộ, bổ sung năng lực chiến lược, kiến trúc và quản trị dự án, rồi chuyển giao để đội ngũ tự vận hành.",
  },
  {
    q: "Có thể kết hợp nhiều mảng trong một dự án không?",
    a: "Có. Nhiều bài toán cần cả kiến trúc, PMO và chọn nhà cung cấp. LITADA giữ một đầu mối và một kế hoạch chung cho toàn bộ phạm vi.",
  },
  {
    q: "Thông tin doanh nghiệp có được bảo mật không?",
    a: "Có. Hai bên có thể ký thỏa thuận bảo mật (NDA) trước khi trao đổi chi tiết về hệ thống, dữ liệu và kế hoạch kinh doanh.",
  },
];

export type SolutionDetail = {
  /** Must match a solution pillar title. */
  title: string;
  problems: string[];
  components: string[];
  role: string;
};

/** /giai-phap: the problem each solution group solves, its building blocks and LITADA's part. */
export const solutionDetails: SolutionDetail[] = [
  {
    title: "Omnichannel & CX",
    problems: [
      "Khách hàng liên hệ qua nhiều kênh nhưng không có lịch sử chung.",
      "Nhân viên chăm sóc khách hàng thiếu thông tin khi xử lý yêu cầu.",
    ],
    components: ["CRM", "Contact Center", "Web, app và cổng tự phục vụ", "Loyalty", "Dữ liệu khách hàng hợp nhất"],
    role: "Thiết kế hành trình và kiến trúc, chọn nền tảng, quản trị tích hợp giữa các kênh.",
  },
  {
    title: "Data & BI",
    problems: [
      "Báo cáo làm thủ công, số liệu giữa các phòng ban không khớp nhau.",
      "Lãnh đạo phải chờ lâu mới có số liệu để ra quyết định.",
    ],
    components: ["Nền tảng dữ liệu", "Đồng bộ và làm sạch dữ liệu", "Dashboard và bộ KPI", "Quản trị dữ liệu"],
    role: "Xác định KPI cần đo, thiết kế kiến trúc dữ liệu và đặt quy tắc quản trị chất lượng dữ liệu.",
  },
  {
    title: "AI Solutions",
    problems: [
      "Nhân viên mất nhiều thời gian tìm tài liệu và trả lời câu hỏi lặp lại.",
      "Các bước thủ công lặp đi lặp lại trong quy trình tốn nhân lực.",
    ],
    components: ["AI agent cho nghiệp vụ", "Knowledge AI trên tài liệu nội bộ", "Tự động hóa quy trình", "Đánh giá và giám sát AI"],
    role: "Chọn use case có giá trị, thiết kế quản trị AI và đo hiệu quả sau khi đưa vào vận hành.",
  },
];

/** /giai-phap: who leads each phase of a solution project. */
export const responsibilityRoles = ["Doanh nghiệp", "LITADA", "Đối tác công nghệ"] as const;

export const responsibilities: { phase: string; roles: [string, string, string] }[] = [
  { phase: "Xác định mục tiêu và yêu cầu", roles: ["Phê duyệt", "Chủ trì", "Không tham gia"] },
  { phase: "Thiết kế kiến trúc", roles: ["Phê duyệt", "Chủ trì", "Góp ý"] },
  { phase: "Lựa chọn nền tảng", roles: ["Quyết định", "Chủ trì đánh giá", "Đề xuất giải pháp"] },
  { phase: "Cấu hình và phát triển", roles: ["Tham gia", "Giám sát", "Chủ trì"] },
  { phase: "Kiểm thử nghiệm thu (UAT)", roles: ["Chủ trì", "Điều phối", "Hỗ trợ"] },
  { phase: "Vận hành và tối ưu", roles: ["Chủ trì", "Đo lường, cố vấn", "Hỗ trợ kỹ thuật"] },
];

/** /giai-phap: how LITADA runs a vendor selection on the client's side. */
export const vendorSelectionSteps = [
  { title: "Làm rõ yêu cầu", desc: "Yêu cầu nghiệp vụ và kỹ thuật được viết thành tài liệu trước khi gặp nhà cung cấp." },
  { title: "Lập danh sách", desc: "Từ danh sách dài rút xuống danh sách ngắn theo quy mô, ngành và yêu cầu." },
  { title: "Hồ sơ RFP", desc: "Mọi nhà cung cấp nhận cùng một bộ yêu cầu và câu hỏi để so sánh công bằng." },
  { title: "Demo theo kịch bản", desc: "Nhà cung cấp trình diễn trên tình huống của chính doanh nghiệp, không dùng demo mẫu." },
  { title: "Chấm điểm có trọng số", desc: "So sánh chức năng, chi phí sở hữu, năng lực triển khai và rủi ro." },
  { title: "Đàm phán hợp đồng", desc: "Làm rõ phạm vi, mốc nghiệm thu và cam kết dịch vụ trước khi ký." },
];

export type ProgramDetail = {
  /** Must match an academy program title. */
  title: string;
  /** Lowercase phrase, read after "Dành cho". */
  learners: string;
  modules: string[];
  outcome: string;
};

/** /academy: who each program is for, what it covers and what learners take away. */
export const programDetails: ProgramDetail[] = [
  {
    title: "AI for Executives & Managers",
    learners: "ban lãnh đạo và quản lý cấp trung",
    modules: [
      "AI tạo sinh và những gì doanh nghiệp làm được ngay hôm nay",
      "Nhận diện use case trong từng phòng ban",
      "Dữ liệu, rủi ro và quản trị AI",
      "Lập roadmap ứng dụng AI",
    ],
    outcome: "Mỗi nhóm mang về danh sách use case ưu tiên và một roadmap sơ bộ cho doanh nghiệp.",
  },
  {
    title: "PMO & Project Excellence",
    learners: "quản lý dự án, thành viên PMO và trưởng bộ phận",
    modules: [
      "Mô hình PMO và vai trò trong tổ chức",
      "Governance và phân quyền ra quyết định",
      "Quản trị rủi ro và nhà cung cấp",
      "KPI và báo cáo danh mục dự án",
    ],
    outcome: "Bộ template và dashboard áp dụng được ngay cho các dự án đang chạy.",
  },
  {
    title: "SME Digital Bootcamp",
    learners: "chủ doanh nghiệp và đội quản lý SME",
    modules: [
      "Chiến lược số cho doanh nghiệp nhỏ",
      "Chuẩn hóa quy trình cốt lõi",
      "CRM và quản lý khách hàng",
      "AI cho công việc hằng ngày",
      "KPI và dashboard",
    ],
    outcome: "Kế hoạch chuyển đổi số ngắn hạn cho chính doanh nghiệp của học viên.",
  },
  {
    title: "AI & Digital Career Readiness",
    learners: "sinh viên năm cuối và giảng viên",
    modules: [
      "Chuyển đổi số trong doanh nghiệp thực tế",
      "Công cụ AI cho công việc",
      "Kỹ năng làm dự án và trình bày",
      "Lộ trình nghề nghiệp trong lĩnh vực số",
    ],
    outcome: "Một dự án thực hành dựa trên case doanh nghiệp, trình bày trước hội đồng đánh giá.",
  },
];

/** /academy: the ways a program can be run. */
export const courseFormats = [
  {
    title: "In-house cho doanh nghiệp",
    desc: "Nội dung và case được điều chỉnh theo ngành, quy trình và mục tiêu của chính doanh nghiệp.",
  },
  {
    title: "Lớp chung cho SME",
    desc: "Học viên đến từ nhiều doanh nghiệp, học từ bài toán của nhau và mở rộng mạng lưới.",
  },
  {
    title: "Hợp tác cùng trường",
    desc: "Đồng thiết kế học phần, workshop hoặc dự án thực tế cùng khoa và giảng viên.",
  },
];

export const academyFaqs = [
  {
    q: "Có thể thiết kế khóa riêng cho doanh nghiệp không?",
    a: "Có. Khóa in-house được điều chỉnh nội dung, case và bài tập theo ngành, quy trình và mục tiêu của doanh nghiệp.",
  },
  {
    q: "Học trực tiếp hay trực tuyến?",
    a: "Cả hai đều được. Workshop và buổi trình bày dự án hiệu quả nhất khi học trực tiếp; phần kiến thức nền có thể học trực tuyến.",
  },
  {
    q: "Học viên có cần nền tảng kỹ thuật không?",
    a: "Không. Các khóa cho lãnh đạo và SME tập trung vào quyết định và ứng dụng, không yêu cầu biết lập trình.",
  },
];

/** /ve-litada: what happens in each of the six steps and what it produces. */
export const workStepDetails = [
  {
    title: "Đánh giá",
    detail: "Phỏng vấn lãnh đạo và các bộ phận, rà soát quy trình, hệ thống và dữ liệu hiện có.",
    output: "Báo cáo hiện trạng và các điểm nghẽn",
  },
  {
    title: "Thiết kế kiến trúc",
    detail: "Xác định trạng thái mục tiêu trên sáu tầng kiến trúc và lộ trình đi từ hiện tại đến đó.",
    output: "Kiến trúc mục tiêu và roadmap",
  },
  {
    title: "Lựa chọn",
    detail: "Làm rõ yêu cầu, tổ chức RFP và demo theo kịch bản, chấm điểm nhà cung cấp có trọng số.",
    output: "Báo cáo đánh giá và đề xuất nhà cung cấp",
  },
  {
    title: "Triển khai",
    detail: "Vận hành PMO, theo dõi tiến độ, rủi ro và chất lượng bàn giao của đối tác.",
    output: "Báo cáo tiến độ và các quyết định kịp thời",
  },
  {
    title: "Vận hành",
    detail: "Đo các chỉ số đã thống nhất, điều chỉnh quy trình và cấu hình sau go-live.",
    output: "Dashboard KPI và kế hoạch tối ưu",
  },
  {
    title: "Chuyển giao",
    detail: "Đào tạo đội ngũ, bàn giao tài liệu và quy trình để doanh nghiệp tự vận hành.",
    output: "Tài liệu, quy trình và đội ngũ sẵn sàng",
  },
];

/** /ve-litada: the principles behind how LITADA works. */
export const principles = [
  {
    title: "Đứng về phía doanh nghiệp",
    desc: "Khi đánh giá và chọn giải pháp, LITADA đại diện cho lợi ích của doanh nghiệp, không phải của nhà cung cấp.",
  },
  {
    title: "Bài toán trước, công nghệ sau",
    desc: "Mỗi đề xuất bắt đầu từ mục tiêu kinh doanh. Công nghệ chỉ được chọn khi đã rõ nó giải quyết vấn đề gì.",
  },
  {
    title: "Kiến trúc là nền móng",
    desc: "Nhìn doanh nghiệp qua sáu tầng kiến trúc giúp tránh giải pháp chắp vá và hệ thống chồng chéo.",
  },
  {
    title: "Đo bằng kết quả",
    desc: "Mỗi sáng kiến có chỉ số đo ngay từ đầu, để ban lãnh đạo biết khoản đầu tư mang lại gì.",
  },
  {
    title: "Chuyển giao năng lực",
    desc: "Đội ngũ của doanh nghiệp được đào tạo để tự vận hành sau khi dự án kết thúc.",
  },
];

/** /lien-he: what helps LITADA prepare for the first conversation. */
export const contactPrep = [
  { title: "Mục tiêu", desc: "Doanh nghiệp muốn đạt được điều gì trong 6 đến 12 tháng tới." },
  { title: "Vấn đề", desc: "Điều gì đang vướng, và nó ảnh hưởng đến bộ phận hay khách hàng nào." },
  { title: "Hệ thống hiện có", desc: "Các phần mềm, công cụ và nguồn dữ liệu đang dùng." },
  { title: "Thời gian và ngân sách", desc: "Mốc thời gian mong muốn và khoảng ngân sách dự kiến, nếu đã có." },
  { title: "Người ra quyết định", desc: "Ai sẽ tham gia và ai phê duyệt các bước tiếp theo." },
];
