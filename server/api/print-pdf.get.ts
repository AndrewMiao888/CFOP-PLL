import { readCms, requirePdfAccess } from '../utils/cms'
import { originalPdfBytes } from '../utils/original-pdf'
import { editedPdfBytes } from '../utils/edited-pdf'

function byteRange(value: string | undefined, length: number) {
  if (!value?.startsWith('bytes=') || length === 0) return null
  const range = value.slice(6).split(',')[0]?.trim()
  if (!range || !range.includes('-')) return null
  const [rawStart, rawEnd] = range.split('-', 2)
  const suffix = rawStart === '' ? Number(rawEnd) : NaN
  if (Number.isInteger(suffix)) {
    if (suffix <= 0) return null
    return { start: Math.max(0, length - suffix), end: length - 1 }
  }
  const start = Number(rawStart)
  if (!Number.isInteger(start) || start < 0 || start >= length) return { unsatisfiable: true as const }
  const end = rawEnd === '' ? length - 1 : Number(rawEnd)
  if (!Number.isInteger(end) || end < start) return null
  return { start, end: Math.min(end, length - 1) }
}

export default defineEventHandler(async event => {
  await requirePdfAccess(event)
  const [{ content }, original] = await Promise.all([readCms(), originalPdfBytes()])
  const pdf = await editedPdfBytes(original, content)
  const range = byteRange(getRequestHeader(event, 'range'), pdf.length)
  const headers: Record<string, string> = {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `${getQuery(event).download === '1' ? 'attachment' : 'inline'}; filename="cubeflow-edited-guides.pdf"`,
    'Cache-Control': 'private, no-store',
    'Vary': 'Cookie',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Accept-Ranges': 'bytes',
  }
  if (range?.unsatisfiable) {
    headers['Content-Range'] = `bytes */${pdf.length}`
    headers['Content-Length'] = '0'
    return new Response(null, { status: 416, headers })
  }
  if (range) {
    const body = pdf.subarray(range.start, range.end + 1)
    headers['Content-Range'] = `bytes ${range.start}-${range.end}/${pdf.length}`
    headers['Content-Length'] = String(body.length)
    return new Response(Buffer.from(body), { status: 206, headers })
  }
  headers['Content-Length'] = String(pdf.length)
  return new Response(Buffer.from(pdf), { headers })
})
