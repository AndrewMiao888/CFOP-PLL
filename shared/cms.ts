import type { CasePersonalization } from '../app/utils/diagram'

export type GuideId = 'f2l' | 'oll' | 'pll' | 'zbll'

export type CmsContent = {
  version: 1
  pdfAccess?: 'locked' | 'unlocked'
  pdfs: Partial<Record<GuideId, string>>
  cases: Record<string, CasePersonalization>
}

export type CmsResponse = {
  configured: boolean
  authenticated: boolean
  googleLogin?: boolean
  revision: string | null
  content: CmsContent
}

export function emptyCmsContent(): CmsContent {
  return { version: 1, pdfAccess: 'locked', pdfs: {}, cases: {} }
}
