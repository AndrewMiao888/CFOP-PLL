import assert from 'node:assert/strict'
import { zbllCases, zbllFamilies } from '../app/data/zbll-cases.ts'
import cube from '../app/lib/cube-model.js'
import { parseVideo, videoForCase } from '../app/utils/videos.ts'

const expected = { T: 72, U: 72, L: 72, Pi: 72, Sune: 72, 'Anti-Sune': 72, H: 40 }
const turn = /^[URFDLBMESxyzurfdlb](?:w)?(?:2'?|')?$/
const auf = ['', 'U', 'U2', "U'"]
const signatures = []
let algorithms = 0

assert.equal(zbllCases.length, 472)
assert.equal(new Set(zbllCases.map(item => item.id)).size, 472)
assert.deepEqual([...new Set(zbllCases.map(item => item.family))], [...zbllFamilies])
assert.equal(videoForCase('ZBLL').author, 'TheEliteCuber')
assert.equal(parseVideo(videoForCase('ZBLL').url)?.id, 'JaqKFIdqeGc')

for (const family of zbllFamilies) {
  assert.equal(zbllCases.filter(item => item.family === family).length, expected[family])
}

for (const item of zbllCases) {
  assert.equal(item.id, `zbll-${item.family.toLowerCase().replace(/[^a-z]/g, '')}-${String(item.number).padStart(2, '0')}`)
  assert.match(item.source, /^https:\/\/speedcubedb\.com\/a\/3x3\/ZBLL(?:T|U|L|Pi|S|AS|H)\/ZBLL_(?:T|U|L|Pi|S|AS|H)_\d+$/)
  assert(item.setup.split(/\s+/).every(move => turn.test(move)), `${item.id}: invalid setup move`)
  const setup = cube.normalize(cube.apply(cube.solved(), item.setup))
  const before = cube.inspect(setup)
  assert(before.f2lIntact, `${item.id}: setup breaks F2L`)
  const setupFaces = cube.facelets(setup)
  assert([1, 3, 5, 7].every(index => setupFaces.U[index] === 'U'), `${item.id}: setup does not preserve last-layer edge orientation`)
  signatures.push(auf.map(pre => {
    const state = cube.clone(setup)
    if (pre) cube.apply(state, pre)
    return Object.values(cube.facelets(state)).flat().join('')
  }).sort()[0])

  for (const [index, algorithm] of [item.algorithm, ...item.alternatives].entries()) {
    assert(algorithm.split(/\s+/).every(move => turn.test(move)), `${item.id} option ${index}: invalid move`)
    const solves = auf.some(pre => auf.some(post => {
      const state = cube.clone(setup)
      cube.apply(state, pre)
      cube.apply(state, algorithm)
      cube.apply(state, post)
      return cube.inspect(cube.normalize(state)).solved
    }))
    assert(solves, `${item.id} option ${index}: does not solve the source setup`)
    algorithms++
  }
}

assert.equal(new Set(signatures).size, 472, 'Every non-PLL ZBLL setup must be distinct after AUF')
assert.equal(algorithms, 1804)
console.log(`Verified 472 distinct SpeedCubeDB ZBLL diagrams and all ${algorithms} listed algorithms; the 21 PLLs complete 493 cases.`)
