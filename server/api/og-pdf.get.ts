import { requirePdfAccess } from '../utils/cms'
import { originalPdf } from '../utils/original-pdf'

export default defineEventHandler(async event => {
  await requirePdfAccess(event)
  const range = getRequestHeader(event, 'range')
  const blob = await originalPdf(range)
  const contentRange = blob.headers.get('content-range')
  const headers: Record<string, string> = {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `${getQuery(event).download === '1' ? 'attachment' : 'inline'}; filename="cubeflow-original-guides.pdf"`,
    'Cache-Control': 'private, no-store',
    'Vary': 'Cookie',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
    'Accept-Ranges': 'bytes',
  }
  const length = blob.headers.get('content-length')
  if (length) headers['Content-Length'] = length
  if (contentRange) headers['Content-Range'] = contentRange
  return new Response(blob.stream, { status: contentRange ? 206 : 200, headers })
})
