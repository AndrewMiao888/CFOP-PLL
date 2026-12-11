import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib'
import { jsPDF } from 'jspdf'
import referenceCases from '../../app/data/reference-cases.json'
import keyholeCases from '../../app/data/keyhole-cases.json'
import placements from '../../app/data/pdf-case-placements.json'
import { drawDiagram } from '../../app/utils/pdf'
import { appendZbllPages } from './zbll-pdf.js'
import type { CubeCase } from '../../app/utils/case-data'
import type { CasePersonalization } from '../../app/utils/diagram'
import type { CmsContent } from '../../shared/cms'

type Placement = {
  page: number
  kind: 'f2l' | 'oll' | 'pll'
  x?: number
  top?: number
  bottom?: number
  algorithmTop?: number
  algorithmBottom?: number
  algorithm?: number[]
  diagram: number[]
}

const caseById = new Map((([...referenceCases, ...keyholeCases]) as CubeCase[]).map(item => [item.id, item]))
const positions = placements as Record<string, Placement>
const ink = rgb(.12, .15, .22)
const muted = rgb(.35, .4, .52)
const purple = rgb(.36, .28, .68)

function plain(value: string) {
  return value.replace(/[\u2018\u2019\u2032]/g, "'").replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-').replace(/[\u2022\u00b7]/g, ' / ')
    .replace(/[^\x20-\x7e\n]/g, '?')
}

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = []
  for (const paragraph of plain(text).split('\n')) {
    let line = ''
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word
      if (line && font.widthOfTextAtSize(candidate, size) > width) { lines.push(line); line = word }
      else line = candidate
    }
    lines.push(line)
  }
  return lines
}

function cover(page: PDFPage, x: number, top: number, width: number, height: number) {
  page.drawRectangle({ x, y: page.getHeight() - top - height, width, height, color: rgb(1, 1, 1) })
}

function drawFitted(page: PDFPage, text: string, font: PDFFont, box: { x: number; top: number; width: number; height: number }, maxSize: number, minSize: number, color = ink) {
  let size = maxSize
  let lines = wrap(text, font, size, box.width)
  while (size > minSize && lines.length * (size + 3) > box.height) {
    size -= .5
    lines = wrap(text, font, size, box.width)
  }
  const capacity = Math.max(1, Math.floor(box.height / (size + 3)))
  const visible = lines.slice(0, capacity)
  if (visible.length < lines.length) visible[visible.length - 1] = 'See CMS appendix'
  visible.forEach((line, index) => {
    page.drawText(line, { x: box.x, y: page.getHeight() - box.top - size - index * (size + 3), size, font, color })
  })
}

async function replaceDiagram(pdf: PDFDocument, page: PDFPage, placement: Placement, item: CubeCase, edit: CasePersonalization) {
  if (JSON.stringify(edit.diagram) === JSON.stringify(item.diagram)) return
  const [x0, y0, x1, y1] = placement.diagram
  const width = x1! - x0!, height = y1! - y0!
  const overlay = new jsPDF({ unit: 'pt', format: [width, height], orientation: width >= height ? 'landscape' : 'portrait' })
  overlay.setFillColor(255, 255, 255)
  overlay.rect(0, 0, width, height, 'F')
  const size = Math.min(width, height) * (item.set === 'F2L' ? 1.08 : .98)
  drawDiagram(overlay, edit.diagram, item.set, {}, (width - size) / 2, (height - size) / 2, size)
  const [embedded] = await pdf.embedPdf(new Uint8Array(overlay.output('arraybuffer')))
  page.drawPage(embedded!, { x: x0, y: page.getHeight() - y1!, width, height })
}

function replaceAlgorithm(page: PDFPage, placement: Placement, item: CubeCase, edit: CasePersonalization, regular: PDFFont, bold: PDFFont) {
  const changedSolutions = JSON.stringify(edit.solutions || []) !== JSON.stringify(item.reference?.solutions || [])
  if (placement.kind === 'f2l') {
    const x = placement.x!, top = placement.top!, bottom = placement.bottom!
    if (edit.setup && edit.setup !== item.reference?.setup) {
      cover(page, x + 5, top + 5, 495, 39)
      drawFitted(page, `${item.name}   ${edit.setup}`, bold, { x: x + 12, top: top + 9, width: 480, height: 31 }, 21, 15)
    }
    if (edit.algorithm === item.algorithm && !changedSolutions) return
    const bodyTop = top + 56
    cover(page, x + 132, bodyTop, 370, bottom - bodyTop)
    const solutions = edit.solutions || item.reference?.solutions || []
    const lines = [`PRIMARY: ${edit.algorithm}`, ...solutions.map(solution => `${solution.slot}: ${solution.algorithm}${solution.condition ? ` (${solution.condition})` : ''}`)]
    drawFitted(page, lines.join('\n'), regular, { x: x + 138, top: bodyTop + 6, width: 354, height: bottom - bodyTop - 12 }, 18, 12)
    return
  }

  if (edit.algorithm === item.algorithm) return
  if (placement.kind === 'oll') {
    const x = placement.x!, top = placement.algorithmTop!, bottom = placement.algorithmBottom!
    const width = x < 300 ? 145 : 143
    cover(page, x - 1, top - 2, width, bottom - top + 5)
    drawFitted(page, edit.algorithm, regular, { x, top, width: width - 3, height: bottom - top + 2 }, 10.5, 7.5)
  } else {
    const [x, top] = placement.algorithm!
    cover(page, x! - 1, top! - 2, 320, 18)
    drawFitted(page, edit.algorithm, regular, { x: x!, top: top!, width: 315, height: 16 }, 10.5, 7)
  }
}

function appendEdits(pdf: PDFDocument, entries: { item: CubeCase; edit: CasePersonalization }[], regular: PDFFont, bold: PDFFont) {
  let page: PDFPage | undefined
  let y = 0
  const nextPage = () => {
    page = pdf.addPage([595, 842])
    page.drawRectangle({ x: 0, y: 794, width: 595, height: 48, color: rgb(.08, .1, .16) })
    page.drawText('CUBEFLOW / CMS EDIT DETAILS', { x: 44, y: 812, size: 15, font: bold, color: rgb(1, 1, 1) })
    y = 770
  }
  const line = (text: string, strong = false) => {
    const font = strong ? bold : regular
    const size = strong ? 11 : 9
    const parts = wrap(text, font, size, 505)
    for (const part of parts) {
      if (y < 57) nextPage()
      page!.drawText(part, { x: 45, y, size, font, color: strong ? purple : ink })
      y -= strong ? 16 : 13
    }
    y -= 3
  }
  for (const { item, edit } of entries) {
    if (!page || y < 150) nextPage()
    const sourcePage = positions[item.id]?.page
    line(`${item.set} ${item.number ?? ''} / ${item.name}${sourcePage === undefined ? ' / Additional CMS case' : ` / Original page ${sourcePage + 1}`}`, true)
    line(`Algorithm: ${edit.algorithm}`)
    if (edit.auf) line(`AUF: ${edit.auf}`)
    if (edit.setup) line(`Setup: ${edit.setup}`)
    for (const solution of edit.solutions || []) line(`${solution.slot}: ${solution.algorithm}${solution.condition ? ` (${solution.condition})` : ''}`)
    if (edit.tutorial) line(`Tutorial: ${edit.tutorial}`)
    if (edit.notes) line(`Notes: ${edit.notes}`)
    if (edit.videoUrl) line(`Video: ${edit.videoUrl}`)
    for (const box of edit.studyBoxes || []) line(`${box.title}: ${box.body}${box.moves ? ` / ${box.moves}` : ''}`)
    for (const marks of Object.values(edit.markings || {})) for (const mark of marks) if (mark.label || mark.note) line(`${mark.label}: ${mark.note}`)
    y -= 12
  }
}

export async function editedPdfBytes(original: Uint8Array, content: CmsContent) {
  const pdf = await PDFDocument.load(original)
  const regular = await pdf.embedFont(StandardFonts.Helvetica)
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold)
  const entries: { item: CubeCase; edit: CasePersonalization }[] = []
  for (const [id, edit] of Object.entries(content.cases)) {
    const item = caseById.get(id)
    const placement = positions[id]
    if (!item) continue
    if (placement) {
      const page = pdf.getPage(placement.page)
      replaceAlgorithm(page, placement, item, edit, regular, bold)
      await replaceDiagram(pdf, page, placement, item, edit)
    }
    entries.push({ item, edit })
  }
  if (entries.length) appendEdits(pdf, entries, regular, bold)
  await appendZbllPages(pdf, regular, bold, content.cases)
  pdf.setTitle('CubeFlow F2L, OLL, PLL and ZBLL - CMS Edited Print PDF')
  return pdf.save()
}
