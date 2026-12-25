import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

import { site } from '@/data/seo'
import en from '@/dictionaries/en'
import vi from '@/dictionaries/vi'
import { defaultLocale, hasLocale, locales, type Locale } from '@/lib/i18n'

// The card Zalo, Facebook, Messenger, LinkedIn... show when someone pastes a link to the site.
export const alt = 'LITADA Consulting'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

const card: Record<Locale, { headline: { start: string; accent: string }; services: string[] }> = {
  vi: {
    headline: { start: vi.video.titleStart, accent: vi.video.titleAccent },
    services: ['Chuyển đổi số', 'Kiến trúc hệ thống', 'Quản lý dự án', 'Ứng dụng AI']
  },
  en: {
    headline: { start: en.video.titleStart, accent: en.video.titleAccent },
    services: ['Digital transformation', 'Systems architecture', 'Project management', 'Applied AI']
  }
}

const ink = '#13153a'
const brand = 'linear-gradient(90deg, #5b6cff, #8b5cf6, #c264f2)'

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params
  const lang: Locale = hasLocale(raw) ? raw : defaultLocale
  const { headline, services } = card[lang]

  const [logo, bold, medium] = await Promise.all([
    readFile(join(process.cwd(), 'app/public/logo-mark.png')),
    readFile(join(process.cwd(), 'assets/fonts/BeVietnamPro-Bold.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/BeVietnamPro-Medium.ttf'))
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px 56px',
          color: '#ffffff',
          fontFamily: 'Be Vietnam Pro',
          backgroundColor: ink,
          // Same night-blue panel and soft glow as the intro video frame on the home page.
          backgroundImage:
            'radial-gradient(circle at 88% 12%, rgba(164,47,230,0.45), transparent 42%), radial-gradient(circle at 8% 100%, rgba(51,70,240,0.5), transparent 48%), linear-gradient(135deg, #1b1f63, #13153a)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={56} height={56} alt='' />
            <span style={{ fontSize: 32, fontWeight: 700 }}>LITADA</span>
            <span style={{ fontSize: 32, fontWeight: 500, color: '#b9bcf0' }}>Consulting</span>
          </div>
          <span style={{ fontSize: 26, fontWeight: 700 }}>{site.url.replace('https://', '')}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 66, fontWeight: 700, lineHeight: 1.12, letterSpacing: -2 }}>
          {headline.start.split(/(?<=,)\s+/).map((phrase) => (
            <span key={phrase}>{phrase}</span>
          ))}
          <span style={{ backgroundImage: brand, backgroundClip: 'text', color: 'transparent' }}>{headline.accent}</span>
        </div>

        <div style={{ display: 'flex' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {services.map((service) => (
              <span
                key={service}
                style={{
                  fontSize: 22,
                  fontWeight: 500,
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: '1.5px solid rgba(255,255,255,0.22)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  color: '#e6e7ff'
                }}
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Be Vietnam Pro', data: bold, weight: 700, style: 'normal' },
        { name: 'Be Vietnam Pro', data: medium, weight: 500, style: 'normal' }
      ]
    }
  )
}
