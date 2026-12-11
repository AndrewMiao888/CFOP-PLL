import { cmsAuthenticated, cmsConfigured, googleCmsConfigured, readCms } from '../utils/cms'

export default defineEventHandler(async event => {
  setHeader(event, 'Cache-Control', 'private, no-store')
  setHeader(event, 'Vary', 'Cookie')
  const configured = cmsConfigured()
  const authenticated = cmsAuthenticated(event)
  const stored = configured ? await readCms() : { content: { version: 1 as const, pdfAccess: 'locked' as const, pdfs: {}, cases: {} }, revision: null }
  if (!authenticated) return { configured, authenticated: false, googleLogin: googleCmsConfigured(), revision: null, content: { version: 1, pdfAccess: stored.content.pdfAccess || 'locked', pdfs: {}, cases: {} } }
  const { content, revision } = stored
  return { configured, authenticated, googleLogin: googleCmsConfigured(), revision, content }
})
