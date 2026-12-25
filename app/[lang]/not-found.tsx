import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { CurrentPath } from '@/components/layout/current-path'
import { Button } from '@/components/ui/button'
import { getDictionary, getLocale } from '@/lib/dictionary'
import { href, navPages } from '@/lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.notFound.metaTitle, robots: { index: false, follow: true } }
}

export default async function NotFound() {
  const lang = await getLocale()
  const t = await getDictionary()
  const copy = t.notFound

  return (
    <div className='mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20'>
      {/* Same night-blue panel as the intro video frame on the home page. */}
      <section className='relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white shadow-2xl shadow-cobalt/20 sm:px-14 sm:py-20'>
        <div aria-hidden className='pointer-events-none absolute inset-0'>
          <div className='absolute -top-1/3 -left-[10%] h-[80%] w-[55%] rounded-full bg-cobalt/40 blur-3xl' />
          <div className='absolute -right-[10%] -bottom-1/3 h-[80%] w-[55%] rounded-full bg-magenta/35 blur-3xl' />
          <div className='absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[56px_56px]' />
        </div>

        <div className='relative max-w-3xl'>
          <p className='inline-flex rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-sm font-semibold text-white/80'>
            {copy.label}
          </p>
          <h1 className='mt-6 text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance'>
            {copy.title}
          </h1>
          <p className='mt-5 max-w-[56ch] text-lg leading-relaxed text-pretty text-white/75'>{copy.description}</p>

          <CurrentPath label={copy.youTyped} />

          <div className='mt-10 flex flex-wrap items-center gap-4'>
            <Button asChild size='lg' variant='white'>
              <Link href={href(lang, 'home')}>{copy.home}</Link>
            </Button>
            <Link
              href={href(lang, 'contact')}
              className='font-semibold text-white underline decoration-white/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-white'
            >
              {copy.contact}
            </Link>
          </div>
        </div>
      </section>

      <section className='mt-14 sm:mt-20' aria-labelledby='not-found-pages'>
        <h2 id='not-found-pages' className='text-xl font-semibold tracking-[-0.01em]'>
          {copy.pagesTitle}
        </h2>
        <ul className='mt-6 grid gap-4 sm:grid-cols-2'>
          {navPages.map((page) => (
            <li key={page}>
              <Link
                href={href(lang, page)}
                className='group flex h-full items-start justify-between gap-6 rounded-2xl border border-rule bg-white p-6 transition-colors hover:border-cobalt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt'
              >
                <span>
                  <span className='block text-lg font-semibold text-ink group-hover:text-cobalt'>{t.nav[page]}</span>
                  <span className='mt-1.5 block leading-relaxed text-muted'>{copy.pages[page]}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className='mt-1 h-5 w-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-cobalt motion-reduce:transition-none'
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
