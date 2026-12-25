import { notFound } from 'next/navigation'

/**
 * Any address that matches no page (/abc, /en/xyz, /dich-vu/khong-co...) ends up here and shows
 * app/[lang]/not-found.tsx inside the normal header and footer, in the visitor's language.
 */
export default function UnknownPage() {
  notFound()
}
