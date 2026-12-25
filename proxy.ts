import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, routes } from '@/lib/i18n'

/** "services" -> "dich-vu": đổi đường dẫn tiếng Anh sang tên thư mục thật. */
const enToFolder: Record<string, string> = Object.fromEntries(Object.values(routes).map((r) => [r.en, r.vi]))

/** "dich-vu" -> "services": ai gõ /en/dich-vu thì đưa về địa chỉ tiếng Anh chuẩn. */
const folderToEn: Record<string, string> = Object.fromEntries(
  Object.values(routes)
    .filter((r) => r.vi !== r.en)
    .map((r) => [r.vi, r.en])
)

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()
  const [, first = '', ...rest] = url.pathname.split('/')

  // /vi/dich-vu -> chuyển hẳn về /dich-vu, để mỗi trang chỉ có một địa chỉ
  if (first === defaultLocale) {
    url.pathname = `/${rest.join('/')}`
    return NextResponse.redirect(url, 308)
  }

  // /en/services -> phục vụ ngầm từ /en/dich-vu
  if (first === 'en') {
    const [slug = '', ...more] = rest
    const folder = enToFolder[slug]
    if (folder === undefined) {
      // /en/dich-vu -> /en/services, để mỗi trang chỉ có một địa chỉ
      const enSlug = folderToEn[slug]
      if (enSlug) {
        url.pathname = ['/en', enSlug, ...more].join('/')
        return NextResponse.redirect(url, 308)
      }
      return // đường dẫn khác (ảnh chia sẻ /en/opengraph-image...) hoặc lạ: để Next xử lý
    }
    url.pathname = ['/en', folder, ...more].filter(Boolean).join('/')
    return NextResponse.rewrite(url)
  }

  // Còn lại là tiếng Việt: /dich-vu -> /vi/dich-vu (người xem không thấy)
  url.pathname = `/${defaultLocale}${url.pathname === '/' ? '' : url.pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Bỏ qua API, file nội bộ của Next và file tĩnh thật (.png, .mp3, robots.txt...).
  // Địa chỉ có dấu chấm khác (/abc.php, /trang.html) vẫn đi qua proxy để hiện trang 404 của LITADA.
  matcher: [
    '/((?!api|_next|.*\\.(?:png|jpe?g|gif|svg|ico|webp|avif|mp3|mp4|webm|txt|xml|json|webmanifest|woff2?|ttf|css|js|map)$).*)'
  ]
}
