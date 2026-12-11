import { createHmac, createHash, timingSafeEqual } from 'node:crypto'
import { BlobPreconditionFailedError, get, list, put } from '@vercel/blob'
import type { H3Event } from 'h3'
import { getCookie, getRequestHeader, getRequestURL, setCookie, deleteCookie, createError } from 'h3'
import referenceCases from '../../app/data/reference-cases.json'
import keyholeCases from '../../app/data/keyhole-cases.json'
import zbllCases from '../../app/data/zbll-cases.json'
import type { CmsContent, GuideId } from '../../shared/cms'

const path = 'cubeflow/cms-v1.json'
const cookieName = 'cubeflow-cms'
const sessionSeconds = 60 * 60
const validIds = new Set([...referenceCases, ...keyholeCases, ...zbllCases].map(item => item.id))
const emptyCmsContent = (): CmsContent => ({ version: 1, pdfAccess: 'locked', pdfs: {}, cases: {} })
const blobToken = () => process.env.BLOB_READ_WRITE_TOKEN
const cleanSecret = (value: string | undefined) => (value || '').replace(/^\uFEFF/, '').trim().replace(/^(["'])(.*)\1$/, '$2')

export function cmsConfigured() {
  return !!cleanSecret(process.env.CMS_PASSWORD_HASH) && !!(process.env.BLOB_READ_WRITE_TOKEN || (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN))
}

export function googleCmsConfigured() {
  return !!cleanSecret(process.env.GOOGLE_CLIENT_ID) && !!cleanSecret(process.env.GOOGLE_CLIENT_SECRET)
}

export function validRequestOrigin(event: H3Event) {
  const origin = getRequestHeader(event, 'origin')
  if (!origin) return true
  const request = getRequestURL(event)
  if (origin === request.origin) return true
  try {
    const supplied = new URL(origin)
    const loopback = new Set(['localhost', '127.0.0.1', '[::1]'])
    return supplied.protocol === request.protocol && supplied.port === request.port &&
      loopback.has(supplied.hostname) && loopback.has(request.hostname)
  } catch { return false }
}

function equalHex(a: string, b: string) {
  if (!/^[a-f\d]{64}$/i.test(a) || !/^[a-f\d]{64}$/i.test(b)) return false
  return timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'))
}

export function passwordMatches(password: unknown) {
  if (typeof password !== 'string' || password.length > 300) return false
  const normalized = password.replace(/^\uFEFF/, '').trim()
  return equalHex(createHash('sha256').update(normalized).digest('hex'), cleanSecret(process.env.CMS_PASSWORD_HASH))
}

function signature(expires: string) {
  return createHmac('sha256', cleanSecret(process.env.CMS_PASSWORD_HASH)).update(`cubeflow:${expires}`).digest('hex')
}

export function cmsAuthenticated(event: H3Event) {
  if (!cmsConfigured()) return false
  const token = getCookie(event, cookieName) || ''
  const [expires, mac] = token.split('.')
  if (!expires || !mac || !/^\d{10,13}$/.test(expires) || Number(expires) <= Date.now()) return false
  return equalHex(mac, signature(expires))
}

export function requireCmsEditor(event: H3Event) {
  if (!cmsConfigured()) throw createError({ statusCode: 503, statusMessage: 'Cloud CMS is not configured.' })
  if (!cmsAuthenticated(event)) throw createError({ statusCode: 401, statusMessage: 'Sign in to publish changes.' })
  if (!validRequestOrigin(event)) throw createError({ statusCode: 403, statusMessage: 'Invalid request origin.' })
}

export function startCmsSession(event: H3Event) {
  const expires = String(Date.now() + sessionSeconds * 1000)
  setCookie(event, cookieName, `${expires}.${signature(expires)}`, {
    httpOnly: true, sameSite: 'strict', secure: getRequestURL(event).protocol === 'https:',
    path: '/', maxAge: sessionSeconds
  })
}

export function endCmsSession(event: H3Event) {
  deleteCookie(event, cookieName, { path: '/' })
}

function validPdfUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 2048) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password
  } catch { return false }
}

function validAlgorithm(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 2000) return false
  // Development mode: CMS may store arbitrary study notation for the editor.
  return true
}

function validVideoUrl(value: unknown) {
  if (typeof value !== 'string' || value.length > 2048) return false
  if (!value) return true
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password) return false
    const host = url.hostname.replace(/^www\./, '')
    if (!['youtube.com', 'youtu.be', 'youtube-nocookie.com', 'm.youtube.com'].includes(host)) return false
    const id = host === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})$/)?.[1]
    return !!((id && /^[\w-]{11}$/.test(id)) || /^[\w-]{10,80}$/.test(url.searchParams.get('list') || ''))
  } catch { return false }
}

function validDiagram(value: any) {
  const sticker = (id: unknown) => typeof id === 'string' && /^[URFDLB][0-8]$/.test(id)
  return !!value && typeof value === 'object' &&
    ['U', 'R', 'F', 'D', 'L', 'B'].every(face => Array.isArray(value.faces?.[face]) && value.faces[face].length === 9 && value.faces[face].every((color: unknown) => typeof color === 'string' && /^[URFDLB_]$/.test(color))) &&
    Number.isInteger(value.rotation) && value.rotation >= 0 && value.rotation < 4 &&
    typeof value.labels === 'boolean' && typeof value.focus === 'boolean' &&
    (value.style === undefined || value.style === 'guide') &&
    (value.focusPair === undefined || ['FR', 'FL', 'BR', 'BL'].includes(value.focusPair)) &&
    (value.view === undefined || (value.view && Number.isFinite(value.view.yaw) && Number.isFinite(value.view.pitch) && Math.abs(value.view.pitch) <= 75)) &&
    (value.muted === undefined || (Array.isArray(value.muted) && value.muted.length <= 54 && value.muted.every(sticker))) &&
    Array.isArray(value.arrows) && value.arrows.length <= 100 && value.arrows.every((arrow: any) => arrow && sticker(arrow.from) && sticker(arrow.to) && /^#[\da-f]{6}$/i.test(arrow.color) && Number.isFinite(arrow.bend) && typeof arrow.double === 'boolean') &&
    value.palette && typeof value.palette === 'object' && !Array.isArray(value.palette) && Object.keys(value.palette).length <= 12 && Object.values(value.palette).every(color => typeof color === 'string' && /^#[\da-f]{6}$/i.test(color))
}

function validStudyBoxes(value: unknown) {
  if (!Array.isArray(value) || value.length > 40) return false
  const ids = new Set(value.map(box => box?.id))
  return ids.size === value.length && value.every(box => box && typeof box.id === 'string' && box.id.length <= 100 && ['fingertrick', 'tip', 'recognition', 'warning'].includes(box.kind) && typeof box.title === 'string' && box.title.length <= 150 && typeof box.body === 'string' && box.body.length <= 6000 && typeof box.moves === 'string' && box.moves.length <= 2000)
}

function validMarkings(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length > 400) return false
  return Object.entries(value).every(([key, marks]) => {
    if (key.length > 2000 || !Array.isArray(marks) || marks.length > 100) return false
    const length = key.replace(/[()[\]]/g, ' ').trim().split(/\s+/).length
    let end = 0
    return [...marks].sort((a, b) => a.start - b.start).every(mark => {
      const ok = mark && Number.isInteger(mark.start) && Number.isInteger(mark.end) && mark.start >= end && mark.end > mark.start && mark.end <= length && ['trigger', 'setup', 'insert', 'rotation', 'fingertrick'].includes(mark.kind) && typeof mark.label === 'string' && mark.label.length <= 80 && typeof mark.note === 'string' && mark.note.length <= 1000 && typeof mark.emphasis === 'boolean' && typeof mark.regrip === 'boolean'
      if (ok) end = mark.end
      return ok
    })
  })
}

function validCaseExtras(value: any) {
  return (value.auf === undefined || (typeof value.auf === 'string' && /^(U|U2|U')?$/.test(value.auf))) &&
    (value.setup === undefined || value.setup === '' || validAlgorithm(value.setup)) &&
    (value.solutions === undefined || (Array.isArray(value.solutions) && value.solutions.length <= 100 && value.solutions.every((solution: any) => solution && ['FR', 'FL', 'BR', 'BL'].includes(solution.slot) && validAlgorithm(solution.algorithm) && typeof solution.verified === 'boolean' && (solution.condition === undefined || typeof solution.condition === 'string' && solution.condition.length <= 2000)))) &&
    (value.markings === undefined || validMarkings(value.markings)) &&
    (value.studyBoxes === undefined || validStudyBoxes(value.studyBoxes))
}

function validCase(value: any): boolean {
  return !!value && typeof value === 'object' && validDiagram(value.diagram) &&
    validAlgorithm(value.algorithm) &&
    typeof value.notes === 'string' && value.notes.length <= 12000 &&
    typeof value.tutorial === 'string' && value.tutorial.length <= 12000 &&
    validVideoUrl(value.videoUrl) && validCaseExtras(value)
}

export function validCmsContent(value: any): value is CmsContent {
  if (!value || value.version !== 1 || !value.pdfs || !value.cases ||
      typeof value.pdfs !== 'object' || Array.isArray(value.pdfs) ||
      typeof value.cases !== 'object' || Array.isArray(value.cases)) return false
  if (value.pdfAccess !== undefined && !['locked', 'unlocked'].includes(value.pdfAccess)) return false
  if (Object.entries(value.pdfs).some(([key, url]) => !['f2l', 'oll', 'pll', 'zbll'].includes(key) || !validPdfUrl(url))) return false
  const entries = Object.entries(value.cases)
  return entries.length <= validIds.size && entries.every(([id, edit]) => validIds.has(id) && validCase(edit))
}

export async function readCms(): Promise<{ content: CmsContent; revision: string | null }> {
  if (!cmsConfigured()) return { content: emptyCmsContent(), revision: null }
  let result
  try { result = await get(path, { access: 'private', useCache: false, token: blobToken() }) }
  catch (error) {
    if (!(error instanceof Error) || !error.message.includes('403 Forbidden')) throw error
    const found = await list({ prefix: path, limit: 1, token: blobToken() })
    if (found.blobs.some(blob => blob.pathname === path)) throw error
    return { content: emptyCmsContent(), revision: null }
  }
  if (!result?.stream) return { content: emptyCmsContent(), revision: null }
  const content = await new Response(result.stream).json()
  if (!validCmsContent(content)) throw createError({ statusCode: 500, statusMessage: 'Stored CMS content is invalid.' })
  content.pdfAccess ||= 'locked'
  return { content, revision: result.blob.etag.replace(/^W\//, '') }
}

export async function publicPdfsUnlocked() {
  return (await readCms()).content.pdfAccess === 'unlocked'
}

export async function requirePdfAccess(event: H3Event) {
  if (!cmsAuthenticated(event) && !await publicPdfsUnlocked()) {
    throw createError({ statusCode: 401, statusMessage: 'PDFs are locked. Enter the editor code to unlock them.' })
  }
}

export async function writeCms(content: CmsContent, revision: string | null) {
  const current = await readCms()
  if (current.revision !== revision) throw createError({ statusCode: 409, statusMessage: 'The CMS changed elsewhere. Refresh before publishing.' })
  try {
    const result = await put(path, JSON.stringify(content), {
      access: 'private', contentType: 'application/json', allowOverwrite: true,
      token: blobToken(),
      ...(current.revision ? { ifMatch: current.revision } : {})
    })
    return result.etag
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw createError({ statusCode: 409, statusMessage: 'The CMS changed elsewhere. Refresh before publishing.' })
    throw error
  }
}

export function sourceUrl(content: CmsContent, guide: GuideId, fallback: string) {
  return content.pdfs[guide] || fallback
}
