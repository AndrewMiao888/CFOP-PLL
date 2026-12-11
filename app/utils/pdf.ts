import { builtInCases, type CubeCase } from './case-data'
import type { GuideId } from '~/data/guide-index'
import type { Lesson } from '~/data/lessons'
import type { CasePersonalization, DiagramData } from './diagram'
import { colorFor, diagramCells, caseDiagram, stickerLabelColor } from './diagram'
import { cubeModel, stickerColors } from './cube'
import type { Facelets } from './cube'
// @ts-ignore Shared 3D geometry.
import { cubePolygons } from '~/lib/cube-3d.js'
import { videoForLesson } from './videos'
import { caseStudyBoxes } from '~/data/study-boxes'
// @ts-ignore Shared functional notation renderer.
import { algorithmKey, annotatedText } from '~/lib/algorithm-markings.js'

const pdfText = (value: string) => value.replace(/[′‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/×/g, 'x')

function header(doc: any, title: string, subtitle: string) {
  doc.setFillColor(18, 22, 35)
  doc.rect(0, 0, 210, 35, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(19)
  doc.text(title, 16, 17)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(196, 204, 224)
  doc.text(pdfText(subtitle), 16, 25)
  doc.setTextColor(29, 34, 48)
}

function footer(doc: any, page: number) {
  doc.setDrawColor(225, 228, 235)
  doc.line(16, 283, 194, 283)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(125, 134, 150)
  doc.text('CUBEFLOW  /  Made for your next solve', 16, 289)
  doc.text(String(page).padStart(2, '0'), 194, 289, { align: 'right' })
}

function pageBreak(doc: any, y: number, required: number, title: string, subtitle: string, page: { value: number }) {
  if (y + required <= 275) return y
  footer(doc, page.value)
  doc.addPage()
  page.value++
  header(doc, title, subtitle)
  return 45
}

async function buildCasesPdf(cases: CubeCase[], preferred: Record<string, string>, edits: Record<string, CasePersonalization>, palettes: Record<string, Record<string, string>>, publishedGuide?: GuideId) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const page = { value: 1 }
  const title = publishedGuide ? `${publishedGuide.toUpperCase()} published guide` : 'Your algorithm book'
  const subtitle = publishedGuide ? `${cases.length} cases  /  Published CubeFlow algorithms, diagrams and notes` : `${cases.length} cases  /  F2L, OLL, PLL and your collection`
  header(doc, title, subtitle)
  let y = 47
  let lastGroup = ''
  for (const item of cases) {
    if (publishedGuide && item.group !== lastGroup) {
      y = pageBreak(doc, y, 14, title, subtitle, page)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(12)
      doc.setTextColor(104, 83, 185)
      doc.text(pdfText(item.group), 16, y)
      y += 10
      lastGroup = item.group
    }
    const auf = edits[item.id]?.auf ?? (preferred[item.id] && preferred[item.id] !== item.algorithm ? '' : item.reference?.auf)
    const rawAlgorithm = preferred[item.id] || item.algorithm
    const marks = edits[item.id]?.markings?.[algorithmKey(rawAlgorithm)]
    const algorithm = pdfText(`${annotatedText(rawAlgorithm,item.set,marks?.map(m=>({...m,note:''})))}${auf ? `   AUF: ${auf}` : ''}`)
    doc.setFont('courier', 'bold')
    doc.setFontSize(11)
    const lines = doc.splitTextToSize(algorithm, 122) as string[]
    for(let offset=0;offset<lines.length;offset+=40){
    const part=lines.slice(offset,offset+40)
    const rowHeight = Math.max(42, 18 + part.length * 4.5)
    y = pageBreak(doc, y, rowHeight + 2, title, subtitle, page)
    doc.setFillColor(247, 248, 251)
    doc.roundedRect(16, y - 5, 178, rowHeight, 2.5, 2.5, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(27, 32, 47)
    const caseTitle = publishedGuide && item.number !== null ? `${item.number}. ${item.name}` : item.name
    doc.text(pdfText(caseTitle)+(offset?' (continued)':''), 65, y + 2)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(125, 134, 150)
    doc.text(pdfText(`${item.set}  /  ${item.group}`), 65, y + 8)
    doc.setFont('courier', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(68, 77, 102)
    doc.text(part, 65, y + 16)
    drawDiagram(doc, edits[item.id]?.diagram || caseDiagram(item, preferred[item.id]), item.set, palettes[item.set] || palettes.F2L || {}, 20, y - 2, 37)
    y += rowHeight + 3
    }
    if (publishedGuide) {
      const edit = edits[item.id]
      const diagram = edit?.diagram || caseDiagram(item, preferred[item.id])
      const details: [string, string][] = [
        ['Recognition', item.description || ''],
        ['Setup', edit?.setup || item.reference?.setup || ''],
        ['Slot solutions', (edit?.solutions || item.reference?.solutions || []).map(solution => `${solution.slot}${solution.condition ? ` (${solution.condition})` : ''}: ${solution.algorithm}`).join('\n')],
        ['Tutorial', edit?.tutorial || ''],
        ['Published notes', edit?.notes || ''],
        ['Video', edit?.videoUrl || ''],
      ]
      const boxes = edit?.studyBoxes || caseStudyBoxes(item, rawAlgorithm, diagram)
      for (const box of boxes) details.push([box.title, `${box.body}${box.moves ? `\n${box.moves}` : ''}`])
      for (const [label, value] of details) {
        if (!value.trim()) continue
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(8)
        const lines = doc.splitTextToSize(pdfText(value), 165) as string[]
        y = pageBreak(doc, y, 11, title, subtitle, page)
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(8)
        doc.setTextColor(92, 78, 154)
        doc.text(pdfText(label.toUpperCase()), 20, y)
        y += 5
        for (const line of lines) {
          y = pageBreak(doc, y, 4.4, title, subtitle, page)
          doc.setFont('helvetica', 'normal')
          doc.setFontSize(8)
          doc.setTextColor(68, 77, 102)
          doc.text(line, 20, y)
          y += 4.2
        }
        y += 3
      }
    }
  }
  footer(doc, page.value)
  return doc
}

export async function downloadCasesPdf(cases: CubeCase[], preferred: Record<string, string>, edits: Record<string, CasePersonalization> = {}, palettes: Record<string, Record<string, string>> = {}) {
  const doc = await buildCasesPdf(cases, preferred, edits, palettes)
  doc.save('cubeflow-algorithms.pdf')
}

export async function publishedGuidePdf(guide: GuideId, edits: Record<string, CasePersonalization>) {
  const cases = builtInCases.filter(item => item.reference?.source === guide)
  const preferred = Object.fromEntries(Object.entries(edits).map(([id, edit]) => [id, edit.algorithm]))
  const doc = await buildCasesPdf(cases, preferred, edits, {}, guide)
  return doc.output('blob')
}

export function drawDiagram(doc: any, diagram: DiagramData, set: string, palette: Record<string, string>, x: number, y: number, size: number) {
  const net = set === 'F2L' || set === 'Custom', scale = size / (net ? 320 : 154)
  const cells: any[] = net ? cubePolygons(diagram.faces, {yaw:(diagram.view?.yaw ?? 35)+diagram.rotation*90,pitch:diagram.view?.pitch ?? 27,guide:diagram.style === 'guide'}).map((c:any)=>({...c,w:0,h:0})) : diagramCells(diagram.faces, diagram.rotation, false, diagram.style === 'guide')
  for (const cell of cells) {
    doc.setFillColor(net && !cell.id ? '#18212d' : colorFor(cell, set, { ...palette, ...diagram.palette }, diagram.focus, diagram.faces, diagram.focusPair, diagram.style, diagram.muted))
    doc.setDrawColor('#162036'); doc.setLineWidth(.2)
    if (net) {
      doc.path([...cell.vertices.map((v:any,i:number)=>({op:i?'l':'m',c:[x+v.x*scale,y+v.y*scale]})),{op:'h',c:[]}]).fillStroke()
    } else doc.roundedRect(x + cell.x * scale, y + cell.y * scale, cell.w * scale, cell.h * scale, .6, .6, 'FD')
    if (diagram.labels && cell.id) {
      doc.setTextColor(set === 'F2L' ? stickerLabelColor(colorFor(cell, set, { ...palette, ...diagram.palette }, diagram.focus, diagram.faces, diagram.focusPair, diagram.style, diagram.muted)) : '#101a2b'); doc.setFontSize(net ? 4 : 5)
      doc.text(set === 'OLL' ? cell.color === 'U' ? 'Y' : '.' : set === 'F2L' ? cell.id : cell.color, x + (cell.x + cell.w / 2) * scale, y + (cell.y + cell.h / 2 + 3) * scale, {align:'center'})
    }
  }
  for (const arrow of diagram.arrows) {
    const from = cells.find(c => c.id === arrow.from), to = cells.find(c => c.id === arrow.to)
    if (!from || !to) continue
    const sx = x + (from.x + from.w/2)*scale, sy = y + (from.y + from.h/2)*scale
    const tx = x + (to.x + to.w/2)*scale, ty = y + (to.y + to.h/2)*scale
    const cx = (sx+tx)/2-(ty-sy)*arrow.bend, cy = (sy+ty)/2+(tx-sx)*arrow.bend
    doc.setDrawColor(arrow.color); doc.setLineWidth(.65)
    doc.path([{op:'m',c:[sx,sy]},{op:'c',c:[sx+2/3*(cx-sx),sy+2/3*(cy-sy),tx+2/3*(cx-tx),ty+2/3*(cy-ty),tx,ty]}]).stroke()
    const head = (px: number, py: number, ax: number, ay: number) => {
      const angle = Math.atan2(py-ay,px-ax), len = 1.8
      doc.line(px,py,px-len*Math.cos(angle-.55),py-len*Math.sin(angle-.55))
      doc.line(px,py,px-len*Math.cos(angle+.55),py-len*Math.sin(angle+.55))
    }
    head(tx,ty,cx,cy); if (arrow.double) head(sx,sy,cx,cy)
  }
}

export async function downloadDiagramPdf(item: CubeCase, value: CasePersonalization, palette: Record<string, string>) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit:'mm', format:'a4' }), page = {value:1}
  const subtitle = `${item.set} / ${item.group} / Personalized study case`
  header(doc, pdfText(item.name), subtitle)
  drawDiagram(doc, value.diagram, item.set, palette, 68, 43, 74)
  let y = 128
  const marked=(algorithm:string)=>annotatedText(algorithm,item.set,value.markings?.[algorithmKey(algorithm)])
  for (const [label, text] of [['ALGORITHM',marked(value.algorithm)],['MARKING KEY','( ) = setup / trigger; [ ] = insertion; * = planned regrip. Named groups and notes are study annotations, not extra moves.'],['FINAL AUF',value.auf || ''],['GUIDE SETUP',value.setup || ''],['SLOT SOLUTIONS',(value.solutions || []).map(s => `${s.slot}${s.condition ? ` (${s.condition})` : ''}: ${marked(s.algorithm)}`).join('\n')],['PRACTICE SETUP',cubeModel.invert(`${value.algorithm} ${value.auf || ''}`)],['HOLDING ANGLE','Start solved and apply the practice setup. The diagram view may be rotated; execute the algorithm from its original front face. Painted study diagrams can differ from this setup.'],['TUTORIAL',value.tutorial],['YOUR NOTES',value.notes],['VIDEO',value.videoUrl]]) {
    if (!text) continue
    y = pageBreak(doc,y,18,item.name,subtitle,page)
    doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.setTextColor('#1c2233'); doc.text(label!,16,y); y+=7
    const isMoves = label === 'ALGORITHM' || label === 'PRACTICE SETUP'
    doc.setFont(isMoves ? 'courier' : 'helvetica',isMoves ? 'bold' : 'normal'); doc.setFontSize(isMoves ? 11 : 9); doc.setTextColor('#4a5469')
    const lines = doc.splitTextToSize(pdfText(text),176) as string[]
    for (const line of lines) {
      y=pageBreak(doc,y,5,item.name,subtitle,page)
      doc.setFont(isMoves ? 'courier' : 'helvetica',isMoves ? 'bold' : 'normal'); doc.setFontSize(isMoves ? 11 : 9); doc.setTextColor('#4a5469')
      doc.text(line,16,y); y+=4.5
    }
    y+=7
  }
  for(const box of value.studyBoxes??caseStudyBoxes(item,value.algorithm,value.diagram)){
    doc.setFont('helvetica','normal');doc.setFontSize(9)
    const lines=doc.splitTextToSize(pdfText(`${box.body}${box.moves?`\n\n${annotatedText(box.moves)}`:''}`),162) as string[]
    doc.setFont('helvetica','bold');doc.setFontSize(10)
    const titleLines=doc.splitTextToSize(pdfText(box.title),162) as string[]
    const titleHeight=titleLines.length*4.5+12
    let offset=0
    do{
      y=pageBreak(doc,y,titleHeight+20,item.name,subtitle,page)
      const capacity=Math.max(1,Math.floor((274-y-titleHeight-8)/4.5))
      const part=lines.slice(offset,offset+capacity),height=titleHeight+part.length*4.5+7
      doc.setFillColor(box.kind==='fingertrick'?'#f4f6fc':'#fffaf0');doc.setDrawColor('#dce1eb');doc.setLineWidth(.25)
      doc.roundedRect(16,y,178,height,2,2,'FD')
      doc.setFont('helvetica','bold');doc.setFontSize(7);doc.setTextColor('#8a79a2')
      doc.text(`${box.kind.toUpperCase()}${offset?' / CONTINUED':''}`,23,y+6)
      doc.setFontSize(10);doc.setTextColor('#37435b');doc.text(titleLines,23,y+12)
      doc.setFont('helvetica','normal');doc.setFontSize(9);doc.setTextColor('#566277');doc.text(part,23,y+titleHeight+1)
      y+=height+6;offset+=part.length
    }while(offset<lines.length)
  }
  footer(doc,page.value); doc.save(`cubeflow-${item.id}.pdf`)
}

export async function downloadLessonsPdf(lessons: Lesson[], label: string) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const page = { value: 1 }
  const title = `${label} guide`
  header(doc, title, 'A step-by-step 3x3 cube reference')
  let y = 47
  const addParagraph = (heading: string, content: string) => {
    if (!content) return
    const lines = doc.splitTextToSize(pdfText(content), 170) as string[]
    y = pageBreak(doc, y, 9 + lines.length * 4.3, title, 'A step-by-step 3x3 cube reference', page)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(31, 37, 56)
    doc.text(heading, 18, y)
    y += 5
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(74, 84, 105)
    doc.text(lines, 18, y)
    y += lines.length * 4.3 + 3
  }
  for (const lesson of lessons) {
    const titleLines = doc.splitTextToSize(pdfText(`${lesson.number}  ${lesson.title}`), 178) as string[]
    y = pageBreak(doc, y, 12 + titleLines.length * 7, title, 'A step-by-step 3x3 cube reference', page)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.setTextColor(28, 34, 51)
    doc.text(titleLines, 16, y)
    y += titleLines.length * 7
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(74, 84, 105)
    const intro = doc.splitTextToSize(pdfText(lesson.intro), 175) as string[]
    doc.text(intro, 16, y)
    y += intro.length * 4.5 + 4
    addParagraph('GOAL', lesson.outcome)
    for (const step of lesson.steps) {
      addParagraph(pdfText(step.title), step.body)
    }
    for (const alg of lesson.algorithms) {
      const moves = doc.splitTextToSize(pdfText(alg.moves), 170) as string[]
      const note = alg.note ? doc.splitTextToSize(pdfText(alg.note), 170) as string[] : []
      y = pageBreak(doc, y, 8 + moves.length * 4.5 + note.length * 4, title, 'A step-by-step 3x3 cube reference', page)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(8)
      doc.setTextColor(102, 111, 132)
      doc.text(pdfText(alg.label.toUpperCase()), 18, y)
      y += 5
      doc.setFont('courier', 'normal')
      doc.setFontSize(8.5)
      doc.setTextColor(33, 38, 57)
      doc.text(moves, 18, y)
      y += moves.length * 4.5 + 2
      if (note.length) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(8)
        doc.setTextColor(102, 111, 132)
        doc.text(note, 18, y)
        y += note.length * 4
      }
    }
    addParagraph('COACH NOTE', lesson.tip)
    addParagraph('CHECKPOINT', lesson.checkpoint)
    const video = videoForLesson(lesson)
    if (video.url) addParagraph(`VIDEO / ${pdfText(video.author)}`, `${video.title}\n${video.url}`)
    y += 6
  }
  footer(doc, page.value)
  doc.save(`cubeflow-${label.toLowerCase().replace(/\s+/g, '-')}-guide.pdf`)
}

export async function downloadSolutionPdf(faces: Facelets, moves: string[]) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  header(doc, 'Your guided solution', `${moves.length} moves / Verified 3x3 solution / Half turns count as one move`)
  doc.setFont('helvetica','bold'); doc.setFontSize(10)
  doc.text('YOUR ENTERED CUBE',16,48)
  doc.setFont('helvetica','normal'); doc.setFontSize(8)
  doc.text('Keep yellow on top, green in front, and orange on the right.',16,55)
  const scale=.27, x=62, y=62
  for(const cell of diagramCells(faces,0,true)) {
    doc.setFillColor(stickerColors[cell.color] || '#e7eaf0'); doc.setDrawColor('#18212d'); doc.setLineWidth(.2)
    doc.roundedRect(x+cell.x*scale,y+cell.y*scale,cell.w*scale,cell.h*scale,.5,.5,'FD')
    if(cell.index===4){doc.setTextColor('#18212d');doc.setFontSize(6);doc.text(cell.face,x+(cell.x+cell.w/2)*scale,y+(cell.y+cell.h/2+3)*scale,{align:'center'})}
  }
  doc.setFont('helvetica','bold');doc.setFontSize(10);doc.setTextColor('#1d2230')
  doc.text(moves.length?'FOLLOW THESE MOVES':'YOUR CUBE IS ALREADY SOLVED',16,138)
  doc.setFont('courier','bold');doc.setFontSize(10)
  doc.text(doc.splitTextToSize(moves.join(' '),178),16,147)
  const names:Record<string,string>={U:'Top',D:'Bottom',F:'Front',B:'Back',R:'Right',L:'Left'}
  moves.forEach((move,index)=>{
    const col=Math.floor(index/10),row=index%10, px=16+col*91,py=165+row*10
    doc.setFillColor('#f1f4f8');doc.roundedRect(px,py-5,87,8,1.5,1.5,'F')
    doc.setFont('courier','bold');doc.setFontSize(9);doc.setTextColor('#263d58')
    doc.text(`${String(index+1).padStart(2,'0')}  ${move}`,px+3,py)
    doc.setFont('helvetica','normal');doc.setFontSize(7);doc.setTextColor('#69778b')
    doc.text(`${names[move[0]!]} ${move.endsWith('2')?'180 degrees':move.endsWith("'")?'counterclockwise':'clockwise'}`,px+27,py)
  })
  doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor('#69778b')
  doc.text('Clockwise is measured looking directly at the face being turned.',16,274)
  footer(doc,1);doc.save('cubeflow-guided-solution.pdf')
}
