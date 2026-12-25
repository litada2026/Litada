import { ClipboardCheck, Gauge, PencilRuler, Rocket, Search, Users } from 'lucide-react'

/*
 * Dữ liệu KHÔNG phụ thuộc ngôn ngữ: email, số điện thoại, mã dịch vụ, biểu tượng...
 * Mọi chữ hiển thị cho người xem nằm trong data/content/vi.ts và data/content/en.ts.
 */

/** URL-safe anchor for a service, e.g. "PMO & Project Excellence" → "pmo-project-excellence". */
export const capabilitySlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** The six layers of an enterprise architecture, top (business) to bottom (technology). */
export const architectureLayers = [
  { id: 'business', name: 'Business' },
  { id: 'process', name: 'Process' },
  { id: 'data', name: 'Data' },
  { id: 'application', name: 'Application' },
  { id: 'integration', name: 'Integration' },
  { id: 'technology', name: 'Technology' }
] as const

export type LayerId = (typeof architectureLayers)[number]['id']

/** The six services, by their English title (also their anchor on the services page). */
export const serviceIds = [
  'Transformation Consulting',
  'Enterprise Architecture',
  'PMO & Project Excellence',
  'AI & Intelligent Enterprise',
  'Omnichannel & Customer Experience',
  'ERP & Enterprise Systems'
] as const

export type ServiceId = (typeof serviceIds)[number]

/** Which architecture layers each service works on. */
export const serviceLayers: Record<ServiceId, LayerId[]> = {
  'Transformation Consulting': ['business', 'process'],
  'Enterprise Architecture': ['business', 'process', 'data', 'application', 'integration', 'technology'],
  'PMO & Project Excellence': ['business', 'process'],
  'AI & Intelligent Enterprise': ['business', 'data', 'application'],
  'Omnichannel & Customer Experience': ['business', 'process', 'data', 'application', 'integration'],
  'ERP & Enterprise Systems': ['process', 'data', 'application', 'integration']
}

/** Icons of the six work steps, in order. Their names are in the content files. */
export const workStepIcons = [Search, PencilRuler, ClipboardCheck, Rocket, Gauge, Users]

export const contact = {
  email: 'it@litada.com',
  website: 'litada.com',
  websiteUrl: 'https://litada.com',
  /**
   * Fill these in to show the call and Zalo buttons across the site.
   * phone: as dialled, e.g. "0901234567". zalo: the number or OA id after zalo.me/.
   * Left empty on purpose: never put a made-up number here.
   */
  phone: '',
  zalo: ''
}

/** First conversation with a prospect. Set free to true only once the company decides to offer it. */
export const firstMeeting = {
  minMinutes: 30,
  maxMinutes: 45,
  free: false,
  online: true
}
