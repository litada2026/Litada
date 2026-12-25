import Link from 'next/link'
import type { ReactNode } from 'react'

import { site } from '@/data/seo'
import { getDictionary, getLocale } from '@/lib/dictionary'
import { href, type PageKey } from '@/lib/i18n'

type PageHeaderProps = {
  /** Trang hiện tại: dùng cho breadcrumb (tên trong menu) và đường dẫn. */
  page: Exclude<PageKey, 'home'>
  title: ReactNode
  intro: ReactNode
}

/** Đầu mỗi trang con: breadcrumb, thẻ h1 duy nhất của trang và đoạn giới thiệu. */
export async function PageHeader({ page, title, intro }: PageHeaderProps) {
  const lang = await getLocale()
  const t = await getDictionary()
  const crumb = t.nav[page]
  const home = href(lang, 'home')

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.breadcrumb.home, item: `${site.url}${home === '/' ? '' : home}` },
      { '@type': 'ListItem', position: 2, name: crumb, item: `${site.url}${href(lang, page)}` }
    ]
  }

  return (
    <header className='mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }}
      />
      <nav aria-label={t.breadcrumb.label} className='text-[0.9375rem] text-muted'>
        <Link href={home} className='hover:text-ink hover:underline'>
          {t.breadcrumb.home}
        </Link>
        <span aria-hidden className='mx-2'>
          /
        </span>
        <span aria-current='page' className='text-ink'>
          {crumb}
        </span>
      </nav>
      <h1 className='mt-6 max-w-4xl text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance'>
        {title}
      </h1>
      <p className='mt-6 max-w-[60ch] text-lg leading-relaxed text-muted text-pretty'>{intro}</p>
    </header>
  )
}
