import assert from 'node:assert/strict'
import model from '../app/lib/cube-model.js'
import { toState, orientPiece, swapPieces } from '../app/lib/diagram.js'
import { blankFaces, validateCube, faceString } from '../app/lib/solver-state.js'
import { cubePolygons } from '../app/lib/cube-3d.js'
import min from '../app/lib/vendor/min2phase.js'

const solved=model.facelets(model.solved())
assert.match(validateCube(blankFaces()),/48 stickers/)
assert.equal(validateCube(solved),'')
const missing=structuredClone(solved);missing.F[0]='U';assert.match(validateCube(missing),/nine stickers/)
assert.match(validateCube(orientPiece(solved,'U7')),/edge is flipped/)
assert.match(validateCube(orientPiece(solved,'U8')),/corner is twisted/)
assert.match(validateCube(swapPieces(solved,'U7','U5')),/pieces are swapped/)
const reflected=structuredClone(solved);[reflected.R[0],reflected.F[2]]=[reflected.F[2],reflected.R[0]];assert.match(validateCube(reflected),/corner/)
const duplicate=structuredClone(solved);[duplicate.F[1],duplicate.B[1]]=[duplicate.B[1],duplicate.F[1]];assert.match(validateCube(duplicate),/pieces are swapped/)
let seed=1234
const random=n=>{seed=(seed*1664525+1013904223)>>>0;return seed%n}
const cases=['',"R U R' U'","R L U2 F U' D F2 R2 B2 L U2 F' B' U R2 D F2 U R2 U",...Array.from({length:40},()=>Array.from({length:25},()=>['U','R','F','D','L','B'][random(6)]+['',"'",'2'][random(3)]).join(' '))]
min.initFull()
let slowest=0, resumed=false
for(const alg of cases) {
  if(cases.indexOf(alg)===2)console.log('Verifying the 20-move superflip state…')
  const start=performance.now(), faces=model.facelets(model.apply(model.solved(),alg))
  assert.equal(validateCube(faces),'',alg)
  const search=new min.Search();let solution=search.solution(faceString(faces),20,100000,0,0)
  while(solution==='Error 8'){resumed=true;solution=search.next(100000,0,0)}
  assert(!solution.startsWith('Error'),solution)
  const moves=solution.trim().split(/\s+/).filter(Boolean)
  assert(moves.length<=20,solution)
  assert(model.inspect(model.apply(toState(faces),solution)).solved,alg)
  slowest=Math.max(slowest,performance.now()-start)
}
assert(resumed,'Hard-state search must exercise bounded continuation')
const colors=model.facelets(model.apply(model.solved(),"R U R' F2 D B"))
const signature=surfaces=>surfaces.filter(s=>s.id).map(s=>[s.x.toFixed(4),s.y.toFixed(4),s.color].join(',')).sort()
const seen=new Set()
for(const yaw of [35,125,215,305])for(const pitch of [27,-43]){
  cubePolygons(colors,{yaw,pitch}).filter(s=>s.id).forEach(s=>seen.add(s.id))
  for(const face of 'URFDLB')for(const suffix of ['',"'",'2']) {
    const move=face+suffix, after=model.facelets(model.apply(toState(colors),move))
    assert.deepEqual(signature(cubePolygons(colors,{yaw,pitch,move,progress:1})),signature(cubePolygons(after,{yaw,pitch})),`Animation ${move} at ${yaw},${pitch}`)
  }
}
assert.equal(seen.size,54,'Orbiting must expose every sticker')
console.log(`Solver verified: ${cases.length} legal states, <=20 moves, including superflip; strict invalid-state checks; 144 animated turns; all 54 stickers reachable. Slowest ${(slowest/1000).toFixed(1)}s.`)
