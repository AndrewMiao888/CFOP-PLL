import fs from 'node:fs'
import assert from 'node:assert/strict'
import cube from '../app/lib/cube-model.js'
import { address, faces } from '../app/lib/diagram.js'
import { f2lGroups, ollRows, pllRows, pllColorTurns } from './reference-algorithms.mjs'

const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const legacyF2L=read('app/data/f2l-cases.json'), legacyLL=read('app/data/cases.json')
const clean=a=>cube.canonical(a.trim())
const apply=(state,alg)=>cube.apply(cube.clone(state),alg)
const norm=s=>{cube.normalize(s);return s}
const identity=c=>c.s.filter(Boolean).sort().join('')
const pairKey=state=>JSON.stringify(state.filter(c=>['DFR','FR'].includes(identity(c))).sort((a,b)=>identity(a).localeCompare(identity(b))))
const canonicalPair=state=>[0,1,2,3].map(n=>pairKey(apply(state,Array(n).fill('U').join(' ')))).sort()[0]
const legacyMap=new Map(legacyF2L.map(c=>[canonicalPair(cube.caseState(c.algorithm)),c.id]))
const preview=state=>{const f=cube.facelets(state);return {U:f.U.join(''),...Object.fromEntries(['F','R','B','L'].map(s=>[s,f[s].slice(0,3).join('')]))}}
const at=(state,id)=>state.find(c=>c.p.join()===address(id[0],Number(id.slice(1))).join())
const muted=(state,pair)=>faces.flatMap(f=>Array.from({length:9},(_,i)=>f+i)).filter(id=>{const p=at(state,id),key=identity(p);return p.s.includes('U')||(!pieceSolved(state,key)&&![pair.split('').sort().join(''),('D'+pair).split('').sort().join('')].includes(key))})
const baseDiagram=state=>({faces:cube.facelets(state),rotation:0,arrows:[],palette:{},labels:false,focus:false,style:'guide'})
const solved=cube.solved()
const pieceSolved=(state,key)=>{const c=state.find(c=>identity(c)===key);return c&&c.s.every((s,i)=>!s||state.find(p=>p.s.filter(Boolean).length===1&&p.s[i])?.s[i]===s)}
const slotSolved=(state,slot)=>[slot.split('').sort().join(''),('D'+slot).split('').sort().join('')].every(key=>pieceSolved(state,key))
const slots=['FR','FL','BR','BL']
const errors=[]
const f2l=[]
for(const [group,page,raw] of f2lGroups) for(const [idx,line] of raw.trim().split('\n').entries()){
 const [name,setup,rawSolutions]=line.split('|')
 const state=apply(solved,setup)
 const solutions=rawSolutions.split(';').map((s,index)=>{
  const [label,alg]=s.split(':'),[slot,condition]=label.split('~')
  const final=apply(state,alg)
  const target=slots.find(p=>!slotSolved(state,p)&&slotSolved(final,p))
  const cross=['DF','DR','DB','DL'].every(p=>pieceSolved(final,p.split('').sort().join('')))
  if(!cross)errors.push(`${group} / ${name} / ${index+1}: cross broken: ${alg}`)
  return {slot,algorithm:clean(alg),...(condition?{condition}:{}),target,verified:!!target&&cross}
 })
 const initial=solutions.find(s=>s.verified&&!s.condition)||solutions[0], result=apply(state,initial.algorithm)
 if(!initial.verified)errors.push(`No verified solution: ${group} / ${name}`)
 const focusPair=slots.find(p=>!slotSolved(state,p)&&slotSolved(result,p))||initial.slot
 let id=`f2l-${group.startsWith('Edge in wrong')?'edge-wrong':'corner-wrong'}-${idx+1}`
 if(f2l.length<41){const turned=focusPair==='FL'?norm(apply(state,"y'")):state;id=legacyMap.get(canonicalPair(turned));if(!id)errors.push(`Unmapped ${name}`)}
 const extra=group.includes('wrong slot')
 let yaw=extra?(idx%2?325:35):(focusPair==='FL'?325:35)
 const diagramAngle=group==='Edge in wrong slot'&&[4,5,14,15,16,17].includes(idx)?'y2':''
 if(diagramAngle)yaw=215
 const keyhole=(group==='Corner in slot'&&[0,1].includes(idx))||(group==='Edge in slot'&&[0,2,3].includes(idx))||(group==='Connected pairs'&&[8,9].includes(idx))||(group==='Both pieces in slot'&&[0,1,4].includes(idx))
 const referencePage=page+((group==='Disconnected pairs'&&idx>=6)||(extra&&idx>=10)?1:0)
 f2l.push({id,set:'F2L',number:f2l.length+1,name,group,algorithm:initial.algorithm,alternatives:[],preview:preview(state),reference:{source:'f2l',page:referencePage,printedPage:String(referencePage-1),setup:clean(setup),solutions,focusPair,diagramAngle,tags:keyhole?['Keyhole potential']:[]},diagram:{...baseDiagram(state),muted:muted(state,focusPair),focusPair,view:{yaw,pitch:27}},description:`${group}. Follow the setup with white below and blue in front. Slot labels identify the insertion slot after any starting y rotation.`})
}
// OLL identities are invariant under U setup turns. Preserve stable standard IDs.
const ollKey=state=>[0,1,2,3].map(n=>{const f=cube.facelets(apply(state,Array(n).fill('U').join(' ')));return ['U','F','R','B','L'].map(s=>f[s].map(c=>c==='U'?'1':'0').join('')).join('')}).sort()[0]
const ollMap=new Map(legacyLL.filter(c=>c.set==='OLL').map(c=>[ollKey(cube.caseState(c.algorithm)),c]))
const oll=ollRows.trim().split('\n').map((line,index)=>{
 const [group,alias,alg,...alts]=line.split('|'),algorithm=clean(alg),state=cube.caseState(algorithm)
 const old=ollMap.get(ollKey(state));if(!old)errors.push(`Unmapped OLL ${alias}`)
 if(!cube.inspect(state).f2lIntact)errors.push(`OLL damages F2L ${alias}`)
 const alternativeChecks=alts.map(a=>{const final=norm(apply(state,a));return cube.inspect(final).oriented&&cube.inspect(final).f2lIntact})
 const page=index<11?2:index<23?3:index<35?4:index<45?5:6
 return {...old,set:'OLL',name:`OLL ${old?.number} · ${alias}`,group,algorithm,alternatives:alts.map(clean),preview:preview(state),reference:{source:'oll',page,alias,order:index,alternativeChecks},diagram:baseDiagram(state)}
})
const pll=pllRows.trim().split('\n').map((line,index)=>{
 const [group,name,alg,auf]=line.split('|'),algorithm=clean(alg),old=legacyLL.find(c=>c.id===`pll-${name}`)
 const state=cube.caseState(`${algorithm} ${auf}`)
 if(!cube.inspect(state).f2lIntact||!cube.inspect(state).oriented)errors.push(`Invalid PLL ${name}`)
 const colors=['#00bb00','#ffa500','#0000ff','#ee0000'], sides=['F','R','B','L']
 const palette={U:'#ffff00',D:'#ffffff',...Object.fromEntries(sides.map((face,i)=>[face,colors[(i-pllColorTurns[name]+4)%4]]))}
 const page=index<4?1:index<11?2:index<17?3:4
 const probability=['H','Na','Nb'].includes(name)?'1/72':['Z','E'].includes(name)?'1/36':'1/18'
 return {...old,set:'PLL',name:`${name} perm`,group,algorithm,alternatives:[],preview:preview(state),reference:{source:'pll',page,order:index,auf,probability},diagram:{...baseDiagram(state),palette}}
})
assert.equal(f2l.length,77);assert.equal(oll.length,57);assert.equal(pll.length,21)
assert.equal(new Set(f2l.map(c=>c.id)).size,77,'F2L ID mapping')
assert.equal(new Set(oll.map(c=>c.id)).size,57,'OLL ID mapping')
assert.equal(new Set(pll.map(c=>c.id)).size,21,'PLL ID mapping')
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
else {
 fs.writeFileSync('app/data/reference-cases.json',JSON.stringify([...f2l,...oll,...pll],null,2)+'\n')
 console.log(`Generated 155 reference cases, including ${f2l.reduce((n,c)=>n+c.reference.solutions.length,0)} F2L solutions. Legacy IDs preserved.`)
}
