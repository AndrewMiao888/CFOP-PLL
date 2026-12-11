import type { Lesson } from '~/data/lessons'
import { cubeModel } from './cube'
import type { FaceName } from './cube'
import type { DiagramData } from './diagram'

type Position = [number, number, number]
type StageSpec = {
  caption: string
  source?: string
  view?: { yaw: number; pitch: number }
  show: (position: Position, face: FaceName) => boolean
}

const centers = ([x, y, z]: Position) => Number(x !== 0) + Number(y !== 0) + Number(z !== 0) === 1
const sideBlocks = ([x, y]: Position) => x !== 0 && y <= 0
const leftBlock = ([x, y]: Position) => x === -1 && y <= 0
const line = ([x, y, z]: Position) => x === 0 && y === -1 && z !== 0
const bottomLayers = ([, y]: Position) => y <= 0
const topEdge = ([x, y, z]: Position, face: FaceName) => y === 1 && face === 'U' && (x === 0) !== (z === 0)
const topCorner = ([x, y, z]: Position) => y === 1 && x !== 0 && z !== 0
const wholeCube = () => true
const petrusSeed = ([x, y, z]: Position) => x <= 0 && y <= 0 && z >= 0
const petrusBlock = ([x, y]: Position) => x <= 0 && y <= 0
const roux = 'https://tutorial.rouxers.com/beginners/'
const zz = 'https://sites.google.com/view/zzmethod/solving/intermediate'
const petrus = 'https://lar5.com/cube/'

const stages: Record<string, StageSpec> = {
  'white-cross': { caption: 'Four D edges match their side centers. Gray pieces can still be anywhere.', show: (p) => centers(p) || (p[1] === -1 && Number(p[0] !== 0) + Number(p[2] !== 0) === 1) },
  'white-corners': { caption: 'The bottom layer is solved, including its side colors.', show: (p) => centers(p) || p[1] === -1 },
  'middle-layer': { caption: 'The first two layers are solved; the top layer remains.', show: (p) => centers(p) || bottomLayers(p) },
  'yellow-cross': { caption: 'The first two layers and the U edge orientation are solved. Top corners remain.', show: (p, f) => centers(p) || bottomLayers(p) || topEdge(p, f) },
  'yellow-corner-position': { caption: 'The four top corners belong in their home slots. Their twists may still differ.', show: (p) => centers(p) || bottomLayers(p) || topCorner(p) },
  'yellow-corner-orientation': { caption: 'Every U sticker faces up. Top edge positions may still differ.', show: (p, f) => centers(p) || bottomLayers(p) || (p[1] === 1 && f === 'U') },
  'yellow-edges': { caption: 'All six faces are solved.', show: wholeCube },
  'cross': { caption: 'The four D edges match their side centers before F2L.', show: (p) => centers(p) || (p[1] === -1 && Number(p[0] !== 0) + Number(p[2] !== 0) === 1) },
  'f2l': { caption: 'Four corner–edge pairs complete the first two layers.', show: (p) => centers(p) || bottomLayers(p) },
  'oll': { caption: 'The first two layers and every U sticker are oriented. Side colors can still differ.', show: (p, f) => centers(p) || bottomLayers(p) || (p[1] === 1 && f === 'U') },
  'pll': { caption: 'PLL puts the last layer in place and completes the cube.', show: wholeCube },
  'roux-first-block': { caption: 'The left 1×2×3 block is solved. Gray pieces lie outside the block.', source: `${roux}first-block.html`, view: { yaw: 325, pitch: 27 }, show: (p) => centers(p) || leftBlock(p) },
  'roux-second-block': { caption: 'Both side blocks are solved; the M slice and U edges remain.', source: `${roux}second-block.html`, show: (p) => centers(p) || sideBlocks(p) },
  'roux-cmll': { caption: 'Both blocks and all four U corners are solved. M-slice edges remain free.', source: `${roux}cmll.html`, show: (p) => centers(p) || sideBlocks(p) || topCorner(p) },
  'roux-lse': { caption: 'The six remaining edges and centers finish the cube.', source: `${roux}lse.html`, show: wholeCube },
  'zz-eoline': { caption: 'DF and DB form the bottom line. The U edge stickers illustrate edge orientation; other edge positions vary.', source: zz, show: (p, f) => centers(p) || line(p) || topEdge(p, f) },
  'zz-left-block': { caption: 'The EOLine and left 1×2×3 block are solved while edge orientation is preserved.', source: zz, view: { yaw: 325, pitch: 27 }, show: (p, f) => centers(p) || line(p) || leftBlock(p) || topEdge(p, f) },
  'zz-right-block': { caption: 'F2L is complete; the U edges are already oriented.', source: zz, show: (p, f) => centers(p) || bottomLayers(p) || topEdge(p, f) },
  'zz-last-layer': { caption: 'Corner orientation and PLL finish the cube.', source: zz, show: wholeCube },
  'petrus-2x2x2': { caption: 'One solved corner, its three edges, and their centers form a 2×2×2 block.', source: `${petrus}fas1.html`, view: { yaw: 325, pitch: 27 }, show: (p) => centers(p) || petrusSeed(p) },
  'petrus-2x2x3': { caption: 'The initial block grows into a solved 2×2×3.', source: `${petrus}fas2.html`, view: { yaw: 325, pitch: 27 }, show: (p) => centers(p) || petrusBlock(p) },
  'petrus-eo': { caption: 'The 2×2×3 remains intact as the other edges gain good orientation. Their locations vary.', source: `${petrus}fas3.html`, view: { yaw: 325, pitch: 27 }, show: (p, f) => centers(p) || petrusBlock(p) || topEdge(p, f) },
  'petrus-f2l': { caption: 'The first two layers are solved and the U edges stay oriented.', source: `${petrus}fas4.html`, show: (p, f) => centers(p) || bottomLayers(p) || topEdge(p, f) },
  'petrus-corner-position': { caption: 'The four U corners occupy their home slots; their twists may differ.', source: `${petrus}fas5.html`, show: (p) => centers(p) || bottomLayers(p) || topCorner(p) },
  'petrus-corner-orientation': { caption: 'All U stickers face up. Only the U edge positions remain.', source: `${petrus}fas6.html`, show: (p, f) => centers(p) || bottomLayers(p) || (p[1] === 1 && f === 'U') },
  'petrus-edge-position': { caption: 'The last U edge cycle solves the cube.', source: `${petrus}fas7.html`, show: wholeCube }
}

function position(face: FaceName, index: number): Position {
  const row = Math.floor(index / 3), column = index % 3
  switch (face) {
    case 'U': return [column - 1, 1, row - 1]
    case 'D': return [column - 1, -1, 1 - row]
    case 'F': return [column - 1, 1 - row, 1]
    case 'B': return [1 - column, 1 - row, -1]
    case 'R': return [1, 1 - row, 1 - column]
    case 'L': return [-1, 1 - row, column - 1]
  }
}

export function stageForLesson(lesson: Pick<Lesson, 'id'>): { diagram: DiagramData; caption: string; source?: string } | null {
  const spec = stages[lesson.id]
  if (!spec) return null
  const faces = cubeModel.facelets(cubeModel.solved())
  const muted: string[] = []
  for (const face of Object.keys(faces) as FaceName[]) {
    for (let index = 0; index < 9; index++) {
      if (!spec.show(position(face, index), face)) muted.push(`${face}${index}`)
    }
  }
  return {
    diagram: { faces, rotation: 0, arrows: [], palette: {}, labels: false, focus: false, muted, view: spec.view },
    caption: spec.caption,
    source: spec.source
  }
}
