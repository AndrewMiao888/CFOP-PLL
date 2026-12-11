// Functional move annotations. These never alter the algorithm being executed.
export const markKinds = ['trigger', 'setup', 'insert', 'rotation', 'fingertrick']
export const boxKinds = ['fingertrick', 'tip', 'recognition', 'warning']
export const moveTokens = value => value.replace(/[′’]/g,"'").replace(/[()[\]]/g,' ').trim().split(/\s+/).filter(Boolean)
const normal = token => token.replace(/^([URFDLB])w/,(_,f)=>f.toLowerCase()).replace(/2'$/,'2')
export const algorithmKey = value => moveTokens(value).map(normal).join(' ')
export const triggerCatalog = [
 ['Double Sexy', "R U R' U' R U R' U'"],
 ['Double left Sexy', "L' U' L U L' U' L U"],
 ['Sune', "R U R' U R U2 R'"],
 ['Anti-Sune', "R U2 R' U' R U' R'"],
 ['Left Sune', "L' U' L U' L' U2 L"],
 ['Back Sune', "R' U' R U' R' U2 R"],
 ['Sexy', "R U R' U'"],
 ['Inverse Sexy', "U R U' R'"],
 ['Left Sexy', "L' U' L U"],
 ['Inverse left Sexy', "U' L' U L"],
 ['Back Sexy', "R' U' R U"],
 ['Left back Sexy', "L U L' U'"],
 ['Sledge', "R' F R F'"],
 ['Hedge', "F R' F' R"],
 ['Left Sledge', "L F' L' F"],
 ['Left Hedge', "F' L F L'"]
].map(([label,moves])=>({label,moves,tokens:moveTokens(moves)}))
const insertions = ["U R U' R'","U' L' U L","U' R' U R","U L U' L'","R U R'","R U' R'","L' U' L","L' U L","R' U R","R' U' R","L U' L'","L U L'","F R' F' R","F' L F L'"].map(moveTokens)
const matches=(tokens,at,pattern)=>pattern.every((v,i)=>tokens[at+i]===v)
const mark=(start,end,label,kind='trigger')=>({start,end,label,kind,emphasis:false,regrip:false,note:''})
export function autoMarkings(algorithm,set='') {
 const tokens=moveTokens(algorithm).map(normal), result=[]
 let insertStart=tokens.length
 if(set==='F2L')for(const pattern of insertions){
  const start=tokens.length-pattern.length
  if(start>=0&&matches(tokens,start,pattern)){insertStart=start;break}
 }
 for(let i=0;i<tokens.length;){
  if(i===insertStart){result.push(mark(i,tokens.length,'Easy insert','insert'));break}
  if(/^[xyz]/.test(tokens[i])){result.push(mark(i,i+1,'Holding angle','rotation'));i++;continue}
  const trigger=triggerCatalog.find(t=>i+t.tokens.length<=insertStart&&matches(tokens,i,t.tokens))
  if(trigger){result.push(mark(i,i+trigger.tokens.length,trigger.label));i+=trigger.tokens.length;continue}
  i++
 }
 if(set==='F2L'&&insertStart>0&&insertStart<tokens.length){
  let i=0
  while(i<insertStart){
   const existing=result.find(m=>m.start===i)
   if(existing){i=existing.end;continue}
   const start=i++
   while(i<insertStart&&!result.some(m=>m.start===i))i++
   result.push(mark(start,i,'Pair setup','setup'))
  }
 }
 return result.sort((a,b)=>a.start-b.start)
}
export function validMarkings(value,length=500) {
 if(!Array.isArray(value)||value.length>100)return false
 let end=0
 return [...value].sort((a,b)=>(a?.start??0)-(b?.start??0)).every(m=>{
  const valid=m&&Number.isInteger(m.start)&&Number.isInteger(m.end)&&m.start>=end&&m.end>m.start&&m.end<=length&&markKinds.includes(m.kind)&&typeof m.label==='string'&&m.label.length<=80&&typeof m.note==='string'&&m.note.length<=1000&&typeof m.emphasis==='boolean'&&typeof m.regrip==='boolean'
  if(valid)end=m.end
  return valid
 })
}
export function validMarkingBook(value){
 return value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length<=400&&Object.entries(value).every(([key,marks])=>key.length<=2000&&validMarkings(marks,moveTokens(key).length))
}
export function notationSegments(algorithm,set='',custom){
 const tokens=moveTokens(algorithm), marks=custom!==undefined&&validMarkings(custom,tokens.length)?custom:autoMarkings(algorithm,set), result=[]
 let i=0
 while(i<tokens.length){
  const current=marks.find(m=>m.start===i)
  if(current){result.push({...current,moves:tokens.slice(i,current.end).join(' ')});i=current.end}
  else {const start=i++;while(i<tokens.length&&!marks.some(m=>m.start===i))i++;result.push({start,end:i,moves:tokens.slice(start,i).join(' '),label:'',kind:'plain',emphasis:false,regrip:false,note:''})}
 }
 return result
}
export function annotatedText(algorithm,set='',custom){
 if(/[()[\]]/.test(algorithm))return algorithm.replace(/\s+/g,' ').trim()
 return notationSegments(algorithm,set,custom).map(s=>{
  const moves=s.kind==='insert'?`[${s.moves}]`:['setup','trigger'].includes(s.kind)?`(${s.moves})`:s.moves
  return `${moves}${s.regrip?' *':''}${s.label?` {${s.label}}`:''}${s.note?` - ${s.note}`:''}`
 }).join('  ')
}
export function validStudyBoxes(value){
 return Array.isArray(value)&&value.length<=40&&new Set(value.map(b=>b?.id)).size===value.length&&value.every(b=>b&&typeof b.id==='string'&&b.id.length<=100&&boxKinds.includes(b.kind)&&typeof b.title==='string'&&b.title.length<=150&&typeof b.body==='string'&&b.body.length<=6000&&typeof b.moves==='string'&&b.moves.length<=2000)
}
