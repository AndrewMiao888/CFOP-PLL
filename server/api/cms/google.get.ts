import { randomBytes, createHash } from 'node:crypto'
import { getRequestURL, setCookie, createError, sendRedirect } from 'h3'
import { cmsConfigured, googleCmsConfigured } from '../../utils/cms'

const stateCookie = 'cubeflow-cms-google'
const callbackUrl = process.env.GOOGLE_REDIRECT_URI?.trim() || 'https://cubeflow3d.vercel.app/cubeacademy/api/cms/google/callback'

export default defineEventHandler((event) => {
  if (!cmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Cloud CMS is not configured.' })
  if (!googleCmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Google sign-in needs OAuth credentials.' })

  const state = randomBytes(32).toString('base64url')
  const verifier = randomBytes(48).toString('base64url')
  const challenge = createHash('sha256').update(verifier).digest('base64url')
  const requestUrl = getRequestURL(event)
  setCookie(event, stateCookie, `${state}.${verifier}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: requestUrl.protocol === 'https:',
    path: '/cubeacademy/api/cms/google',
    maxAge: 600,
  })

  const authorizationUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  authorizationUrl.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
    redirect_uri: callbackUrl,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  }).toString()

  setHeader(event, 'Cache-Control', 'no-store')
  return sendRedirect(event, authorizationUrl.toString(), 302)
})
