import { createError, getRouterParam, sendRedirect } from 'h3'

export default defineEventHandler(event => {
  const guide = getRouterParam(event, 'guide')?.replace(/\.pdf$/i, '')
  if (!guide || !['f2l', 'oll', 'pll'].includes(guide)) {
    throw createError({ statusCode: 404, statusMessage: 'Guide not found.' })
  }

  return sendRedirect(event, `/reference/${guide}.pdf`, 307)
})
