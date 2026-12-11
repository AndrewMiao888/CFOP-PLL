import assert from 'node:assert/strict'
import fs from 'node:fs'
import cube from '../app/lib/cube-model.js'

const catalog = JSON.parse(fs.readFileSync('app/data/reference-cases.json', 'utf8'))
const alg = id => catalog.find(item => item.id === id).algorithm
const move = (state, moves) => cube.normalize(cube.apply(state, moves))
const sides = ['F','R','B','L']
const orientation = state => Object.values(cube.facelets(state)).flat().map(c => c === 'U' ? 1 : 0).join('')
const permutation = state => Object.values(cube.facelets(state)).flat().join('')
const edges = state => [1,3,5,7].filter(i => cube.facelets(state).U[i] === 'U')
const ollIds = ['oll-45','oll-44',...Array.from({length:7},(_,i) => `oll-${21+i}`)]
const pllIds = ['pll-T','pll-Y','pll-Ua','pll-Ub','pll-H','pll-Z']
function closure(ids, key, limit) {
  const states = [cube.solved()], seen = new Set([key(states[0])])
  for(let i=0;i<states.length;i++) for(const turns of ['U',...ids.map(alg)]) {
    const next = move(cube.clone(states[i]), turns), value = key(next)
    assert(cube.inspect(next).f2lIntact, 'Course algorithm must preserve F2L')
    if (!seen.has(value)) { states.push(next); seen.add(value) }
    assert(states.length <= limit, 'Unexpected reachable state space')
  }
  assert.equal(states.length, limit)
  return states
}
const ollStates = closure(ollIds, orientation, 216)
for(const initial of ollStates) {
  const state = cube.clone(initial)
  if (!edges(state).length) move(state,alg('oll-45'))
  if (edges(state).length === 2) {
    const pattern=edges(state), line=pattern.includes(1)&&pattern.includes(7)||pattern.includes(3)&&pattern.includes(5)
    const id=line?'oll-45':'oll-44', target=edges(cube.caseState(alg(id))).join(',')
    for(let n=0;n<4 && edges(state).join(',')!==target;n++) move(state,'U')
    assert.equal(edges(state).join(','),target,'Match the taught edge holding angle')
    move(state,alg(id))
  }
  assert.equal(edges(state).length,4,'The first look must always produce a cross')
  if (!cube.inspect(state).oriented) {
    let recognized=false
    for(let n=0;n<4 && !recognized;n++) {
      const id=ollIds.slice(2).find(id=>orientation(cube.caseState(alg(id)))===orientation(state))
      if(id) { move(state,alg(id)); recognized=true } else move(state,'U')
    }
    assert(recognized,'Seven corner families must cover every oriented-edge state')
  }
  assert(cube.inspect(state).oriented && cube.inspect(state).f2lIntact)
}
const headlights=state=>{const f=cube.facelets(state);return sides.filter(s=>f[s][0]===f[s][2])}
const cornersAligned=state=>{const f=cube.facelets(state);return sides.every(s=>f[s][0]===s&&f[s][2]===s)}
const pllStates=closure(pllIds,permutation,288)
for(const initial of pllStates) {
  const state=cube.clone(initial), lights=headlights(state)
  if(lights.length===1) {
    for(let n=0;n<4 && !headlights(state).includes('L');n++) move(state,'U')
    move(state,alg('pll-T'))
  } else if(!lights.length) move(state,alg('pll-Y'))
  for(let n=0;n<4 && !cornersAligned(state);n++) move(state,'U')
  assert(cornersAligned(state),'T / Y and AUF must solve all corner permutations')
  if(cube.inspect(state).solved) continue
  const f=cube.facelets(state), solvedSides=sides.filter(s=>f[s][1]===s)
  let id
  if(solvedSides.length===1) {
    for(let n=0;n<4 && cube.facelets(state).B[1]!=='B';n++) move(state,'y')
    id=cube.facelets(state).F[1]==='R'?'pll-Ua':'pll-Ub'
  } else {
    const opposite={F:'B',B:'F',R:'L',L:'R'}
    id=sides.every(s=>f[s][1]===opposite[s])?'pll-H':'pll-Z'
  }
  let solved=false
  // Match the case's holding angle with y/U setup, then permit a final AUF.
  for(let y=0;y<4&&!solved;y++) for(let u=0;u<4&&!solved;u++) {
    const attempt=cube.clone(state)
    move(attempt,`${'y '.repeat(y)}${'U '.repeat(u)}${alg(id)}`)
    for(let auf=0;auf<4&&!solved;auf++) { solved=cube.inspect(attempt).solved; if(!solved) move(attempt,'U') }
  }
  assert(solved,`${id} must solve the recognized edge pattern`)
}
const h=cube.facelets(cube.caseState(alg('oll-21'))), pi=cube.facelets(cube.caseState(alg('oll-22')))
assert.equal(sides.filter(s=>h[s][0]==='U'&&h[s][2]==='U').length,2)
assert.equal(sides.filter(s=>pi[s][0]==='U'&&pi[s][2]==='U').length,1)
console.log('Verified two-look coverage: all 216 last-layer orientations and 288 oriented permutations, including dots, skips, holding angles and AUF.')
