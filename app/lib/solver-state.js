export const faceOrder = ['U','R','F','D','L','B']
export const colorNames = { U:'Yellow', R:'Orange', F:'Green', D:'White', L:'Red', B:'Blue' }
export const blankFaces = () => Object.fromEntries(faceOrder.map(f=>[f,Array.from({length:9},(_,i)=>i===4?f:'_')]))
export const faceString = faces => faceOrder.map(f=>faces[f].join('')).join('')
const corners = [[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]]
const edges = [[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]]
const parity = values => values.reduce((sum,value,i)=>sum+values.slice(i+1).filter(other=>other<value).length,0)%2

export function validateCube(faces) {
  if (!faces || !faceOrder.every(f=>Array.isArray(faces[f])&&faces[f].length===9&&faces[f].every(c=>typeof c==='string'&&/^[URFDLB_]$/.test(c)))) return 'The cube entry is damaged. Clear it and enter the colors again.'
  if (!faceOrder.every(f=>faces[f][4]===f)) return 'Centers must stay fixed. Hold yellow up and green in front.'
  const input = faceString(faces), blanks = [...input].filter(c=>c==='_').length
  if(blanks) return `Color the remaining ${blanks} sticker${blanks===1?'':'s'} before solving.`
  const wrong = faceOrder.filter(f=>[...input].filter(c=>c===f).length!==9)
  if(wrong.length) return `Use exactly nine stickers of each color. Check ${wrong.map(f=>colorNames[f].toLowerCase()).join(', ')}.`
  const readPieces = positions => {
    const expected=positions.map(indices=>indices.map(i=>faceOrder[Math.floor(i/9)]))
    const permutation=[], orientation=[]
    for(const indices of positions) {
      const colors=indices.map(i=>input[i]); let found=false
      for(let piece=0;piece<expected.length&&!found;piece++) for(let turn=0;turn<colors.length&&!found;turn++) {
        if(colors.every((c,i)=>c===expected[piece][(i+turn)%colors.length])) {
          permutation.push(piece);orientation.push(turn);found=true
        }
      }
      if(!found) return null
    }
    if(new Set(permutation).size!==positions.length) return null
    return {permutation, orientation}
  }
  const e=readPieces(edges), c=readPieces(corners)
  if(!e) return 'An edge is missing, duplicated, or has an impossible color pair. Check the two-color pieces.'
  if(!c) return 'A corner is missing, duplicated, or has its colors reversed. Check the three-color pieces.'
  if(e.orientation.reduce((a,b)=>a+b,0)%2) return 'An edge is flipped. Recheck the edge colors; a single flipped edge cannot be solved with turns.'
  if(c.orientation.reduce((a,b)=>a+b,0)%3) return 'A corner is twisted. Recheck the corner colors; a single twisted corner cannot be solved with turns.'
  if(parity(e.permutation)!==parity(c.permutation)) return 'Two pieces are swapped. Recheck the face orientations and colors; this arrangement cannot be solved with turns.'
  return ''
}
