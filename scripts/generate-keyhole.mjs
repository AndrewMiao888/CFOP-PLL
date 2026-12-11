import fs from 'node:fs'
import assert from 'node:assert/strict'
import model from '../app/lib/cube-model.js'
import { f2lGoal } from '../app/lib/diagram.js'

// D conjugates temporarily bring a free slot under a simple insertion. Each
// setup has one displaced bottom corner and one displaced middle edge.
const bases = { FR:["R U R'","R U' R'","R U2 R'"], FL:["L' U L","L' U' L","L' U2 L"], BR:["R' U R","R' U' R","R' U2 R"], BL:["L U L'","L U' L'","L U2 L'"] }
const pairAt = p => `${p[2] === 1 ? 'F' : 'B'}${p[0] === 1 ? 'R' : 'L'}`
const solved = model.solved(), cases = []
const changed = state => state.filter(p => JSON.stringify(p.s) !== JSON.stringify(solved.find(s=>s.p.join()===p.p.join()).s))
for (const [insertionSlot, insertions] of Object.entries(bases)) for (const d of ['D','D2',"D'"]) for (const insertion of insertions) {
  const algorithm = `${d} ${insertion} ${model.invert(d)}`, setup = model.invert(algorithm)
  const state = model.apply(model.solved(),setup), facelets = model.facelets(state)
  const moved = changed(state), corners=moved.filter(p=>p.p[1]===-1&&p.s.filter(Boolean).length===3), edges=moved.filter(p=>p.p[1]===0&&p.s.filter(Boolean).length===2)
  assert.equal(corners.length,1);assert.equal(edges.length,1)
  assert(!moved.some(p=>p.p[1]===-1&&p.s.filter(Boolean).length===2),'Cross must stay solved')
  const cornerSlot=pairAt(corners[0].p), edgeSlot=pairAt(edges[0].p)
  assert.notEqual(cornerSlot,edgeSlot)
  assert.equal(edgeSlot,insertionSlot)
  assert(model.inspect(model.apply(model.clone(state),algorithm)).solved)
  for (const kind of ['corner','edge']) {
    const target=kind==='corner'?cornerSlot:edgeSlot, workingSlot=kind==='corner'?edgeSlot:cornerSlot
    assert(f2lGoal(facelets,algorithm,target))
    const id=`keyhole-${kind}-${target.toLowerCase()}-${cases.filter(c=>c.keyhole.kind===kind&&c.keyhole.target===target).length+1}`
    const freePiece=kind==='corner'?'edge':'corner'
    const condition=`${workingSlot} ${freePiece} must be unsolved`
    const description=`Finish the ${target} ${kind} while its matching ${freePiece} stays solved. Use the unsolved ${workingSlot} ${freePiece} as your working space. Turn ${d}, insert with ${insertion}, then restore the bottom with ${model.invert(d)}. Keep the original front throughout.`
    cases.push({id,set:'F2L',number:null,name:`${target} ${kind} · ${d} keyhole ${insertions.indexOf(insertion)+1}`,group:`Keyhole · ${kind} insertion`,algorithm,alternatives:[],description,preview:{U:facelets.U.join(''),...Object.fromEntries(['F','R','B','L'].map(f=>[f,facelets[f].slice(0,3).join('')]))},
      diagram:{faces:facelets,rotation:0,arrows:[],palette:{},labels:false,focus:true,focusPair:target,style:'guide',view:{yaw:target==='FR'?35:target==='FL'?325:target==='BR'?145:215,pitch:27}},
      keyhole:{kind,target,workingSlot,setup,insertion,bottomTurn:d,condition,solutions:[{slot:target,algorithm,condition,target,verified:true}]}})
  }
}
assert.equal(cases.length,72)
fs.writeFileSync(new URL('../app/data/keyhole-cases.json',import.meta.url),JSON.stringify(cases,null,2)+'\n')
console.log(`Verified ${cases.length} keyhole studies across 36 setups: cross, target pair, free slot and full solution.`)
