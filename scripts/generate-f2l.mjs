import fs from 'node:fs'
import assert from 'node:assert/strict'
import cube from '../app/lib/cube-model.js'
const target = state => state.filter(c => ['DFR', 'FR'].includes(c.s.filter(Boolean).sort().join('')))
const key = state => JSON.stringify(target(state).sort((a,b) => a.s.filter(Boolean).length - b.s.filter(Boolean).length))
const canonical = state => [0,1,2,3].map(n => key(cube.apply(cube.clone(state), Array(n).fill('U').join(' ')))).sort()[0]
const macros = ['U', "U'", 'U2', "R U R'", "R U' R'", "R U2 R'", "F' U F", "F' U' F", "F' U2 F"]
const queue = [{ state: cube.solved(), alg: '' }], visited = new Set(), cases = new Map()
while(queue.length) {
  const node = queue.shift(), signature = key(node.state)
  if(visited.has(signature)) continue
  visited.add(signature)
  const identity = canonical(node.state)
  if(!cases.has(identity)) cases.set(identity, node)
  for(const alg of macros) queue.push({state:cube.apply(cube.clone(node.state),alg),alg:`${node.alg} ${alg}`.trim()})
}
assert.equal(visited.size, 150)
assert.equal(cases.size, 42)
cases.delete(canonical(cube.solved()))
const data = [...cases.values()].map(({state,alg},index) => {
  const pair = target(state), corner = pair.find(c => c.s.filter(Boolean).length === 3), edge = pair.find(c => c.s.filter(Boolean).length === 2)
  const cornerDown = corner.p[1] === -1, edgeDown = edge.p[1] === 0
  const group = cornerDown && edgeDown ? 'Both in slot' : cornerDown ? 'Corner in slot' : edgeDown ? 'Edge in slot' : corner.s[2] === 'D' ? 'White on top' : 'Pair in top layer'
  const algorithm = cube.canonical(cube.invert(alg)), f = cube.facelets(state)
  for(const c of state) if(c.p[1] < 1 && !(c.p[0] === 1 && c.p[2] === 1)) {
    const home = cube.solved().find(s => s.p.join() === c.p.join())
    assert.deepEqual(c.s, home.s, `F2L ${index + 1} must preserve the cross and other slots`)
  }
  assert(cube.inspect(cube.apply(cube.clone(state), algorithm)).solved)
  return {id:`f2l-${index+1}`,set:'F2L',number:index+1,name:`F2L ${String(index+1).padStart(2,'0')}`,group,algorithm,alternatives:[],preview:{U:f.U.join(''),F:f.F.slice(0,3).join(''),R:f.R.slice(0,3).join(''),B:f.B.slice(0,3).join(''),L:f.L.slice(0,3).join('')},description:`${group}. Solve the white–green–orange corner and green–orange edge into the front-right slot. Keep white on D and green on F. Cubeflow numbers its 41 cases in increasing trigger depth; other guides may use a different order.`}
})
fs.writeFileSync('app/data/f2l-cases.json',JSON.stringify(data,null,2)+'\n')
console.log(`Verified ${data.length} unique F2L cases from ${visited.size} pair configurations; cross and three slots preserved.`)
