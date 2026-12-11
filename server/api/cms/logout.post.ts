import { endCmsSession } from '../../utils/cms'

export default defineEventHandler(event => {
  endCmsSession(event)
  setHeader(event, 'Cache-Control', 'no-store')
  return { authenticated: false }
})
