/*
 * Rule-based demo assistant: answers from the site's own content, with no API
 * and no server. Questions are matched by keyword after stripping Vietnamese
 * diacritics, so "chi phi" finds "chi phí". Swap `reply` for an API call later
 * without touching the chat UI.
 */

import {
  academyPrograms,
  capabilities,
  capabilitySlug,
  contact,
  contactSteps,
  expertNetwork,
  faqs,
  firstMeeting,
  packages,
  solutionPillars,
  workSteps,
} from "@/data/site-data";

export type ChatLink = { label: string; href: string };

export type BotReply = {
  text: string;
  links?: ChatLink[];
  /** Follow-up questions offered as one-tap chips. */
  suggestions?: string[];
};

type Entry = BotReply & { keywords: string[] };

/** Lowercase, strip diacritics and punctuation, pad with spaces for whole-word matching. */
export function normalize(text: string) {
  const plain = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return ` ${plain} `;
}

export const starterSuggestions = [
  "LITADA tư vấn những gì?",
  "Các gói để bắt đầu",
  "Chi phí thế nào?",
  "Đào tạo Academy",
  "Liên hệ LITADA",
];

const capabilityKeywords: Record<string, string[]> = {
  "Transformation Consulting": [
    "chuyen doi so", "digital transformation", "chien luoc", "roadmap", "lo trinh",
    "mo hinh van hanh", "cio", "truong thanh so",
  ],
  "Enterprise Architecture": [
    "kien truc", "enterprise architecture", "ea", "tich hop", "api", "blueprint",
    "lua chon cong nghe", "roi rac", "nhap lieu", "nhieu phan mem", "khong ket noi",
  ],
  "PMO & Project Excellence": [
    "pmo", "du an", "quan tri du an", "project", "governance", "vendor", "cham tien do",
    "cuu du an", "tre han", "tre tien do", "vuot ngan sach", "nha cung cap",
  ],
  "AI & Intelligent Enterprise": [
    "ai", "tri tue nhan tao", "agent", "ung dung ai", "use case", "genai", "llm",
  ],
  "Omnichannel & Customer Experience": [
    "omnichannel", "cx", "khach hang", "crm", "contact center", "loyalty", "trai nghiem",
    "da kenh",
  ],
  "ERP & Enterprise Systems": [
    "erp", "sap", "odoo", "rfp", "go live", "uat", "trien khai erp",
  ],
};

const capabilityEntries: Entry[] = capabilities.map((cap) => ({
  keywords: capabilityKeywords[cap.title] ?? [],
  text: `${cap.vi} (${cap.title}): ${cap.description}\n\nLITADA thường làm:\n${cap.bullets
    .map((b) => `• ${b}`)
    .join("\n")}`,
  links: [{ label: `Xem ${cap.vi}`, href: `/dich-vu#${capabilitySlug(cap.title)}` }],
  suggestions: ["Các gói để bắt đầu", "Liên hệ LITADA"],
}));

const faq = (index: number) => faqs[index].a;

/** How to reach LITADA, listing only the channels that are set. */
function contactText() {
  const ways = [
    contact.phone && `• Gọi ${contact.phone}`,
    contact.zalo && "• Nhắn Zalo (nút Zalo ở góc trái màn hình)",
    `• Email ${contact.email}`,
    "• Điền form ở trang Liên hệ",
  ].filter(Boolean);
  return `Bạn có thể liên hệ LITADA qua:\n${ways.join("\n")}\n\nVăn phòng: ${contact.location}.`;
}

const entries: Entry[] = [
  {
    keywords: ["xin chao", "chao", "hello", "hi", "alo", "hey", "chao ban"],
    text: "Chào bạn! Mình là trợ lý của LITADA. Bạn muốn tìm hiểu về dịch vụ tư vấn, các gói, đào tạo hay cách liên hệ?",
    suggestions: starterSuggestions,
  },
  {
    keywords: ["cam on", "thanks", "thank", "tks", "ok cam on"],
    text: "Không có gì! Nếu cần trao đổi sâu hơn về bài toán của doanh nghiệp, bạn để lại thông tin ở trang Liên hệ nhé.",
    links: [{ label: "Đến trang Liên hệ", href: "/lien-he" }],
  },
  {
    keywords: [
      "dich vu", "tu van gi", "nhung gi", "lam gi", "linh vuc", "mang tu van", "cung cap gi", "ho tro gi",
    ],
    text: `LITADA tư vấn ở sáu mảng:\n${capabilities
      .map((c) => `• ${c.vi}`)
      .join("\n")}\n\nBạn quan tâm mảng nào? Mình nói chi tiết hơn.`,
    links: [{ label: "Xem tất cả dịch vụ", href: "/dich-vu" }],
    suggestions: ["Tư vấn chuyển đổi số", "Tư vấn PMO", "Ứng dụng AI", "Triển khai ERP"],
  },
  ...capabilityEntries,
  {
    keywords: [
      "goi", "sprint", "bat dau", "bat dau tu dau", "bao lau", "may tuan", "thoi gian",
      "readiness", "advisory", "omnix",
    ],
    text: `Các gói để bắt đầu:\n${packages
      .map((p) => `• ${p.title} (${p.duration.toLowerCase()}): ${p.description}`)
      .join("\n")}`,
    links: [{ label: "Xem chi tiết các gói", href: "/dich-vu#packages" }],
    suggestions: ["Chi phí thế nào?", "Liên hệ LITADA"],
  },
  {
    keywords: ["chi phi", "gia", "bao nhieu tien", "bao gia", "phi", "ngan sach", "tien"],
    text: `${faq(1)}`,
    links: [{ label: "Gửi yêu cầu báo giá", href: "/lien-he" }],
    suggestions: ["Các gói để bắt đầu", "Doanh nghiệp nhỏ có phù hợp?"],
  },
  {
    keywords: ["doanh nghiep nho", "sme", "startup", "cong ty nho", "quy mo nho", "phu hop"],
    text: faq(0),
    links: [{ label: "Xem các gói", href: "/dich-vu#packages" }],
  },
  {
    keywords: [
      "phan mem", "ban phan mem", "nen tang", "platform", "giai phap", "data", "bi", "dashboard", "du lieu",
      "bao cao", "so lieu", "excel", "khong khop",
    ],
    text: `${faq(2)}\n\nBa nhóm giải pháp:\n${solutionPillars
      .map((s) => `• ${s.title}: ${s.desc}`)
      .join("\n")}`,
    links: [{ label: "Xem trang Giải pháp", href: "/giai-phap" }],
  },
  {
    keywords: [
      "dao tao", "academy", "khoa hoc", "hoc", "training", "sinh vien", "truong", "dai hoc",
      "lop", "workshop",
    ],
    text: `${faq(3)}\n\nCác chương trình hiện có:\n${academyPrograms
      .map((p) => `• ${p.title} (dành cho ${p.audience.toLowerCase()})`)
      .join("\n")}`,
    links: [{ label: "Xem LITADA Academy", href: "/academy" }],
  },
  {
    keywords: ["chuyen gia", "doi tac", "partner", "mang luoi", "nhan su", "doi ngu"],
    text: `${faq(4)}\n\nLĩnh vực trong mạng lưới: ${expertNetwork.domains.join(", ")}.`,
    links: [{ label: "Về LITADA", href: "/ve-litada" }],
  },
  {
    keywords: ["quy trinh", "cach lam viec", "cac buoc", "phuong phap", "lam viec nhu the nao"],
    text: `LITADA làm việc theo sáu bước, và bạn có thể bắt đầu ở bất kỳ bước nào:\n${workSteps
      .map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`)
      .join("\n")}`,
    links: [{ label: "Xem quy trình", href: "/ve-litada" }],
  },
  {
    keywords: [
      "lien he", "email", "dia chi", "o dau", "van phong", "hotline", "sdt", "so dien thoai",
      "gap", "hen", "trao doi", "tu van truc tiep",
    ],
    text: contactText(),
    links: [{ label: "Gửi bài toán ở trang Liên hệ", href: "/lien-he" }],
  },
  {
    keywords: ["buoi dau", "buoi dau tien", "mien phi", "tu van mien phi", "bat dau the nao", "bat dau nhu the nao"],
    text: `Bắt đầu với LITADA gồm ba bước:\n${contactSteps
      .map((step, i) => `${i + 1}. ${step.title}: ${step.desc}`)
      .join("\n")}${firstMeeting.free ? "" : "\n\nĐiều kiện của buổi trao đổi đầu tiên sẽ được LITADA xác nhận khi hẹn lịch."}`,
    links: [{ label: "Gửi bài toán ở trang Liên hệ", href: "/lien-he" }],
  },
  {
    keywords: ["litada la", "ve litada", "gioi thieu", "cong ty", "litada"],
    text: "LITADA Consulting là công ty tư vấn chuyển đổi số tại TP. Hồ Chí Minh: chiến lược, kiến trúc doanh nghiệp, PMO, AI, omnichannel và ERP, kèm đào tạo thực chiến LITADA Academy.",
    links: [{ label: "Về LITADA", href: "/ve-litada" }],
    suggestions: starterSuggestions,
  },
];

const fallback: BotReply = {
  text: `Câu này mình chưa có câu trả lời sẵn. Bạn thử chọn một chủ đề bên dưới, hoặc hỏi trực tiếp đội tư vấn của LITADA.\n\n${contactText()}`,
  links: [{ label: "Hỏi đội tư vấn", href: "/lien-he" }],
  suggestions: starterSuggestions,
};

/** Pick the entry whose keywords cover the most words of the question. */
export function reply(question: string): BotReply {
  const text = normalize(question);
  let best: Entry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    for (const kw of entry.keywords) {
      // Longer phrases are more specific, so they count for more.
      if (text.includes(` ${kw} `)) score += kw.split(" ").length;
    }
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }

  if (!best) return fallback;
  const { keywords: _unused, ...answer } = best;
  void _unused;
  return answer;
}
