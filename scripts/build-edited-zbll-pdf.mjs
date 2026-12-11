import fs from 'node:fs'
import { PDFDocument, StandardFonts } from 'pdf-lib'
import { appendZbllPages } from '../server/utils/zbll-pdf.js'

const source = 'output/pdf/cubeflow-print-originals.pdf'
const target = 'output/pdf/cubeflow-edited-zbll.pdf'
const pdf = await PDFDocument.load(fs.readFileSync(source))
const originalPages = pdf.getPageCount()
const regular = await pdf.embedFont(StandardFonts.Helvetica)
const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
const zbllPages = await appendZbllPages(pdf, regular, bold)
pdf.setTitle('CubeFlow F2L, OLL, PLL and ZBLL - Edited Print PDF')
fs.writeFileSync(target, await pdf.save())
console.log(JSON.stringify({ target, originalPages, zbllPages, totalPages: pdf.getPageCount(), bytes: fs.statSync(target).size }))
