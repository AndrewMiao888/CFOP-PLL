import { requireCmsEditor, validCmsContent, writeCms } from '../utils/cms'

export default defineEventHandler(async event => {
  requireCmsEditor(event)
  const body = await readBody(event)
  if (!body || !validCmsContent(body.content) || (body.revision !== null && typeof body.revision !== 'string')) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid CMS content.' })
  }
  const revision = await writeCms(body.content, body.revision)
  setHeader(event, 'Cache-Control', 'no-store')
  return { revision }
})
