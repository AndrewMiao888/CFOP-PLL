// Camera orientation is separate from the moves applied to the physical cube.
export function splitStartingAngle(algorithm) {
  const tokens=algorithm.trim().split(/\s+/).filter(Boolean)
  const angle=/^y(?:2|')?$/.test(tokens[0]||'')?tokens.shift():''
  return {angle,moves:tokens.join(' ')}
}
export function withStartingAngle(algorithm,angle) {
  if(!['', 'y', "y'", 'y2'].includes(angle))throw new Error('Invalid starting angle')
  return [angle,splitStartingAngle(algorithm).moves].filter(Boolean).join(' ')
}
export const angleDegrees=angle=>angle==='y'?90:angle==="y'"?-90:angle==='y2'?180:0
export const angleFront=angle=>angle==='y'?'red':angle==="y'"?'orange':angle==='y2'?'green':'blue'
