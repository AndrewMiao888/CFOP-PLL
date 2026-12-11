import { cmsAuthenticated, cmsConfigured, googleCmsConfigured, passwordMatches, publicPdfsUnlocked, startCmsSession } from './cms'
import type { H3Event } from 'h3'
import { withAppBase } from '../../shared/app-path'

type PdfKind = 'edited' | 'original'

const css = `
  :root{color-scheme:light;font-family:Inter,system-ui,sans-serif}
  *{box-sizing:border-box}body{margin:0;background:#f5f6fb;color:#151b2e}
  header{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem 1.5rem;background:#111522;color:white}
  h1{font-size:1.2rem;margin:0}p{line-height:1.5}
  a{color:inherit}nav{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap}
  nav a{display:inline-block;padding:.6rem .85rem;border:1px solid #7c86a0;border-radius:.55rem;text-decoration:none;font-size:.85rem}
  nav a.active{background:#6556d9;border-color:#6556d9}
  main{max-width:900px;margin:3rem auto;padding:0 1.25rem}
  .card{background:white;border:1px solid #dce1ed;border-radius:1rem;padding:1.5rem;box-shadow:0 8px 24px #1b24400b}
  label{display:block;font-weight:600;margin:1.2rem 0 .4rem}input{width:100%;padding:.85rem;border:1px solid #b9c2d6;border-radius:.6rem;font:inherit}
  button{margin-top:1rem;padding:.8rem 1.2rem;border:0;border-radius:.6rem;background:#6556d9;color:white;font:inherit;font-weight:700;cursor:pointer}
  .error{color:#a52638;font-weight:600}.viewer{height:calc(100vh - 142px);min-height:540px;width:100%;border:0;background:#2e2e2e}
  .intro{margin:.8rem 1.5rem;color:#46506a}
  @media(max-width:700px){header{align-items:flex-start;flex-direction:column}.viewer{height:calc(100vh - 230px)}main{margin:1.5rem auto}}
`

export async function pdfPage(event: H3Event, kind: PdfKind) {
  const signedIn = cmsAuthenticated(event)
  const publicUnlocked = await publicPdfsUnlocked()
  const canView = signedIn || publicUnlocked
  const appPath = (path: string) => withAppBase(path, useRuntimeConfig(event).app.baseURL)
  const original = kind === 'original'
  const route = original ? '/og-pdf' : '/print-pdf'
  const api = original ? '/api/og-pdf' : '/api/print-pdf'
  const title = original ? 'Original merged F2L + OLL + PLL PDF' : 'Edited F2L + OLL + PLL + ZBLL print PDF'
  const error = getQuery(event).error === '1'
  const body = canView
    ? `<header><h1>${title}</h1><nav><a href="${appPath('/studio#published-pdfs')}">Cube Academy clone</a><a href="${appPath('/print-pdf')}"${original ? '' : ' class="active"'}>Edited PDF</a><a href="${appPath('/og-pdf')}"${original ? ' class="active"' : ''}>Original PDF</a><a href="${appPath(`${api}?download=1`)}">Download</a></nav></header>
       <p class="intro">${original ? 'Unchanged 27-page merged original.' : 'Original 27-page layout with current CMS case edits, followed by all 472 SpeedCubeDB ZBLL cases and their listed algorithms. Reload after publishing an edit.'}${publicUnlocked ? ' Public access is currently unlocked.' : ' Editor-code access is active for this browser.'}</p>
       <iframe class="viewer" src="${appPath(api)}" title="${title}" allow="fullscreen"></iframe>`
    : `<main><div class="card"><h1>${title}</h1>
       <p>This PDF is locked across devices. Sign in with the authorized Google account or editor code to view it.</p>
       ${googleCmsConfigured() ? `<p><a href="${appPath('/api/cms/google')}">Sign in with Google</a></p>` : ''}
       ${error ? '<p class="error" role="alert">Incorrect Cubeflow code. Try again.</p>' : ''}
       <form action="${appPath(route)}" method="post"><label for="password">Editor code</label>
       <input id="password" name="password" type="password" autocomplete="current-password" required autofocus />
       <button type="submit">Unlock PDF</button></form></div></main>`
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${title} - CubeFlow</title><style>${css}</style></head><body>${body}</body></html>`, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'private, no-store', 'Vary': 'Cookie', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' },
  })
}

export async function pdfSignIn(event: H3Event, route: '/print-pdf' | '/og-pdf') {
  if (!cmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Cubeflow access is not configured.' })
  const origin = getRequestHeader(event, 'origin')
  if (origin && origin !== getRequestURL(event).origin) throw createError({ statusCode: 403, statusMessage: 'Invalid request origin.' })
  const body = await readBody(event)
  const returnPath = withAppBase(route, useRuntimeConfig(event).app.baseURL)
  if (!passwordMatches(body?.password)) return sendRedirect(event, `${returnPath}?error=1`, 303)
  startCmsSession(event)
  return sendRedirect(event, returnPath, 303)
}
