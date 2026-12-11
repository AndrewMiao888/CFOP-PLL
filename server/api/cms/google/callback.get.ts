import { deleteCookie, getCookie, getQuery, createError, sendRedirect } from 'h3'
import { cmsConfigured, googleCmsConfigured, startCmsSession } from '../../../utils/cms'

const stateCookie = 'cubeflow-cms-google'
const callbackUrl = process.env.GOOGLE_REDIRECT_URI?.trim() || 'https://cubeflow3d.vercel.app/cubeacademy/api/cms/google/callback'
const allowedEmail = (process.env.CMS_GOOGLE_EMAIL || 'andrewmiao682@gmail.com').trim().toLowerCase()

type GoogleTokenResponse = { access_token?: string; token_type?: string; error?: string }
type GoogleUserInfo = { email?: string; email_verified?: boolean }

export default defineEventHandler(async (event) => {
  if (!cmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Cloud CMS is not configured.' })
  if (!googleCmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Google sign-in needs OAuth credentials.' })

  const query = getQuery(event)
  const [savedState, verifier] = (getCookie(event, stateCookie) || '').split('.')
  deleteCookie(event, stateCookie, { path: '/cubeacademy/api/cms/google' })
  const state = typeof query.state === 'string' ? query.state : ''
  const code = typeof query.code === 'string' ? query.code : ''
  if (!savedState || !verifier || state !== savedState || !code || code.length > 4096) {
    throw createError({ statusCode: 400, statusMessage: 'Google sign-in could not be verified. Please try again.' })
  }

  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
      client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
      redirect_uri: callbackUrl,
      grant_type: 'authorization_code',
      code_verifier: verifier,
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!tokenResponse.ok) throw createError({ statusCode: 401, statusMessage: 'Google sign-in failed. Please try again.' })
  const token = await tokenResponse.json() as GoogleTokenResponse
  if (!token.access_token) throw createError({ statusCode: 401, statusMessage: 'Google did not return an access token.' })

  const userResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${token.access_token}` },
    signal: AbortSignal.timeout(10_000),
  })
  if (!userResponse.ok) throw createError({ statusCode: 401, statusMessage: 'Could not verify your Google account.' })
  const user = await userResponse.json() as GoogleUserInfo
  if (user.email?.trim().toLowerCase() !== allowedEmail || user.email_verified !== true) {
    throw createError({ statusCode: 403, statusMessage: `Use the authorized Google account (${allowedEmail}).` })
  }

  startCmsSession(event)
  setHeader(event, 'Cache-Control', 'no-store')
  return sendRedirect(event, '/cubeacademy/studio?view=cms', 303)
})
