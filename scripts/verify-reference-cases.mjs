import assert from 'node:assert/strict'
import fs from 'node:fs'
import cube from '../app/lib/cube-model.js'
import { toState, f2lGoal, diagramCells } from '../app/lib/diagram.js'
const data=JSON.parse(fs.readFileSync('app/data/reference-cases.json','utf8'))
assert.equal(data.length,155)
assert.equal(new Set(data.map(c=>c.id)).size,155)
for(const [set,count] of [['F2L',77],['OLL',57],['PLL',21]]) assert.equal(data.filter(c=>c.set===set).length,count)
const legacy=['f2l-cases','cases'].flatMap(file=>JSON.parse(fs.readFileSync(`app/data/${file}.json`,'utf8')))
for(const old of legacy)assert(data.some(c=>c.id===old.id),`Keep saved case ID ${old.id}`)
let verified=0, flagged=0
// Back strips read left-to-right from the supplied PLL guide (r/g/b/o).
const printedBack={Ua:'brb',Ub:'grg',H:'gbg',Z:'obo',Aa:'rgr',Ab:'bgo',E:'ogr',T:'ggr',F:'gbr',Ja:'bgg',Jb:'rrb',Ra:'rgb',Rb:'brg',Y:'bog',V:'brg',Na:'ggb',Nb:'bgg',Ga:'rob',Gb:'rgb',Gc:'rgb',Gd:'gbr'}
const colorCode={'#00bb00':'g','#ffa500':'o','#0000ff':'b','#ee0000':'r'}
for(const item of data){
 const faces=item.diagram.faces
 assert(Object.values(faces).every(f=>f.length===9))
 if(item.set==='F2L'){
  assert.deepEqual(cube.facelets(cube.apply(cube.solved(),item.reference.setup)),faces,item.name+' setup')
  assert(f2lGoal(faces,item.algorithm,item.reference.focusPair),`${item.name} main solution`)
  for(const solution of item.reference.solutions){
   const result=!!solution.target&&f2lGoal(faces,solution.algorithm,solution.target)
   assert.equal(result,solution.verified,`${item.name} ${solution.slot} verification label`)
   if(result)verified++;else flagged++
  }
  assert(item.diagram.muted.length>0)
  assert.equal(new Set(item.diagram.muted).size,item.diagram.muted.length)
 }else{
  const state=toState(faces)
  assert(cube.inspect(state).f2lIntact,`${item.id} F2L preserved`)
  cube.apply(state,`${item.algorithm} ${item.reference.auf||''}`);cube.normalize(state)
  assert(item.set==='PLL'?cube.inspect(state).solved:cube.inspect(state).oriented,`${item.id} algorithm and AUF match diagram`)
  if(item.set==='PLL') assert.equal(faces.B.slice(0,3).reverse().map(c=>colorCode[item.diagram.palette[c]]).join(''),printedBack[item.id.slice(4)],`${item.id} printed side colors`)
  for(let n=0;n<4;n++){const cells=diagramCells(faces,n,false,true);assert.equal(cells.length,21);assert.equal(new Set(cells.map(c=>c.id)).size,21)}
 }
}
console.log(`155 reference cases verified; ${verified} F2L alternatives solve their printed setup, ${flagged} reference alternatives clearly flagged for a holding-angle check.`)
