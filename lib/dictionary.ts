import { notFound } from 'next/navigation'
import { lang } from 'next/root-params'

import enContent from '@/data/content/en'
import viContent from '@/data/content/vi'
import en from '@/dictionaries/en'
import vi from '@/dictionaries/vi'

import { hasLocale } from './i18n'

const dictionaries = { vi, en }
const contents = { vi: viContent, en: enContent }

/** Ngôn ngữ của trang đang render, lấy từ thư mục app/[lang]. Chỉ dùng trong server component. */
export async function getLocale() {
  const current = await lang()
  if (!hasLocale(current)) notFound()
  return current
}

/** Chữ giao diện (tiêu đề, nút, nhãn) theo ngôn ngữ hiện tại. */
export async function getDictionary() {
  return dictionaries[await getLocale()]
}

/** Nội dung dài (dịch vụ, gói, câu hỏi thường gặp) theo ngôn ngữ hiện tại. */
export async function getContent() {
  return contents[await getLocale()]
}

