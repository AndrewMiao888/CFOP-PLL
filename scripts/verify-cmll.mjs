import assert from 'node:assert/strict'
import { cmllCases, cmllFamilies } from '../app/data/cmll-cases.ts'
import cube from '../app/lib/cube-model.js'

assert.equal(cmllCases.length, 42)
assert.equal(new Set(cmllCases.map(item => item.id)).size, 42)
assert.deepEqual([...new Set(cmllCases.map(item => item.family))], [...cmllFamilies])
const token = /^[URFDLBMESxyzurfdlb](?:w)?(?:2'?|')?$/
const failures = []
const signatures = []
for (const item of cmllCases) {
  assert(item.moves.split(/\s+/).every(move => token.test(move)), `${item.id}: invalid move`)
  const state = cube.normalize(cube.apply(cube.solved(), item.moves))
  const faces = cube.facelets(state)
  for (const face of ['L', 'R']) if (!faces[face].slice(3).every(color => color === face)) failures.push(`${item.id}: ${face} block disrupted`)
  for (const face of ['F', 'B']) if (![3, 5, 6, 8].every(index => faces[face][index] === face)) failures.push(`${item.id}: ${face} block disrupted`)
  if (![0, 2, 3, 5, 6, 8].every(index => faces.D[index] === 'D')) failures.push(`${item.id}: bottom blocks disrupted`)
  const inverse = cube.caseState(item.moves)
  const auf = ['', 'U', 'U2', "U'"]
  signatures.push(auf.map(turn => {
    const f = cube.facelets(cube.apply(cube.clone(inverse), turn))
    return [...[0, 2, 6, 8].map(i => f.U[i]), ...['F', 'R', 'B', 'L'].flatMap(face => [f[face][0], f[face][2]])].join('')
  }).sort()[0])
}
assert.deepEqual(failures, [])
assert.equal(new Set(signatures).size, 42, 'Every CMLL entry must show a distinct corner case after AUF')
console.log('Verified 42 distinct CMLL corner cases with valid notation and preserved Roux side blocks.')
