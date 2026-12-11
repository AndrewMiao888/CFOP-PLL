import { rgb } from 'pdf-lib'
import cases from '../../app/data/zbll-cases.json' with { type: 'json' }
import cube from '../../app/lib/cube-model.js'
import { diagramCells } from '../../app/lib/diagram.js'

const familyNames = ['T', 'U', 'L', 'Pi', 'Sune', 'Anti-Sune', 'H']
const colors = {
  U: '#f8d45a', R: '#f5a35e', F: '#52b88c',
  D: '#f3f3ed', L: '#ed6b60', B: '#6486db',
}
const ink = rgb(.12, .15, .22)
const muted = rgb(.38, .42, .51)
const purple = rgb(.36, .28, .68)
const border = rgb(.85, .88, .93)
const card = rgb(.98, .985, .995)

function color(hex) {
  return rgb(...[1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255))
}

function wrap(value, font, size, width) {
  const lines = []
  let line = ''
  for (const word of value.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if (line && font.widthOfTextAtSize(next, size) > width) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

function cardLayout(item, mono, edit) {
  const algorithms = [edit?.algorithm || item.algorithm, ...item.alternatives].map((algorithm, index) => ({
    label: index ? `ALT ${index}` : 'PRIMARY',
    lines: wrap(algorithm, mono, 8.3, 376),
  }))
  const height = Math.max(149, 54 + algorithms.reduce((sum, entry) => sum + 10 + entry.lines.length * 10.5 + 4, 0) + 21)
  return { algorithms, height }
}

function drawDiagram(page, item, top, edit) {
  const faces = edit?.diagram?.faces || cube.facelets(cube.normalize(cube.apply(cube.solved(), item.setup)))
  const palette = { ...colors, ...edit?.diagram?.palette }
  page.drawRectangle({ x: 46, y: top - 129, width: 91, height: 96, color: rgb(.08, .1, .16), opacity: .08 })
  page.drawRectangle({ x: 39, y: top - 122, width: 91, height: 96, color: rgb(1, 1, 1), borderColor: rgb(.78, .82, .9), borderWidth: .6 })
  const scale = .72
  const x = 45
  for (const cell of diagramCells(faces, 0, false, false)) {
    page.drawRectangle({
      x: x + cell.x * scale,
      y: top - 13 - (cell.y + cell.h) * scale,
      width: cell.w * scale,
      height: cell.h * scale,
      color: color(palette[cell.color] || '#364258'),
      borderColor: ink,
      borderWidth: .45,
    })
  }
}

function drawCard(page, item, layout, top, regular, bold, mono, edit) {
  const { height, algorithms } = layout
  page.drawRectangle({ x: 39, y: top - height, width: 517, height, color: card, borderColor: border, borderWidth: .7 })
  page.drawRectangle({ x: 39, y: top - height, width: 6, height, color: purple })
  drawDiagram(page, item, top, edit)
  page.drawText('GREEN FRONT', { x: 71, y: top - 133, size: 6.6, font: bold, color: muted })
  const x = 165
  page.drawText(`ZBLL ${item.family} ${item.number}`, { x, y: top - 21, size: 12, font: bold, color: ink })
  if (edit) page.drawText('CMS EDITED', { x: 385, y: top - 21, size: 7.5, font: bold, color: rgb(.16, .5, .36) })
  page.drawText(item.subgroup, { x: 468, y: top - 21, size: 9, font: bold, color: purple })
  let y = top - 38
  for (const entry of algorithms) {
    page.drawText(entry.label, { x, y, size: 7.5, font: bold, color: purple })
    y -= 11
    for (const line of entry.lines) {
      page.drawText(line, { x, y, size: 8.3, font: mono, color: ink })
      y -= 10.5
    }
    y -= 4
  }
  page.drawText(item.source.replace('https://', ''), { x, y: top - height + 12, size: 7, font: regular, color: muted })
}

function newPage(pdf, family, familyPage, regular, bold) {
  const page = pdf.addPage([595, 842])
  page.drawRectangle({ x: 0, y: 784, width: 595, height: 58, color: rgb(.08, .1, .16) })
  page.drawText(`ZBLL / ${family}`, { x: 39, y: 812, size: 18, font: bold, color: rgb(1, 1, 1) })
  page.drawText('SpeedCubeDB case setups, algorithms and top-view diagrams', { x: 39, y: 795, size: 8.5, font: regular, color: rgb(.78, .81, .89) })
  page.drawLine({ start: { x: 39, y: 41 }, end: { x: 556, y: 41 }, thickness: .6, color: border })
  page.drawText('speedcubedb.com/a/3x3/ZBLL', { x: 39, y: 27, size: 8, font: regular, color: muted })
  page.drawText(`${family} / ${familyPage}`, { x: 497, y: 27, size: 8, font: regular, color: muted })
  return page
}

export async function appendZbllPages(pdf, regular, bold, edits = {}) {
  const mono = await pdf.embedFont('Courier')
  const start = pdf.getPageCount()
  for (const family of familyNames) {
    const familyCases = cases.filter(item => item.family === family)
    let familyPage = 1
    let page = newPage(pdf, family, familyPage, regular, bold)
    let top = 770
    for (const item of familyCases) {
      const edit = edits[item.id]
      const layout = cardLayout(item, mono, edit)
      if (top - layout.height < 56) {
        page = newPage(pdf, family, ++familyPage, regular, bold)
        top = 770
      }
      drawCard(page, item, layout, top, regular, bold, mono, edit)
      top -= layout.height + 7
    }
  }
  return pdf.getPageCount() - start
}
