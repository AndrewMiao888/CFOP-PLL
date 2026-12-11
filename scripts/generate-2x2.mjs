/** Snapshot verified 2×2 algorithms from J Perm and SpeedCubeDB for offline use. */
import { readFile, writeFile } from 'node:fs/promises'
import cube from '../app/lib/cube-model.js'

const cached = process.argv.includes('--cached')
const cacheDir = 'output/2x2-source'
const sources = {
  oll: 'https://www.jperm.net/lib/2x2oll.js',
  pbl: 'https://www.jperm.net/lib/2x2pbl.js',
  cll: 'https://www.jperm.net/lib/2x2cll.js',
  eg1: 'https://www.jperm.net/lib/2x2eg-1.js',
  eg2: 'https://speedcubedb.com/a/2x2/EG2',
}

async function source(key, filename) {
  if (cached) return readFile(`${cacheDir}/${filename}`, 'utf8')
  const response = await fetch(sources[key])
  if (!response.ok) throw new Error(`${sources[key]} returned ${response.status}`)
  return response.text()
}

function fromJPerm(js, set, sourceUrl) {
  const cases = [...js.matchAll(/\{name:"([^"]+)",alg:\["([^"]+)"[^}]*\}/g)].map((match, index) => {
    const group = match[0].match(/group:"([^"]+)"/)?.[1] || 'Top face complete'
    const name = match[1]
    return { id: `${set}-${index + 1}`, group, name, algorithm: match[2], source: sourceUrl }
  })
  return cases
}

function fromSpeedCubeDB(html) {
  const matches = [...html.matchAll(/class="row singlealgorithm g-0" data-subgroup="([^"]*)" data-alg="([^"]*)"/g)]
  return matches.map((match, index) => {
    const block = html.slice(match.index, matches[index + 1]?.index ?? html.length)
    const alternatives = [...block.matchAll(/<div class="formatted-alg">([\s\S]*?)<\/div>/g)]
      .map(item => item[1].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim())
    const algorithm = alternatives.find(item => {
      const faces = cube.facelets(cube.caseState(item))
      return [0, 2, 6, 8].every(sticker => faces.D[sticker] === 'D')
    })
    if (!algorithm) throw new Error(`No EG-2 algorithm preserves the first face for ${match[2]}`)
    return {
      id: `eg2-${index + 1}`,
      group: match[1] === 'AS' ? 'Antisune' : match[1] === 'S' ? 'Sune' : match[1],
      name: match[2].replace(/^EG2 /, ''),
      algorithm,
      source: 'https://speedcubedb.com/a/2x2/EG2',
    }
  })
}

const [ollJs, pblJs, cllJs, eg1Js, eg2Html] = await Promise.all([
  source('oll', '2x2oll.js'), source('pbl', '2x2pbl.js'), source('cll', '2x2cll.js'),
  source('eg1', '2x2eg-1.js'), source('eg2', 'EG2.html'),
])
const oll = fromJPerm(ollJs, 'ortega-oll', 'https://www.jperm.net/algs/2x2/oll')
const pbl = fromJPerm(pblJs, 'ortega-pbl', 'https://www.jperm.net/algs/2x2/pbl')
const cll = fromJPerm(cllJs, 'cll', 'https://www.jperm.net/algs/2x2/cll')
const eg1 = fromJPerm(eg1Js, 'eg1', 'https://www.jperm.net/algs/2x2/eg-1')
const eg2 = fromSpeedCubeDB(eg2Html)

const pblByName = Object.fromEntries(pbl.map(item => [item.name, item]))
const oppositeTop = pblByName['Diag U']?.algorithm
const adjacentDiagonal = pblByName['Adj/Diag']?.algorithm
const diagonalDiagonal = pblByName['Diag/Diag']?.algorithm
if (!oppositeTop || !adjacentDiagonal || !diagonalDiagonal) throw new Error('The PBL source is missing an EG-2 finish')
eg2.push(
  { id: 'eg2-41', group: 'Top face complete', name: 'Solved top', algorithm: `x2 ${oppositeTop} x2`, source: 'https://www.jperm.net/algs/2x2/pbl' },
  { id: 'eg2-42', group: 'Top face complete', name: 'Adjacent top', algorithm: adjacentDiagonal, source: 'https://www.jperm.net/algs/2x2/pbl' },
  { id: 'eg2-43', group: 'Top face complete', name: 'Diagonal top', algorithm: diagonalDiagonal, source: 'https://www.jperm.net/algs/2x2/pbl' },
)

const sets = { oll, pbl, cll, eg1, eg2 }
const expected = { oll: 7, pbl: 5, cll: 42, eg1: 43, eg2: 43 }
for (const [key, cases] of Object.entries(sets)) {
  if (cases.length !== expected[key]) throw new Error(`${key}: ${cases.length} cases; expected ${expected[key]}`)
  for (const item of cases) {
    const tokens = cube.parse(item.algorithm)
    if (!tokens.length || tokens.length !== item.algorithm.replace(/[()[\]]/g, ' ').trim().split(/\s+/).length) {
      throw new Error(`${item.id}: unrecognized notation ${item.algorithm}`)
    }
  }
}
await writeFile('app/data/two-by-two-cases.json', `${JSON.stringify(sets, null, 2)}\n`)
console.log(Object.fromEntries(Object.entries(sets).map(([key, cases]) => [key, cases.length])))
