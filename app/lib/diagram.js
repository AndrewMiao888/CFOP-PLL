import model from './cube-model.js'

export const faces = ['U', 'R', 'F', 'D', 'L', 'B']
const directions = ['R', 'L', 'U', 'D', 'F', 'B']
export function address(face, index) {
  const row = Math.floor(index / 3), col = index % 3
  return { U: [col - 1, 1, row - 1], D: [col - 1, -1, 1 - row], F: [col - 1, 1 - row, 1], B: [1 - col, 1 - row, -1], R: [1, 1 - row, 1 - col], L: [-1, 1 - row, col - 1] }[face]
}
export function toState(facelets) {
  const state = model.solved()
  for (const face of faces) for (let i = 0; i < 9; i++) {
    const pos = address(face, i)
    state.find(c => c.p.every((n, j) => n === pos[j])).s[directions.indexOf(face)] = facelets[face][i]
  }
  return state
}
export function rotateFaces(facelets, rotation) {
  return model.facelets(model.apply(toState(facelets), Array((rotation % 4 + 4) % 4).fill('y').join(' ')))
}
export function diagramCells(facelets, rotation = 0, net = false, compact = false) {
  const ids = Object.fromEntries(faces.map(face => [face, Array.from({ length: 9 }, (_, i) => face + i)]))
  const turned = rotateFaces(facelets, rotation), turnedIds = rotateFaces(ids, rotation)
  const cells = []
  const netOrigins = { U: [80, 4], L: [4, 80], F: [80, 80], R: [156, 80], B: [232, 80], D: [80, 156] }
  for (const face of faces) for (let i = 0; i < 9; i++) {
    const row = Math.floor(i / 3), col = i % 3
    if (!net && (face === 'D' || (face !== 'U' && row > 0))) continue
    let x, y, w = net ? 22 : 28, h = w
    if (net) { x = netOrigins[face][0] + col * 24; y = netOrigins[face][1] + row * 24 }
    else if (face === 'U') { x = 30 + col * 30; y = 30 + row * 30 }
    else if (face === 'F') { x = 30 + col * 30; y = 126; h = 15 }
    else if (face === 'B') { x = 30 + (2 - col) * 30; y = 7; h = 15 }
    else if (face === 'R') { x = 126; y = 30 + (2 - col) * 30; w = 15 }
    else { x = 7; y = 30 + col * 30; w = 15 }
    if (compact && !net) {
      if (face === 'F') { y = 120; h = 5 }
      if (face === 'B') { y = 23; h = 5 }
      if (face === 'R') { x = 120; w = 5 }
      if (face === 'L') { x = 23; w = 5 }
    }
    cells.push({ id: turnedIds[face][i], face, index: i, color: turned[face][i], x, y, w, h })
  }
  return cells
}
// A piece swap moves every sticker together using a proper cube rotation.
// Like painting, a free swap can create a study diagram with impossible parity.
export function swapPieces(facelets, first, second) {
  const state = toState(facelets)
  const get = id => state.find(c => c.p.join() === address(id[0], Number(id.slice(1))).join())
  const a = get(first), b = get(second)
  const count = c => c.s.filter(Boolean).length
  if (a === b) throw new Error('Choose a different piece.')
  if (count(a) === 1 || count(a) !== count(b)) throw new Error('Choose two edges or two corners. Centers stay fixed.')
  const queue = [{ piece: model.clone([a])[0], alg: '' }], seen = new Set()
  let rotation = ''
  while (queue.length) {
    const next = queue.shift(), key = JSON.stringify(next.piece)
    if (seen.has(key)) continue
    seen.add(key)
    if (next.piece.p.join() === b.p.join()) { rotation = next.alg; break }
    for (const move of ['y', 'x', 'z']) queue.push({ piece: model.apply(model.clone([next.piece]), move)[0], alg: `${next.alg} ${move}`.trim() })
  }
  model.apply([a], rotation)
  model.apply([b], model.invert(rotation))
  return model.facelets(state)
}

// Reorient one study piece in place, keeping its stickers and position together.
export function orientPiece(facelets, id, reverse = false) {
  const state = toState(facelets)
  const piece = state.find(c => c.p.join() === address(id[0], Number(id.slice(1))).join())
  const indices = piece.s.flatMap((color, index) => color === null ? [] : [index])
  if (indices.length < 2) throw new Error('Choose an edge to flip or a corner to twist. Centers stay fixed.')
  const colors = indices.map(index => piece.s[index])
  indices.forEach((index, i) => { piece.s[index] = colors[(i + (reverse ? indices.length - 1 : 1)) % indices.length] })
  return model.facelets(state)
}

export function pairStickerIds(facelets, pair = 'FR') {
  const identities = [pair.split('').sort().join(''), ('D' + pair).split('').sort().join('')]
  const positions = toState(facelets).filter(c => identities.includes(c.s.filter(Boolean).sort().join(''))).map(c => c.p.join())
  return faces.flatMap(face => Array.from({ length: 9 }, (_, i) => face + i)).filter(id => positions.includes(address(id[0], Number(id.slice(1))).join()))
}

// Check the selected physical pair and cross, including cases with another
// unsolved slot. Center colors account for rotations and wide moves.
export function f2lGoal(facelets, algorithm, pair = 'FR') {
  const state = model.apply(toState(facelets), algorithm)
  const keys = [pair, 'D'+pair, 'DF', 'DR', 'DB', 'DL'].map(s=>s.split('').sort().join(''))
  return keys.every(key=>{
    const c=state.find(c=>c.s.filter(Boolean).sort().join('')===key)
    return c && c.s.every((color,i)=>!color || state.find(p=>p.s.filter(Boolean).length===1&&p.s[i])?.s[i]===color)
  })
}
