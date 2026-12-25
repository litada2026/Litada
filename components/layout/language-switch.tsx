'use client'

import { usePathname } from 'next/navigation'

import { localeInfo, locales, switchLocalePath, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

/**
 * Nút VI / EN: đưa người xem sang CÙNG trang ở ngôn ngữ kia
 * (/dich-vu <-> /en/services), không đưa về trang chủ.
 * Dùng thẻ <a> thường thay vì <Link> để tải lại cả trang, vì <html lang>
 * và toàn bộ chữ của layout đổi theo ngôn ngữ.
 */
export function LanguageSwitch({ lang, label, className }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname()

  return (
    <nav aria-label={label} className={cn('flex items-center text-sm font-semibold', className)}>
      {locales.map((locale, index) => (
        <span key={locale} className='flex items-center'>
          {index > 0 && (
            <span aria-hidden className='mx-1.5 text-rule'>
              /
            </span>
          )}
          {locale === lang ? (
            <span aria-current='true' title={localeInfo[locale].name} className='text-ink'>
              {locale.toUpperCase()}
            </span>
          ) : (
            <a
              href={switchLocalePath(pathname, locale)}
              hrefLang={locale}
              lang={locale}
              title={localeInfo[locale].name}
              className='text-muted hover:text-cobalt'
            >
              {locale.toUpperCase()}
            </a>
          )}
        </span>
      ))}
    </nav>
  )
}
