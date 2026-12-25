import type { Content } from '@/data/content/types'
import { capabilitySlug, contact, firstMeeting, type ServiceId } from '@/data/site-data'

import type { Entry, Knowledge } from './chatbot'
import { href, type Locale } from './i18n'

/*
 * Dựng bộ câu trả lời của trợ lý cho một ngôn ngữ, từ nội dung website.
 * Chạy trên server (trong layout), kết quả được truyền xuống ChatWidget.
 *
 * Từ khóa viết KHÔNG dấu, chữ thường. Mỗi mục có cả từ khóa tiếng Việt và
 * tiếng Anh, để khách nước ngoài hỏi bằng tiếng Việt (hay ngược lại) vẫn hiểu.
 */

const capabilityKeywords: Record<ServiceId, string[]> = {
  'Transformation Consulting': [
    'chuyen doi so', 'chien luoc', 'roadmap', 'lo trinh', 'mo hinh van hanh', 'cio', 'truong thanh so',
    'digital transformation', 'strategy', 'operating model', 'maturity'
  ],
  'Enterprise Architecture': [
    'kien truc', 'ea', 'tich hop', 'api', 'blueprint', 'lua chon cong nghe', 'roi rac', 'nhap lieu',
    'nhieu phan mem', 'khong ket noi',
    'enterprise architecture', 'architecture', 'integration', 'disconnected systems', 'technology selection'
  ],
  'PMO & Project Excellence': [
    'pmo', 'du an', 'quan tri du an', 'governance', 'vendor', 'cham tien do', 'cuu du an', 'tre han',
    'tre tien do', 'vuot ngan sach', 'nha cung cap',
    'project', 'project management', 'late', 'over budget', 'delayed', 'vendor management'
  ],
  'AI & Intelligent Enterprise': [
    'ai', 'tri tue nhan tao', 'agent', 'ung dung ai', 'use case', 'genai', 'llm',
    'artificial intelligence', 'machine learning', 'ai for business', 'chatbot'
  ],
  'Omnichannel & Customer Experience': [
    'omnichannel', 'cx', 'khach hang', 'crm', 'contact center', 'loyalty', 'trai nghiem', 'da kenh',
    'customer experience', 'customer', 'call center'
  ],
  'ERP & Enterprise Systems': [
    'erp', 'sap', 'odoo', 'rfp', 'go live', 'uat', 'trien khai erp',
    'erp implementation', 'oracle', 'dynamics', 'enterprise systems'
  ]
}

/** Câu chữ của trợ lý cho từng ngôn ngữ (phần nội dung lấy từ data/content). */
const words = {
  vi: {
    starters: ['LITADA tư vấn những gì?', 'Các gói để bắt đầu', 'Chi phí thế nào?', 'Đào tạo Academy', 'Liên hệ LITADA'],
    capabilitySuggestions: ['Tư vấn chuyển đổi số', 'Tư vấn PMO', 'Ứng dụng AI', 'Triển khai ERP'],
    usuallyDo: 'LITADA thường làm:',
    see: 'Xem',
    hello: 'Chào bạn! Mình là trợ lý của LITADA. Bạn muốn tìm hiểu về dịch vụ tư vấn, các gói, đào tạo hay cách liên hệ?',
    thanks: 'Không có gì! Nếu cần trao đổi sâu hơn về bài toán của doanh nghiệp, bạn để lại thông tin ở trang Liên hệ nhé.',
    toContact: 'Đến trang Liên hệ',
    sixAreas: 'LITADA tư vấn ở sáu mảng:',
    whichOne: 'Bạn quan tâm mảng nào? Mình nói chi tiết hơn.',
    allServices: 'Xem tất cả dịch vụ',
    packagesIntro: 'Các gói để bắt đầu:',
    packagesLink: 'Xem chi tiết các gói',
    costSuggestion: 'Chi phí thế nào?',
    contactSuggestion: 'Liên hệ LITADA',
    quote: 'Gửi yêu cầu báo giá',
    smeSuggestion: 'Doanh nghiệp nhỏ có phù hợp?',
    seePackages: 'Xem các gói',
    pillarsIntro: 'Ba nhóm giải pháp:',
    solutionsLink: 'Xem trang Giải pháp',
    programsIntro: 'Các chương trình hiện có:',
    forAudience: 'dành cho',
    academyLink: 'Xem LITADA Academy',
    domains: 'Lĩnh vực trong mạng lưới:',
    aboutLink: 'Về LITADA',
    stepsIntro: 'LITADA làm việc theo sáu bước, và bạn có thể bắt đầu ở bất kỳ bước nào:',
    processLink: 'Xem quy trình',
    sendProblem: 'Gửi bài toán ở trang Liên hệ',
    startIntro: 'Bắt đầu với LITADA gồm ba bước:',
    firstMeetingNote: 'Điều kiện của buổi trao đổi đầu tiên sẽ được LITADA xác nhận khi hẹn lịch.',
    about:
      'LITADA Consulting là công ty tư vấn chuyển đổi số tại TP. Hồ Chí Minh: chiến lược, kiến trúc doanh nghiệp, PMO, AI, omnichannel và ERP, kèm đào tạo thực chiến LITADA Academy.',
    contactIntro: 'Bạn có thể liên hệ LITADA qua:',
    call: 'Gọi',
    zalo: 'Nhắn Zalo (nút Zalo ở góc trái màn hình)',
    form: 'Điền form ở trang Liên hệ',
    office: 'Văn phòng',
    fallback: 'Câu này mình chưa có câu trả lời sẵn. Bạn thử chọn một chủ đề bên dưới, hoặc hỏi trực tiếp đội tư vấn của LITADA.',
    askTeam: 'Hỏi đội tư vấn'
  },
  en: {
    starters: ['What does LITADA do?', 'Ways to get started', 'How much does it cost?', 'Academy training', 'Contact LITADA'],
    capabilitySuggestions: ['Digital transformation', 'PMO consulting', 'AI for business', 'ERP implementation'],
    usuallyDo: 'What LITADA usually does:',
    see: 'See',
    hello: 'Hi! I am the LITADA assistant. Would you like to know about our consulting services, ways to get started, training or how to contact us?',
    thanks: 'You are welcome! If you would like to discuss your company’s challenge in more depth, leave your details on the Contact page.',
    toContact: 'Go to Contact',
    sixAreas: 'LITADA works in six practices:',
    whichOne: 'Which one interests you? I can tell you more.',
    allServices: 'See all services',
    packagesIntro: 'Ways to get started:',
    packagesLink: 'See the engagements',
    costSuggestion: 'How much does it cost?',
    contactSuggestion: 'Contact LITADA',
    quote: 'Request a quote',
    smeSuggestion: 'Is it right for a small company?',
    seePackages: 'See the engagements',
    pillarsIntro: 'Three solution areas:',
    solutionsLink: 'See Solutions',
    programsIntro: 'Current programs:',
    forAudience: 'for',
    academyLink: 'See LITADA Academy',
    domains: 'Areas covered by the network:',
    aboutLink: 'About LITADA',
    stepsIntro: 'LITADA works in six steps, and you can start at any of them:',
    processLink: 'See how we work',
    sendProblem: 'Send your challenge on the Contact page',
    startIntro: 'Getting started with LITADA takes three steps:',
    firstMeetingNote: 'LITADA will confirm the terms of the first conversation when scheduling it.',
    about:
      'LITADA Consulting is a digital transformation consultancy in Ho Chi Minh City, Vietnam: strategy, enterprise architecture, PMO, AI, omnichannel and ERP, plus hands-on training through LITADA Academy.',
    contactIntro: 'You can reach LITADA by:',
    call: 'Call',
    zalo: '',
    form: 'Filling in the form on the Contact page',
    office: 'Office',
    fallback: 'I do not have a ready answer for that yet. Try one of the topics below, or ask the LITADA team directly.',
    askTeam: 'Ask the team'
  }
}

const bullets = (items: string[]) => items.map((item) => `• ${item}`).join('\n')

export function buildKnowledge(lang: Locale, content: Content): Knowledge {
  const w = words[lang]
  const contactPage = href(lang, 'contact')
  const faq = (index: number) => content.faqs[index]?.a ?? ''

  // Zalo là ứng dụng của Việt Nam: chỉ nhắc đến ở bản tiếng Việt.
  const ways = [
    contact.phone && `${w.call} ${contact.phone}`,
    lang === 'vi' && contact.zalo && w.zalo,
    `Email ${contact.email}`,
    w.form
  ].filter((way): way is string => Boolean(way))
  const contactText = `${w.contactIntro}\n${bullets(ways)}\n\n${w.office}: ${content.location}.`

  const capabilityEntries: Entry[] = content.capabilities.map((cap) => ({
    keywords: capabilityKeywords[cap.title] ?? [],
    text: `${cap.name}${cap.name !== cap.title ? ` (${cap.title})` : ''}: ${cap.description}\n\n${w.usuallyDo}\n${bullets(cap.bullets)}`,
    links: [{ label: `${w.see} ${cap.name}`, href: href(lang, 'services', capabilitySlug(cap.title)) }],
    suggestions: [w.starters[1], w.contactSuggestion]
  }))

  const entries: Entry[] = [
    {
      keywords: ['xin chao', 'chao', 'chao ban', 'alo', 'hello', 'hi', 'hey', 'good morning'],
      text: w.hello,
      suggestions: w.starters
    },
    {
      keywords: ['cam on', 'ok cam on', 'tks', 'thanks', 'thank', 'thank you'],
      text: w.thanks,
      links: [{ label: w.toContact, href: contactPage }]
    },
    {
      keywords: [
        'dich vu', 'tu van gi', 'nhung gi', 'lam gi', 'linh vuc', 'mang tu van', 'cung cap gi', 'ho tro gi',
        'services', 'what do you do', 'what does litada do', 'offer', 'consulting services'
      ],
      text: `${w.sixAreas}\n${bullets(content.capabilities.map((c) => c.name))}\n\n${w.whichOne}`,
      links: [{ label: w.allServices, href: href(lang, 'services') }],
      suggestions: w.capabilitySuggestions
    },
    ...capabilityEntries,
    {
      keywords: [
        'goi', 'sprint', 'bat dau', 'bat dau tu dau', 'bao lau', 'may tuan', 'thoi gian', 'readiness', 'advisory',
        'omnix', 'get started', 'ways to get started', 'engagement', 'package', 'packages', 'how long', 'weeks'
      ],
      text: `${w.packagesIntro}\n${bullets(
        content.packages.map((p) => `${p.title} (${p.duration.toLowerCase()}): ${p.description}`)
      )}`,
      links: [{ label: w.packagesLink, href: href(lang, 'services', 'packages') }],
      suggestions: [w.costSuggestion, w.contactSuggestion]
    },
    {
      keywords: [
        'chi phi', 'gia', 'bao nhieu tien', 'bao gia', 'phi', 'ngan sach', 'tien',
        'cost', 'price', 'pricing', 'fee', 'fees', 'budget', 'how much', 'quote'
      ],
      text: faq(1),
      links: [{ label: w.quote, href: contactPage }],
      suggestions: [w.starters[1], w.smeSuggestion]
    },
    {
      keywords: [
        'doanh nghiep nho', 'sme', 'startup', 'cong ty nho', 'quy mo nho', 'phu hop',
        'small company', 'small business', 'small companies', 'right for'
      ],
      text: faq(0),
      links: [{ label: w.seePackages, href: href(lang, 'services', 'packages') }]
    },
    {
      keywords: [
        'phan mem', 'ban phan mem', 'nen tang', 'platform', 'giai phap', 'data', 'bi', 'dashboard', 'du lieu',
        'bao cao', 'so lieu', 'excel', 'khong khop',
        'software', 'sell software', 'solutions', 'reporting', 'reports'
      ],
      text: `${faq(2)}\n\n${w.pillarsIntro}\n${bullets(content.solutionPillars.map((s) => `${s.title}: ${s.desc}`))}`,
      links: [{ label: w.solutionsLink, href: href(lang, 'solutions') }]
    },
    {
      keywords: [
        'dao tao', 'academy', 'khoa hoc', 'hoc', 'sinh vien', 'truong', 'dai hoc', 'lop', 'workshop',
        'training', 'course', 'courses', 'students', 'university', 'academy training'
      ],
      text: `${faq(3)}\n\n${w.programsIntro}\n${bullets(
        content.academyPrograms.map((p) => `${p.title} (${w.forAudience} ${p.audienceInline})`)
      )}`,
      links: [{ label: w.academyLink, href: href(lang, 'academy') }]
    },
    {
      keywords: [
        'chuyen gia', 'doi tac', 'partner', 'mang luoi', 'nhan su', 'doi ngu',
        'experts', 'expert', 'partners', 'team', 'network', 'specialists'
      ],
      text: `${faq(4)}\n\n${w.domains} ${content.expertNetwork.domains.join(', ')}.`,
      links: [{ label: w.aboutLink, href: href(lang, 'about') }]
    },
    {
      keywords: [
        'quy trinh', 'cach lam viec', 'cac buoc', 'phuong phap', 'lam viec nhu the nao',
        'process', 'how do you work', 'how we work', 'steps', 'methodology', 'approach'
      ],
      text: `${w.stepsIntro}\n${content.workSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join('\n')}`,
      links: [{ label: w.processLink, href: href(lang, 'about') }]
    },
    {
      keywords: [
        'lien he', 'email', 'dia chi', 'o dau', 'van phong', 'hotline', 'sdt', 'so dien thoai', 'gap', 'hen',
        'trao doi', 'tu van truc tiep',
        'contact', 'contact litada', 'address', 'where', 'office', 'phone', 'call', 'meet', 'meeting'
      ],
      text: contactText,
      links: [{ label: w.sendProblem, href: contactPage }]
    },
    {
      keywords: [
        'buoi dau', 'buoi dau tien', 'mien phi', 'tu van mien phi', 'bat dau the nao', 'bat dau nhu the nao',
        'first meeting', 'first call', 'free', 'free consultation', 'how to start'
      ],
      text: `${w.startIntro}\n${content.contactSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join('\n')}${
        firstMeeting.free ? '' : `\n\n${w.firstMeetingNote}`
      }`,
      links: [{ label: w.sendProblem, href: contactPage }]
    },
    {
      keywords: ['litada la', 've litada', 'gioi thieu', 'cong ty', 'litada', 'about', 'about litada', 'who are you', 'company'],
      text: w.about,
      links: [{ label: w.aboutLink, href: href(lang, 'about') }],
      suggestions: w.starters
    }
  ]

  // Bản tiếng Anh có thêm câu hỏi "làm việc với công ty ngoài Việt Nam" (faqs[5]).
  if (content.faqs[5]) {
    entries.push({
      keywords: [
        'ngoai viet nam', 'nuoc ngoai', 'quoc te', 'tieng anh',
        'outside vietnam', 'international', 'overseas', 'foreign', 'abroad', 'english', 'remote', 'online'
      ],
      text: faq(5),
      links: [{ label: w.toContact, href: contactPage }]
    })
  }

  return {
    entries,
    fallback: {
      text: `${w.fallback}\n\n${contactText}`,
      links: [{ label: w.askTeam, href: contactPage }],
      suggestions: w.starters
    },
    starters: w.starters
  }
}
