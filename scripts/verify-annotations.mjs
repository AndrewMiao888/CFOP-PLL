import assert from 'node:assert/strict'
import fs from 'node:fs'
import cube from '../app/lib/cube-model.js'
import { algorithmKey,autoMarkings,notationSegments,validMarkings,validMarkingBook,validStudyBoxes,annotatedText,moveTokens } from '../app/lib/algorithm-markings.js'
import { caseStudyBoxes, sectionStudyBoxes } from '../app/data/study-boxes.ts'
const cases=JSON.parse(fs.readFileSync('app/data/reference-cases.json','utf8'))
let checked=0
for(const item of cases){
 for(const alg of [item.algorithm,...item.alternatives,...(item.reference.solutions||[]).map(s=>s.algorithm)]){
  const marks=autoMarkings(alg,item.set)
  assert(validMarkings(marks,moveTokens(alg).length))
  const rebuilt=notationSegments(alg,item.set).map(s=>s.moves).join(' ')
  assert.equal(rebuilt,moveTokens(alg).join(' '),'Every move must survive annotations in order')
  assert.deepEqual(cube.apply(cube.solved(),rebuilt),cube.apply(cube.solved(),alg))
  checked++
 }
 const boxes=caseStudyBoxes(item)
 assert(validStudyBoxes(boxes),item.id)
 assert(boxes.some(b=>b.kind==='fingertrick'),`${item.id} needs a finger-trick box`)
 assert(boxes.some(b=>b.kind==='recognition'))
}
assert.deepEqual(autoMarkings("R U R' U' R' F R F'").map(m=>m.label),['Sexy','Sledge'])
assert.deepEqual(autoMarkings("F R U R' U' R U R' U' F'").map(m=>m.label),['Double Sexy'])
assert.deepEqual(autoMarkings("L' U' L U L F' L' F").map(m=>m.label),['Left Sexy','Left Sledge'])
assert.equal(algorithmKey("(Rw U2' Rw')"),"r U2 r'")
const alg="R U R' U' R' F R F'", custom=[{start:0,end:4,label:'My trigger',kind:'fingertrick',emphasis:true,regrip:true,note:'Left index push'}]
assert(validMarkingBook({[algorithmKey(alg)]:custom}))
assert.match(annotatedText(alg,'OLL',custom),/\* \{My trigger\} - Left index push/)
assert.equal(notationSegments(alg,'OLL',[]).length,1,'Explicitly removed marks must stay removed')
for(const bad of [[{...custom[0],start:-1}],[{...custom[0],end:99}],[custom[0],custom[0]],[{...custom[0],kind:'html'}]])assert.equal(validMarkings(bad,8),false)
assert.equal(validStudyBoxes([{id:'bad',kind:'tip',title:'x',body:1,moves:''}]),false)
assert(sectionStudyBoxes('oll','easy').some(b=>b.title==='Sexy'))
assert.equal(sectionStudyBoxes('f2l','lessons').length,6)
console.log(`Annotations verified: ${checked} sequences preserve every move; all 155 cases have valid teaching boxes; trigger detection, custom ranges, regrips and persistence validation passed.`)
