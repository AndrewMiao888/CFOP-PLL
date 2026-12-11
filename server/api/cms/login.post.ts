import { cmsConfigured, passwordMatches, startCmsSession, validRequestOrigin } from '../../utils/cms'

export default defineEventHandler(async event => {
  if (!cmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Cloud CMS is not configured.' })
  if (!validRequestOrigin(event)) throw createError({ statusCode: 403, statusMessage: 'Invalid request origin.' })
  const body = await readBody(event)
  if (!passwordMatches(body?.password)) throw createError({ statusCode: 401, statusMessage: 'Incorrect Cubeflow password.' })
  startCmsSession(event)
  setHeader(event, 'Cache-Control', 'no-store')
  return { authenticated: true }
})
