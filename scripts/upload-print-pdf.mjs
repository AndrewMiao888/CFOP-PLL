import { readFile } from 'node:fs/promises'
import { put } from '@vercel/blob'

const token = process.env.BLOB_READ_WRITE_TOKEN
if (!token) throw new Error('BLOB_READ_WRITE_TOKEN is required')

const pdf = await readFile('output/pdf/cubeflow-print-originals.pdf')
if (!pdf.subarray(0, 5).equals(Buffer.from('%PDF-'))) throw new Error('The merged file is not a PDF')

const result = await put('cubeflow/print-originals.pdf', pdf, {
  access: 'private',
  allowOverwrite: true,
  contentType: 'application/pdf',
  token,
})
console.log(`Uploaded private merged PDF (${pdf.length} bytes, revision ${result.etag})`)
