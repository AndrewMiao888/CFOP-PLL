import { cubeModel } from '~/utils/cube'

const corners = [0, 2, 6, 8]
const locations = ['back left', 'back right', 'front left', 'front right']
const sides = ['F', 'R', 'B', 'L'] as const

export function twoByTwoRecognition(algorithm: string, set: 'oll' | 'pbl' | 'cll' | 'eg1' | 'eg2') {
  const faces = cubeModel.facelets(cubeModel.caseState(algorithm))
  const up = corners.flatMap((index, position) => faces.U[index] === 'U' ? [locations[position]] : [])
  const topBars = sides.filter(face => faces[face][0] === faces[face][2])
  const bottomBars = sides.filter(face => faces[face][6] === faces[face][8])
  const top = up.length === 4 ? 'All four top stickers face up.' : up.length === 0 ? 'No top stickers face up.' : `${up.length} top ${up.length === 1 ? 'sticker faces' : 'stickers face'} up: ${up.join(', ')}.`
  const barText = (bars: readonly string[]) => bars.length ? `Matching side pair on ${bars.join(', ')}.` : 'No matching side pair.'
  return {
    top,
    sides: set === 'oll' ? 'For Ortega OLL, match the top-color sticker directions; side colors can be ignored until PBL.' : `Top side colors: ${barText(topBars)}`,
    bottom: set === 'pbl' || set === 'eg1' || set === 'eg2' ? `Bottom side colors: ${barText(bottomBars)}` : set === 'cll' ? 'The bottom layer is solved.' : 'The first face is on D.',
  }
}
