export const locales = ['vi', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'vi'

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value)

/**
 * Bản tiếng Anh chỉ cho Google lập chỉ mục khi đã có người duyệt bản dịch.
 * false: /en vẫn mở được, nhưng có noindex và không nằm trong sitemap.
 */
export const englishPublished = false

/** Ngôn ngữ nào được Google lập chỉ mục. */
export const indexedLocales: Locale[] = englishPublished ? [...locales] : [defaultLocale]

// Tên trang -> đường dẫn theo ngôn ngữ. Thư mục thật dùng đường dẫn tiếng Việt
export const routes = {
  home: { vi: '', en: '' },
  services: { vi: 'dich-vu', en: 'services' },
  solutions: { vi: 'giai-phap', en: 'solutions' },
  academy: { vi: 'academy', en: 'academy' },
  about: { vi: 've-litada', en: 'about' },
  contact: { vi: 'lien-he', en: 'contact' }
} as const
export type PageKey = keyof typeof routes
export const pageKeys = Object.keys(routes) as PageKey[]

// Đường dẫn công khai của một trang, ví dụ href("en", "services") -> "/en/services"
export function href(lang: Locale, page: PageKey, hash?: string) {
  const prefix = lang === defaultLocale ? '' : `/${lang}`
  const path = `${prefix}/${routes[page][lang]}`.replace(/\/$/, '') || '/'
  return hash ? `${path}#${hash}` : path
}

/** Các trang hiện trên menu, theo thứ tự. */
export const navPages = ['services', 'solutions', 'academy', 'about'] as const

/**
 * Cùng trang, ngôn ngữ khác: "/dich-vu" -> "/en/services", "/en/about" -> "/ve-litada".
 * Nhận cả đường dẫn công khai lẫn đường dẫn nội bộ sau proxy ("/vi/dich-vu", "/en/dich-vu"),
 * vì lúc build sẵn trang, Next đưa ra đường dẫn nội bộ.
 */
export function switchLocalePath(pathname: string, target: Locale) {
  const parts = pathname.split('/').filter(Boolean)
  const first = parts[0] ?? ''
  const current: Locale = hasLocale(first) ? first : defaultLocale
  if (hasLocale(first)) parts.shift()
  const slug = parts[0] ?? ''
  const page = pageKeys.find((key) => routes[key][current] === slug || routes[key][defaultLocale] === slug)
  if (parts.length <= 1 && (page || !slug)) return href(target, page ?? 'home')
  // Đường dẫn không có trang (đang ở trang 404): giữ nguyên đường dẫn, chỉ đổi ngôn ngữ,
  // để bấm EN trên trang 404 tiếng Việt ra trang 404 tiếng Anh (và ngược lại), không nhảy về trang chủ.
  if (page) parts[0] = routes[page][target]
  const prefix = target === defaultLocale ? '' : `/${target}`
  return `${prefix}/${parts.join('/')}`
}

/** Thông tin từng ngôn ngữ dùng cho SEO và nút chuyển ngôn ngữ. */
export const localeInfo: Record<Locale, { name: string; ogLocale: string }> = {
  vi: { name: 'Tiếng Việt', ogLocale: 'vi_VN' },
  en: { name: 'English', ogLocale: 'en_US' }
}

/** Thay {key} trong chuỗi bằng giá trị tương ứng: fill('Gọi {phone}', { phone: '090' }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
}
