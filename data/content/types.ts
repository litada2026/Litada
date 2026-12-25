import type { LayerId, ServiceId } from '@/data/site-data'
import type { PageKey } from '@/lib/i18n'

/*
 * Cấu trúc nội dung chung cho mọi ngôn ngữ. data/content/vi.ts và en.ts phải
 * có đủ các mục dưới đây; thiếu mục nào TypeScript sẽ báo lỗi ngay.
 */

type TitleDesc = { title: string; desc: string }
type QA = { q: string; a: string }

export type Capability = {
  /** English service title: the service's id and its anchor on the services page. */
  title: ServiceId
  /** Name shown to visitors in this language. */
  name: string
  description: string
  bullets: string[]
}

export type Package = {
  duration: string
  title: string
  description: string
  deliverables: string[]
}

export type CustomerProblem = {
  problem: string
  symptom: string
  service: ServiceId
  /** Optional link to a page other than the service itself. */
  link?: { page: PageKey; label: string }
}

export type ServiceDetail = {
  title: ServiceId
  signs: string[]
  activities: string[]
  outputs: string[]
}

export type SolutionDetail = {
  /** Must match a solution pillar title. */
  title: string
  problems: string[]
  components: string[]
  role: string
}

export type AcademyProgram = {
  /** Column value, e.g. "Doanh nghiệp". */
  audience: string
  /** The same, read inside a sentence after "Dành cho", e.g. "doanh nghiệp". */
  audienceInline: string
  title: string
  description: string
}

export type ProgramDetail = {
  /** Must match an academy program title. */
  title: string
  /** Read after "Dành cho" / "For". */
  learners: string
  modules: string[]
  outcome: string
}

export type Content = {
  /** City and country of the office. */
  location: string
  heroTags: string[]
  heroLayers: TitleDesc[]
  /** Name of each architecture layer in this language. */
  layerNames: Record<LayerId, string>
  capabilities: Capability[]
  packages: Package[]
  solutionPillars: TitleDesc[]
  academyPrograms: AcademyProgram[]
  audiences: TitleDesc[]
  /** The six work steps, in the order of workStepIcons. */
  workSteps: TitleDesc[]
  contactSteps: TitleDesc[]
  customerProblems: CustomerProblem[]
  faqs: QA[]
  expertNetwork: { summary: string; domains: string[] }
  serviceDetails: ServiceDetail[]
  engagementModels: TitleDesc[]
  serviceFaqs: QA[]
  solutionDetails: SolutionDetail[]
  responsibilityRoles: [string, string, string]
  responsibilities: { phase: string; roles: [string, string, string]; /** Index of the role that leads. */ lead: number }[]
  vendorSelectionSteps: TitleDesc[]
  programDetails: ProgramDetail[]
  courseFormats: TitleDesc[]
  academyFaqs: QA[]
  workStepDetails: { title: string; detail: string; output: string }[]
  principles: TitleDesc[]
  contactPrep: TitleDesc[]
}
