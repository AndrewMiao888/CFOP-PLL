import assert from 'node:assert/strict'
import fs from 'node:fs'
import cube from '../app/lib/cube-model.js'
import { f2lGoal, toState } from '../app/lib/diagram.js'
import { rouxLessons, petrusLessons } from '../app/data/method-lessons.ts'
const cases=JSON.parse(fs.readFileSync('app/data/keyhole-cases.json','utf8')), solved=cube.solved()
const identity=p=>p.s.filter(Boolean).sort().join('')
const home=p=>solved.find(s=>s.p.join()===p.p.join())
assert.equal(cases.length,72)
assert.equal(new Set(cases.map(c=>c.keyhole.setup)).size,36)
for(const kind of ['corner','edge']) for(const slot of ['FR','FL','BR','BL']) assert.equal(cases.filter(c=>c.keyhole.kind===kind&&c.keyhole.target===slot).length,9)
for(const item of cases){
  const {kind,target,workingSlot,setup}=item.keyhole, state=toState(item.diagram.faces)
  assert.notEqual(target,workingSlot)
  assert.deepEqual(cube.facelets(cube.apply(cube.solved(),setup)),item.diagram.faces)
  // Check the promised already-solved companion, independently of the solution.
  const companionId=(kind==='corner'?target:'D'+target).split('').sort().join('')
  const companion=state.find(p=>identity(p)===companionId)
  assert.deepEqual(companion.s,home(companion).s,`${item.id}: the companion must already be solved`)
  const result=cube.apply(cube.clone(state),item.algorithm)
  assert(f2lGoal(item.diagram.faces,item.algorithm,target))
  for(const p of state.filter(p=>p.p[1]<1&&p.s.join()===home(p).s.join())){
    assert.deepEqual(result.find(r=>r.p.join()===p.p.join()).s,p.s,`${item.id}: previously solved lower pieces must be restored`)
  }
  assert(cube.inspect(result).solved)
}
for(const alg of petrusLessons.find(l=>l.id==='petrus-corner-orientation').algorithms){
  const state=cube.apply(cube.solved(),alg.moves), inspection=cube.inspect(state)
  assert(inspection.f2lIntact)
  for(const corner of state.filter(p=>p.s.filter(Boolean).length===3)) assert.equal(identity(corner),identity(home(corner)),'Petrus orientation must preserve corner locations')
  for(const edge of state.filter(p=>p.p[1]===1&&p.s.filter(Boolean).length===2)) assert.equal(edge.s[2],'U','Petrus must keep top edges oriented')
}
for(const alg of rouxLessons.find(l=>l.id==='roux-lse').algorithms){
  const state=cube.apply(cube.solved(),alg.moves)
  for(const p of state.filter(p=>p.p[1]<1&&Math.abs(p.p[0])===1))assert.deepEqual(p.s,home(p).s,'LSE must preserve both side blocks')
}
console.log('Verified 72 keyhole studies, 36 legal setups, all solved-piece conditions, cross/pair preservation, Petrus corner locations and Roux side blocks.')
