import assert from 'node:assert/strict'
import fs from 'node:fs'
import cube from '../app/lib/cube-model.js'
import { address, diagramCells, rotateFaces, swapPieces, orientPiece, pairStickerIds, toState } from '../app/lib/diagram.js'
const catalogs = ['cases','f2l-cases'].flatMap(file => JSON.parse(fs.readFileSync(`app/data/${file}.json`,'utf8')))
for(const item of catalogs) {
  const state = cube.caseState(item.algorithm), facelets = cube.facelets(state)
  assert.deepEqual(cube.facelets(toState(facelets)),facelets)
  let turned=facelets
  for(let n=0;n<4;n++) turned=rotateFaces(turned,1)
  assert.deepEqual(turned,facelets)
  const solved=cube.inspect(cube.normalize(cube.apply(state,item.algorithm)))
  assert(solved.solved, `${item.id} algorithm must solve its generated setup`)
}
const labeled=Object.fromEntries(['U','R','F','D','L','B'].map(f=>[f,Array.from({length:9},(_,i)=>f+i)]))
const rotated=rotateFaces(labeled,1)
assert.deepEqual(rotated.U,['U6','U3','U0','U7','U4','U1','U8','U5','U2'])
assert.equal(rotated.F[0],'R0')
for(const net of [false,true]) {
  const original=diagramCells(labeled,0,net), turned=diagramCells(labeled,1,net)
  assert.equal(original.length,net?54:21)
  assert.equal(new Set(turned.map(c=>c.id)).size,original.length)
  assert.notDeepEqual(original.find(c=>c.id==='U0'),turned.find(c=>c.id==='U0'))
}
const facelets=cube.facelets(cube.solved())
for(const [a,b] of [['U1','U5'],['U0','U8'],['U0','D8'],['F5','B3']]) {
  const swapped=swapPieces(facelets,a,b)
  assert.notDeepEqual(swapped,facelets)
  assert.deepEqual(swapPieces(swapped,a,b),facelets)
  const inventory=f=>Object.values(f).flat().sort().join('')
  assert.equal(inventory(swapped),inventory(facelets))
}
assert.throws(()=>swapPieces(facelets,'U0','U1'),/edges or two corners/)
assert.throws(()=>swapPieces(facelets,'U4','R4'),/Centers/)
const pll=swapPieces(facelets,'U1','U5')
assert(pll.U.every(c=>c==='U'),'PLL piece swaps preserve upward orientation')
assert.equal(pll.R[1],'B'); assert.equal(pll.B[1],'R')
const uniquePieces = new Map()
for(const face of ['U','R','F','D','L','B']) for(let i=0;i<9;i++) uniquePieces.set(address(face,i).join(),face+i)
for(const [position,id] of uniquePieces) {
  const count=position.split(',').filter(n=>Number(n)!==0).length
  if(count===1) { assert.throws(()=>orientPiece(facelets,id),/Centers stay fixed/); continue }
  const oriented=orientPiece(facelets,id)
  assert.deepEqual(Object.values(oriented).flat().sort(),Object.values(facelets).flat().sort(),'Reorientation preserves sticker inventory')
  const changed=Object.keys(facelets).flatMap(f=>facelets[f].flatMap((color,i)=>color!==oriented[f][i]?[f+i]:[]))
  assert.equal(changed.length,count)
  assert(changed.every(sticker=>address(sticker[0],Number(sticker.slice(1))).join()===position),'Only the chosen piece changes')
  assert.deepEqual(orientPiece(oriented,id,true),facelets,'Reverse restores either piece type')
  let cycled=facelets
  for(let n=0;n<count;n++) cycled=orientPiece(cycled,id)
  assert.deepEqual(cycled,facelets,'Two flips / three twists restore the piece')
}
for(const item of catalogs.filter(item=>item.set==='F2L')) for(const pair of ['FR','FL','BR','BL']) {
  const faces=cube.facelets(cube.caseState(item.algorithm)), ids=pairStickerIds(faces,pair)
  assert.equal(ids.length,5,`${item.id} ${pair}: highlight one edge and one corner`)
  const identities=[pair.split('').sort().join(''),('D'+pair).split('').sort().join('')]
  const state=toState(faces)
  for(const id of ids) assert(identities.includes(state.find(c=>c.p.join()===address(id[0],Number(id.slice(1))).join()).s.filter(Boolean).sort().join('')))
}
console.log(`Verified ${catalogs.length} inverse algorithms, rotations, complete swaps, all 20 piece orientations, and four-pair F2L focus.`)
