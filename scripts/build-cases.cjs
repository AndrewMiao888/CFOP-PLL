/* Build the compact, verified case catalog from the MIT licensed CFOP tracker data.
 * Source: https://github.com/linluiben/cfop-tracker (see CREDITS.md)
 */
const fs = require('node:fs')
const path = require('node:path')
const Algs = require('./source-algs.cjs')
const Cube = require('./source-cube.cjs')

const ollGroups = {
  dot: 'Dot cases',
  line: 'Line cases',
  lshape: 'L-shape cases',
  cross: 'Cross cases'
}

function ollGroup(facelets) {
  const edges = [1, 3, 5, 7].filter(i => facelets.U[i] === 'U')
  if (edges.length === 0) return ollGroups.dot
  if (edges.length === 4) return ollGroups.cross
  if ((edges.includes(1) && edges.includes(7)) || (edges.includes(3) && edges.includes(5))) return ollGroups.line
  return ollGroups.lshape
}

const cases = Algs.all().map(item => {
  const cube = Cube.caseState(item.alg)
  const faces = Cube.facelets(cube)
  const status = Cube.inspect(cube)
  if (!status.f2lIntact || (item.set === 'pll' && !status.oriented) || status.solved) {
    throw new Error(`Invalid ${item.id} base case`)
  }
  const verification = Cube.checkAlg(item.alg, item.alg, item.set)
  if (!verification.ok) throw new Error(`Algorithm fails for ${item.id}`)
  return {
    id: item.id,
    set: item.set.toUpperCase(),
    number: item.num || null,
    name: item.name,
    group: item.set === 'oll' ? ollGroup(faces) : item.group,
    algorithm: Cube.canonical(item.alg),
    alternatives: item.alts.map(Cube.canonical),
    preview: {
      U: faces.U.join(''),
      F: faces.F.slice(0, 3).join(''),
      R: faces.R.slice(0, 3).join(''),
      B: faces.B.slice(0, 3).join(''),
      L: faces.L.slice(0, 3).join('')
    }
  }
})

fs.writeFileSync(path.join(__dirname, '../app/data/cases.json'), JSON.stringify(cases, null, 2) + '\n')

const raw = fs.readFileSync(path.join(__dirname, 'source-cube.cjs'), 'utf8')
const start = raw.indexOf("  'use strict';")
const end = raw.lastIndexOf('  return {')
const body = raw.slice(start, end)
const exportsBody = raw.slice(end).replace(/^  return \{/, 'const CubeModel = {').replace(/\n\}\);\s*$/, '\nexport default CubeModel;\n')
const banner = `/* Cube state model adapted from the MIT licensed CFOP tracker.\n * https://github.com/linluiben/cfop-tracker — see CREDITS.md\n */\n`
fs.writeFileSync(path.join(__dirname, '../app/lib/cube-model.js'), banner + body + exportsBody)

console.log(`Generated ${cases.length} verified cases and cube model.`)
