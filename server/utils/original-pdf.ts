import { get } from '@vercel/blob'

const pathname = 'cubeflow/print-originals.pdf'

export async function originalPdf(range?: string) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw createError({ statusCode: 503, statusMessage: 'Private PDF storage is not configured.' })
  const blob = await get(pathname, {
    access: 'private',
    useCache: false,
    token: process.env.BLOB_READ_WRITE_TOKEN,
    ...(range ? { headers: { Range: range } } : {}),
  })
  if (!blob?.stream) throw createError({ statusCode: 404, statusMessage: 'The original merged PDF is unavailable.' })
  return blob
}

export async function originalPdfBytes() {
  const blob = await originalPdf()
  return new Uint8Array(await new Response(blob.stream).arrayBuffer())
}
