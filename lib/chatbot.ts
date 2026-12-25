/*
 * Trợ lý demo theo luật: trả lời từ chính nội dung website, không gọi API.
 * Câu hỏi được so từ khóa sau khi bỏ dấu tiếng Việt, nên "chi phi" khớp "chi phí".
 * Bộ câu trả lời theo ngôn ngữ được dựng trên server ở lib/chatbot-knowledge.ts,
 * file này chỉ chứa phần chạy trên trình duyệt. Sau này muốn dùng AI thật thì
 * thay hàm reply bằng một lời gọi API, giao diện chat giữ nguyên.
 */

export type ChatLink = { label: string; href: string }

export type BotReply = {
  text: string
  links?: ChatLink[]
  /** Câu hỏi gợi ý tiếp theo, bấm một lần là hỏi. */
  suggestions?: string[]
}

export type Entry = BotReply & { keywords: string[] }

/** Mọi thứ trợ lý cần cho một ngôn ngữ. */
export type Knowledge = {
  entries: Entry[]
  fallback: BotReply
  starters: string[]
}

/** Chữ thường, bỏ dấu và dấu câu, thêm khoảng trắng hai đầu để so trọn từ. */
export function normalize(text: string) {
  const plain = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
  return ` ${plain} `
}

/** Chọn mục có từ khóa phủ nhiều chữ của câu hỏi nhất. */
export function reply(question: string, knowledge: Knowledge): BotReply {
  const text = normalize(question)
  let best: Entry | null = null
  let bestScore = 0

  for (const entry of knowledge.entries) {
    let score = 0
    for (const kw of entry.keywords) {
      // Cụm từ dài cụ thể hơn nên được tính nhiều điểm hơn.
      if (text.includes(` ${kw} `)) score += kw.split(' ').length
    }
    if (score > bestScore) {
      best = entry
      bestScore = score
    }
  }

  if (!best) return knowledge.fallback
  const { text: answer, links, suggestions } = best
  return { text: answer, links, suggestions }
}
