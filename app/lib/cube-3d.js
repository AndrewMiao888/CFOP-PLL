import { address, faces } from './diagram.js'

const normals = { R:[1,0,0], L:[-1,0,0], U:[0,1,0], D:[0,-1,0], F:[0,0,1], B:[0,0,-1] }
const axes = { R:0, L:0, U:1, D:1, F:2, B:2 }
const sides = { R:1, L:-1, U:1, D:-1, F:1, B:-1 }
const radians = n => n * Math.PI / 180

export function turnPoint(point, move, progress) {
  if (!move) return point.slice()
  const axis = axes[move[0]], angle = -sides[move[0]] * Math.PI / 2 * (move.endsWith('2') ? 2 : move.endsWith("'") ? -1 : 1) * progress
  const a = (axis + 1) % 3, b = (axis + 2) % 3, result = point.slice()
  result[a] = point[a] * Math.cos(angle) - point[b] * Math.sin(angle)
  result[b] = point[a] * Math.sin(angle) + point[b] * Math.cos(angle)
  return result
}

// Orthographic projection of actual cubie surfaces. The same geometry drives
// editable diagrams, fractional face-turn animation, and vector PDF export.
export function cubePolygons(facelets, { yaw = 35, pitch = 27, move = '', progress = 0, guide = false, size = 3 } = {}) {
  const y = radians(yaw), p = radians(pitch), sy = Math.sin(y), cy = Math.cos(y), sp = Math.sin(p), cp = Math.cos(p)
  const project = ([x,y,z]) => ({ x:160 + (cy*x-sy*z)*55, y:150 + (sp*(sy*x+cy*z)-cp*y)*55, z:cp*(sy*x+cy*z)+sp*y })
  const surfaces = []
  const makeSurface = (position, face, half, offset, id, color) => {
    const normal = normals[face], axis = axes[face], a = (axis+1)%3, b=(axis+2)%3
    const moving = move && Math.sign(position[axes[move[0]]]) === sides[move[0]]
    const transform = point => moving ? turnPoint(point, move, progress) : point
    const n = transform(normal)
    if (cp*(sy*n[0]+cy*n[2])+sp*n[1] <= .0001) return
    const vertices = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v]) => {
      const point = position.slice(); point[axis] += normal[axis]*offset; point[a] += u*half; point[b] += v*half
      return project(transform(point))
    })
    const center = vertices.reduce((sum,v)=>({x:sum.x+v.x/4,y:sum.y+v.y/4,z:sum.z+v.z/4}),{x:0,y:0,z:0})
    surfaces.push({ id, face, index:id ? Number(id.slice(1)) : -1, color, vertices, points:vertices.map(v=>`${v.x.toFixed(3)},${v.y.toFixed(3)}`).join(' '), ...center, depth:center.z })
  }
  if (size === 2) {
    const coordinates = [-.75, .75]
    for (const x of coordinates) for (const y of coordinates) for (const z of coordinates) {
      for (const face of faces) makeSurface([x,y,z], face, .735, .735, '', null)
    }
    for (const face of faces) for (const i of [0, 2, 6, 8]) {
      const position = address(face, i).map(value => value * .75)
      makeSurface(position, face, guide ? .725 : .65, .741, face+i, facelets[face][i])
    }
  } else {
    for(let x=-1;x<=1;x++) for(let y=-1;y<=1;y++) for(let z=-1;z<=1;z++) {
      if (!x && !y && !z) continue
      for(const face of faces) makeSurface([x,y,z],face,.485,.485,'',null)
    }
    for(const face of faces) for(let i=0;i<9;i++) makeSurface(address(face,i),face,guide ? .482 : .425,.491,face+i,facelets[face][i])
  }
  return surfaces.sort((a,b)=>a.depth-b.depth)
}
