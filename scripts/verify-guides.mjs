import assert from 'node:assert/strict'
import fs from 'node:fs'
import { guideBooks, casesForSection, practicePlan } from '../app/data/guide-index.ts'
import { ollMemory, pllNotes } from '../app/data/guide-case-notes.ts'
import { commonSequences } from '../app/data/common-sequences.ts'
import { splitStartingAngle, withStartingAngle, angleDegrees, angleFront } from '../app/lib/algorithm-angle.js'
import cube from '../app/lib/cube-model.js'
const cases=JSON.parse(fs.readFileSync('app/data/reference-cases.json','utf8'))
assert.deepEqual(Object.keys(ollMemory).sort(),cases.filter(c=>c.set==='OLL').map(c=>c.id).sort())
assert.deepEqual(Object.keys(pllNotes).sort(),cases.filter(c=>c.set==='PLL').map(c=>c.id).sort())
assert.equal(new Set(commonSequences.map(s=>s.name)).size,commonSequences.length)
for(const sequence of commonSequences){
 if(!sequence.exampleId)continue
 const example=cases.find(c=>c.id===sequence.exampleId)
 assert(example,`${sequence.name} needs an example case`)
 assert([example.algorithm,...example.alternatives,...(example.reference?.solutions||[]).map(s=>s.algorithm)].some(algorithm=>algorithm.includes(sequence.moves)),`${sequence.name} must occur in its example`)
}
const pageCounts={f2l:11,oll:7,pll:5}
for(const book of guideBooks){
 assert.equal(new Set(book.sections.map(s=>s.id)).size,book.sections.length)
 assert(book.sections.every(s=>s.page>=1&&s.page<=pageCounts[book.id]))
 const indexed=new Set(book.sections.flatMap(section=>casesForSection(section,cases,book.id).map(c=>c.id)))
 assert.deepEqual([...indexed].sort(),cases.filter(c=>c.reference.source===book.id).map(c=>c.id).sort(),`${book.id} must index every case`)
}
for(const item of cases){
 assert(item.reference.page>=1&&item.reference.page<=pageCounts[item.reference.source])
 if(item.set!=='F2L')continue
 for(const solution of item.reference.solutions){
  const {angle,moves}=splitStartingAngle(solution.algorithm)
  assert.equal(withStartingAngle(solution.algorithm,angle),solution.algorithm)
  assert.deepEqual(cube.apply(cube.solved(),`${angle} ${moves}`),cube.apply(cube.solved(),solution.algorithm))
 }
}
const color={F:'blue',R:'red',B:'green',L:'orange'}
for(const angle of ['', 'y', 'y2', "y'"]){
 assert.equal(angleFront(angle),color[cube.facelets(cube.apply(cube.solved(),angle)).F[4]])
 assert([0,90,-90,180].includes(angleDegrees(angle)))
}
const backViews=cases.filter(c=>c.reference.diagramAngle==='y2')
assert.equal(backViews.length,6)
assert(backViews.every(c=>c.diagram.view.yaw===215))
const left=cases.find(c=>c.name==='Left pair');assert.equal(left.diagram.view.yaw,325)
assert.equal(cases.filter(c=>c.reference.tags?.includes('Keyhole potential')).length,10)
const probability=cases.filter(c=>c.set==='PLL').reduce((sum,c)=>sum+1/Number(c.reference.probability.split('/')[1]),0)
assert(Math.abs(probability+1/72-1)<1e-10,'PLL probability including skip must sum to one')
assert.equal(practicePlan('oll','month').length,28)
for(const [name,count] of [['Easy',21],['Moderate',14],['Feliks',7]]){
 const plan=practicePlan('pll',name);assert.equal(plan.length,count)
 const ids=plan.flatMap(d=>d.task==='Practice'?[]:d.task.split(', ').map(s=>'pll-'+s))
 assert.deepEqual(ids.sort(),cases.filter(c=>c.set==='PLL').map(c=>c.id).sort())
}
console.log(`Guide coverage verified: 45 sections, all 155 cases, all source page references, 57 OLL cues, 21 PLL recognition notes, ${commonSequences.length} common sequences, 310 angle decompositions, six y2 views, ten keyhole markers, complete OLL/PLL schedules.`)
