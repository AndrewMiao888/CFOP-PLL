<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Cube3D from './Cube3D.vue'
import { ArrowRight, Check, CircleAlert, ChevronLeft, ChevronRight, Copy, Download, Eraser, LockKeyhole, Paintbrush, Pause, Play, Plus, RotateCcw, Shuffle, Undo2, WandSparkles, X } from '@lucide/vue'
import { cubeModel, stickerColors } from '~/utils/cube'
import type { Facelets, FaceName } from '~/utils/cube'
import { toState } from '~/utils/diagram'
import { downloadSolutionPdf } from '~/utils/pdf'
// @ts-ignore Pure validation is shared with the worker and Node verification.
import { blankFaces, validateCube, colorNames as names } from '~/lib/solver-state.js'

type Snapshot = { faces:Facelets; scramble:string[] }
const faces=ref<Facelets>(blankFaces() as Facelets)
const colorNames:Record<string,string>=names
const order:FaceName[]=['F','R','B','L','U','D'], colors:FaceName[]=['U','R','F','D','L','B']
const brush=ref('U'), history=ref<Snapshot[]>([]), camera=ref({yaw:35,pitch:27})
const paintMode=ref<'cube'|'face'>('cube'), selectedFace=ref<FaceName>('F'), rotateOnly=ref(false)
const upperNeighbor:Record<FaceName,FaceName>={F:'U',R:'U',B:'U',L:'U',U:'B',D:'F'}
let cameraFrame=0
const status=ref<'idle'|'preparing'|'searching'|'ready'|'error'>('idle')
const errorMessage=ref(''), attempted=ref(false), solution=ref<string[]>([]), stepIndex=ref(0), copied=ref(false), playing=ref(false)
const scramble=ref<string[]>([]), scrambleCopied=ref(false)
const activeTurn=ref(''), turnProgress=ref(0), elapsed=ref(0)
const cubePanel=ref<HTMLElement|null>(null)
let worker:Worker|null=null, job=0, frame=0
let playTimer:ReturnType<typeof setTimeout>|null=null, clock:ReturnType<typeof setInterval>|null=null
const clone=(value:Facelets):Facelets=>JSON.parse(JSON.stringify(value))
const counts=computed(()=>Object.fromEntries(colors.map(c=>[c,Object.values(faces.value).flat().filter(s=>s===c).length])) as Record<FaceName,number>)
const filled=computed(()=>Object.values(faces.value).flat().filter(c=>c!=='_').length-6)
const busy=computed(()=>status.value==='preparing'||status.value==='searching')
const overfull=computed(()=>colors.filter(color=>counts.value[color]>9))
const inputIssue=computed(()=>overfull.value.length
  ? `Use exactly nine stickers of each color, including the center. There are too many ${overfull.value.map(c=>colorNames[c]!.toLowerCase()).join(' and ')} stickers.`
  : filled.value===48 || attempted.value ? validateCube(faces.value) as string : '')
const solvable=computed(()=>filled.value===48&&!inputIssue.value)
const cubeFaces=computed(()=>cubeModel.facelets(cubeModel.apply(toState(faces.value),solution.value.slice(0,stepIndex.value).join(' '))))
const currentMove=computed(()=>solution.value[stepIndex.value]||'')
const faceNames:Record<string,string>={U:'top',D:'bottom',R:'right',L:'left',F:'front',B:'back'}
const faceTitle:Record<FaceName,string>={F:'Front',R:'Right',B:'Back',L:'Left',U:'Top',D:'Bottom'}
const faceViews:Record<FaceName,{yaw:number;pitch:number}>={F:{yaw:20,pitch:18},R:{yaw:70,pitch:18},B:{yaw:200,pitch:18},L:{yaw:290,pitch:18},U:{yaw:35,pitch:65},D:{yaw:35,pitch:-65}}
function showFace(face:FaceName){
  selectedFace.value=face
  cancelAnimationFrame(cameraFrame)
  const start={...camera.value}, target=faceViews[face], delta=((target.yaw-start.yaw+540)%360)-180
  const begun=performance.now(), duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:340
  const tick=(now:number)=>{const t=duration?Math.min(1,(now-begun)/duration):1,e=t*t*(3-2*t);camera.value={yaw:(start.yaw+delta*e+360)%360,pitch:start.pitch+(target.pitch-start.pitch)*e};if(t<1)cameraFrame=requestAnimationFrame(tick)}
  cameraFrame=requestAnimationFrame(tick)
}
function orbitView(value:{yaw:number;pitch:number}){cancelAnimationFrame(cameraFrame);camera.value=value}
function nextFace(direction=1){showFace(order[(order.indexOf(selectedFace.value)+direction+6)%6]!)}
function nextUnpaintedFace(){const from=order.indexOf(selectedFace.value);for(let i=1;i<=6;i++){const face=order[(from+i)%6]!;if(faces.value[face].includes('_')){showFace(face);return}}}
function paintShortcut(event:KeyboardEvent){
  if(status.value==='ready'||event.ctrlKey||event.metaKey||event.altKey||(event.target instanceof HTMLElement&&event.target.closest('input,textarea,select,[contenteditable=true]')))return
  const color=colors[Number(event.key)-1];if(color){brush.value=color;event.preventDefault()}
}
function instruction(move:string){return `Turn the ${faceNames[move[0]||'']} face ${move.endsWith('2')?'halfway (180°)':move.endsWith("'")?'counterclockwise':'clockwise'}.`}
function stopPlayback(){playing.value=false;if(playTimer)clearTimeout(playTimer);playTimer=null}
function cancelTurn(){cancelAnimationFrame(frame);activeTurn.value='';turnProgress.value=0}
function stopClock(){if(clock)clearInterval(clock);clock=null}
function invalidate(){job++;worker?.terminate();worker=null;stopClock();stopPlayback();cancelTurn();solution.value=[];stepIndex.value=0;status.value='idle';errorMessage.value='';copied.value=false;attempted.value=false}
function remember(){history.value.push({faces:clone(faces.value),scramble:[...scramble.value]});if(history.value.length>100)history.value.shift()}
function paint(id:string){
  // Playback shows a transformed cube. Only the original input may be painted.
  if(status.value==='ready'||! /^[URFDLB][0-8]$/.test(id)||id.endsWith('4'))return
  const face=id[0] as FaceName,index=Number(id[1])
  if(faces.value[face][index]===brush.value)return
  remember();faces.value[face][index]=brush.value
}
function undo(){const previous=history.value.pop();if(previous){faces.value=previous.faces;scramble.value=previous.scramble}}
function clear(){remember();faces.value=blankFaces() as Facelets}
function editColors(){invalidate();cancelAnimationFrame(cameraFrame);camera.value={yaw:35,pitch:27}}
function generateScramble(){
  const moves=cubeModel.scramble(20).split(/\s+/)
  remember();faces.value=cubeModel.facelets(cubeModel.apply(cubeModel.solved(),moves.join(' ')))
  scramble.value=moves;camera.value={yaw:35,pitch:27}
}
function solve(){
  invalidate();attempted.value=true
  if(validateCube(faces.value)){status.value='error';return}
  status.value='preparing';elapsed.value=0
  const started=Date.now(),currentJob=++job
  clock=setInterval(()=>{elapsed.value=Math.floor((Date.now()-started)/1000)},1000)
  try {
    worker=new Worker(new URL('../workers/solver.worker.ts',import.meta.url),{type:'module'})
    worker.onmessage=({data})=>{
      if(currentJob!==job)return
      if(data.type==='preparing'||data.type==='searching')status.value=data.type
      if(data.type==='solution'){
        solution.value=data.moves;status.value='ready';stopClock();worker?.terminate();worker=null
        camera.value={yaw:35,pitch:27}
        nextTick(()=>cubePanel.value?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'}))
      }
      if(data.type==='error'){status.value='error';errorMessage.value=data.message;stopClock();worker?.terminate();worker=null}
    }
    worker.onerror=()=>{if(currentJob!==job)return;status.value='error';errorMessage.value='The solver could not start. Reload and try again.';stopClock();worker?.terminate();worker=null}
    worker.postMessage({faces:clone(faces.value)})
  }catch{status.value='error';errorMessage.value='The solver could not start in this browser. Reload and try again.';stopClock()}
}
function animate(direction:number){
  if(activeTurn.value)return
  const move=direction>0?solution.value[stepIndex.value]:solution.value[stepIndex.value-1]
  if(!move){stopPlayback();return}
  activeTurn.value=direction>0?move:cubeModel.invert(move);turnProgress.value=0
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:650,started=performance.now()
  const tick=(now:number)=>{
    const fraction=duration?Math.min(1,(now-started)/duration):1
    turnProgress.value=fraction*fraction*(3-2*fraction)
    if(fraction<1){frame=requestAnimationFrame(tick);return}
    stepIndex.value+=direction;activeTurn.value='';turnProgress.value=0
    if(playing.value&&stepIndex.value<solution.value.length)playTimer=setTimeout(()=>animate(1),550)
    else stopPlayback()
  }
  frame=requestAnimationFrame(tick)
}
function togglePlayback(){if(playing.value){stopPlayback();return}if(stepIndex.value>=solution.value.length)stepIndex.value=0;playing.value=true;animate(1)}
function jump(step:number){stopPlayback();cancelTurn();stepIndex.value=step}
async function copy(kind:'solution'|'scramble'){
  try{await navigator.clipboard.writeText((kind==='solution'?solution.value:scramble.value).join(' '));if(kind==='solution')copied.value=true;else scrambleCopied.value=true}
  catch{errorMessage.value='Select the moves to copy them; clipboard access is unavailable.'}
}
watch(faces,()=>{invalidate();scramble.value=[];try{localStorage.setItem('cubeflow-solver-v1',JSON.stringify(faces.value))}catch{/* Solving works without storage. */}},{deep:true,flush:'sync'})
watch(scramble,()=>{scrambleCopied.value=false;try{localStorage.setItem('cubeflow-solver-scramble-v1',JSON.stringify(scramble.value))}catch{/* Optional draft storage. */}},{flush:'sync'})
onMounted(()=>{
  window.addEventListener('keydown',paintShortcut)
  try{
    const saved=JSON.parse(localStorage.getItem('cubeflow-solver-v1')||'null')
    const savedScramble=JSON.parse(localStorage.getItem('cubeflow-solver-scramble-v1')||'null')
    if(saved&&colors.every(f=>Array.isArray(saved[f])&&saved[f].length===9&&saved[f][4]===f&&saved[f].every((c:unknown)=>typeof c==='string'&&/^[URFDLB_]$/.test(c)))){
      faces.value=saved
      if(Array.isArray(savedScramble)&&savedScramble.length===20&&savedScramble.every(m=>typeof m==='string'&&/^[URFDLB](?:2|')?$/.test(m))){
        const restored=cubeModel.facelets(cubeModel.apply(cubeModel.solved(),savedScramble.join(' ')))
        if(colors.every(f=>restored[f].join('')===saved[f].join('')))scramble.value=savedScramble
      }
    }
  }catch{/* Ignore unreadable drafts. */}
})
onBeforeUnmount(()=>{window.removeEventListener('keydown',paintShortcut);cancelAnimationFrame(cameraFrame);job++;worker?.terminate();stopClock();stopPlayback();cancelTurn()})
</script>
<template>
  <div class="manual-solver" :class="{'has-solution':status==='ready'}">
    <div class="solver-workflow" aria-label="Solving steps"><span :class="{active:status!=='ready'&&!busy}"><b>01</b> Paint your cube</span><i /><span :class="{active:busy}"><b>02</b> Calculate</span><i /><span :class="{active:status==='ready'}"><b>03</b> Follow the turns</span></div>
    <div class="manual-solver-grid">
      <section ref="cubePanel" class="solver-3d-card" aria-label="Interactive cube">
        <div class="color-entry-heading"><div><span class="eyebrow">{{ status==='ready'?'YOUR SOLVE, IN MOTION':'TAP A COLOR. PAINT A STICKER.' }}</span><h2>{{ status==='ready'?'Watch every turn.':'Make it match.' }}</h2></div><button v-if="status==='ready'" type="button" class="secondary-button edit-colors" @click="editColors"><Paintbrush :size="15" /> Edit colors</button><span v-else class="sticker-counter">{{ filled }}<small> / 48</small></span></div>
        <template v-if="status!=='ready'">
          <p class="entry-intro">Hold yellow up, green in front and orange on the right. Choose a color, tap stickers, then drag to reach every face.</p>
          <div class="solver-palette" role="group" aria-label="Sticker paint colors"><button v-for="color in colors" :key="color" type="button" :aria-label="`Paint ${(colorNames[color] || color).toLowerCase()}`" :aria-pressed="brush===color" :class="{active:brush===color,over:counts[color]>9}" @click="brush=color"><span class="color-dot" :style="{background:stickerColors[color]}"><Check v-if="brush===color" :size="17" /></span><span>{{ colorNames[color] }}<small>{{ counts[color] }} / 9</small></span></button></div>
          <div class="active-brush"><span :style="{background:stickerColors[brush]||'#dbe3eb'}" />{{ brush==='_'?'Erasing stickers':`Painting ${colorNames[brush]?.toLowerCase()}` }}<span class="brush-hint">Centers are fixed</span></div>
        </template>
        <div v-else class="cube-playback-caption" aria-live="polite"><span>{{ stepIndex>=solution.length?'SOLVED':`MOVE ${stepIndex+1} OF ${solution.length}` }}</span><strong>{{ stepIndex>=solution.length?'Nicely done.':currentMove }}</strong></div>
        <p v-if="status==='ready' && currentMove" class="cube-turn-instruction">{{ instruction(currentMove) }}</p>
        <div v-if="status!=='ready'" class="paint-mode-switch" role="group" aria-label="Color entry mode"><button :class="{active:paintMode==='cube'}" :aria-pressed="paintMode==='cube'" @click="paintMode='cube'">Paint in 3D</button><button :class="{active:paintMode==='face'}" :aria-pressed="paintMode==='face'" @click="paintMode='face'">Face by face</button></div>
        <section v-if="paintMode==='face'&&status!=='ready'" class="face-painter" aria-label="Large face painter"><div class="face-painter-heading"><button aria-label="Previous face" @click="nextFace(-1)"><ChevronLeft :size="20" /></button><div><strong>{{ faceTitle[selectedFace] }} face</strong><small>{{ faces[selectedFace].filter(c=>c!=='_').length-1 }} of 8 stickers painted</small></div><button aria-label="Next face" @click="nextFace(1)"><ChevronRight :size="20" /></button></div><div class="face-grid"><button v-for="(color,index) in faces[selectedFace]" :key="index" :disabled="index===4" :data-face-sticker="selectedFace+index" :aria-label="`${faceTitle[selectedFace]} sticker ${index+1}: ${colorNames[color]||'unpainted'}${index===4?', fixed center':''}`" :style="{background:stickerColors[color]||'#cbd3df'}" @click="paint(selectedFace+index)"><LockKeyhole v-if="index===4" :size="21" /><Plus v-else-if="color==='_'" :size="20" /></button></div><p class="face-painter-hint">Look straight at the <b>{{ colorNames[selectedFace]?.toLowerCase() }} center</b>. Keep the <b>{{ colorNames[upperNeighbor[selectedFace]]?.toLowerCase() }} center</b> beyond its top edge. Paint the eight surrounding stickers.</p><button v-if="filled<48" class="text-button" @click="nextUnpaintedFace">Next unfinished face <ArrowRight :size="15" /></button></section>
        <Cube3D v-show="paintMode==='cube'||status==='ready'" :faces="cubeFaces" label="Solver 3D cube" controls :interactive="status!=='ready'&&!rotateOnly" lock-centers paint-hints :color-names="colorNames" :view="camera" :move="activeTurn" :progress="turnProgress" @sticker="paint" @view="orbitView" />
          <div v-if="status==='ready' && solution.length" class="playback-row"><button type="button" class="round-control" aria-label="Previous move" :disabled="!stepIndex||!!activeTurn" @click="stopPlayback();animate(-1)"><ChevronLeft :size="20" /></button><button type="button" class="play-control" @click="togglePlayback"><Pause v-if="playing" :size="17" /><Play v-else :size="17" />{{ playing?'Pause':'Play moves' }}</button><button type="button" class="round-control" aria-label="Next move" :disabled="stepIndex>=solution.length||!!activeTurn" @click="stopPlayback();animate(1)"><ChevronRight :size="20" /></button><button type="button" class="round-control" aria-label="Restart solution" @click="jump(0)"><RotateCcw :size="17" /></button></div>
        <label v-if="paintMode==='cube'&&status!=='ready'" class="orbit-only"><input v-model="rotateOnly" type="checkbox" /> Rotate only · pause sticker painting</label>
        <div class="solver-face-views" role="group" aria-label="Show a cube face"><button v-for="face in order" :key="face" type="button" :aria-label="`Show ${faceTitle[face].toLowerCase()} face`" :class="{active:selectedFace===face}" :aria-pressed="selectedFace===face" @click="showFace(face)"><span :style="{background:stickerColors[face]}" />{{ faceTitle[face] }}<Check v-if="!faces[face].includes('_')" :size="11" /></button></div>
        <div v-if="status!=='ready'" class="paint-actions"><button type="button" :class="{active:brush==='_'}" :aria-pressed="brush==='_'" @click="brush='_'"><Eraser :size="15" /> Erase</button><button type="button" :disabled="!history.length" @click="undo"><Undo2 :size="15" /> Undo</button><button type="button" @click="clear"><RotateCcw :size="14" /> Clear cube</button></div>
        <p v-else class="solver-view-note">View controls only rotate the preview. Keep your real cube’s original front and top while following the moves.</p>
      </section>
      <div class="solver-visual-column">
        <section v-if="status!=='ready'" class="surface-card solver-check-card">
          <span class="eyebrow">A LITTLE SETUP. A SHORT SOLVE.</span><h2>Ready when you are.</h2>
          <p class="solver-setup-note">Hold your cube with <strong>yellow on top</strong>, <strong>green in front</strong> and <strong>orange on the right</strong>. Match every sticker, including the back and bottom.</p>
          <div class="cube-holding-guide"><span><i :style="{background:stickerColors.U}" /> U · Top</span><span><i :style="{background:stickerColors.F}" /> F · Front</span><span><i :style="{background:stickerColors.R}" /> R · Right</span></div>
          <div class="input-progress" role="progressbar" aria-label="Stickers painted" :aria-valuenow="filled" :aria-valuemin="0" :aria-valuemax="48"><span :style="{width:`${filled/48*100}%`}" /></div>
          <div class="cube-validation" :class="inputIssue?'is-invalid':solvable?'is-valid':'is-incomplete'" :role="inputIssue?'alert':'status'" aria-live="polite" aria-atomic="true"><CircleAlert v-if="inputIssue" :size="21" /><Check v-else-if="solvable" :size="21" /><Paintbrush v-else :size="21" /><div><strong>{{ inputIssue?'Check your colors again':solvable?'This cube is solvable':`${48-filled} stickers left to paint` }}</strong><p>{{ inputIssue ? `${inputIssue} ${filled===48?'This color arrangement cannot be solved. Match it to your real cube and check again.':''}` : solvable?'All six colors and every piece check out. Calculate your solution below.':'Paint all six faces. Each color needs nine stickers, including its fixed center.' }}</p></div></div>
          <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
          <div v-if="busy" class="solver-search-state" role="status"><BrandMark :size="25" loading /><div><strong>{{ status==='preparing'?'Preparing the solver…':'Searching for 20 moves or fewer…' }}</strong><p>{{ elapsed>3?`${elapsed}s · Difficult states can take longer. You can cancel anytime.`:'Calculating on your device.' }}</p></div><button type="button" aria-label="Cancel search" @click="invalidate"><X :size="18" /></button></div>
          <button v-else type="button" class="primary-button solver-submit" @click="solve"><WandSparkles :size="18" /> Solve this cube <ArrowRight :size="17" /></button>
          <div class="solver-promise"><span>≤20 <small>moves to solve</small></span><span>3D <small>every turn shown</small></span></div>
          <p class="entry-footnote"><LockKeyhole :size="12" /> Your colors are saved on this device.</p>
        </section>
        <section v-else class="surface-card solution-card" aria-label="Calculated solution">
          <div class="solution-header"><div><span class="eyebrow">CALCULATED & CHECKED</span><h2>{{ solution.length ? `${solution.length} moves to solved` : 'Your cube is already solved' }}</h2></div><span class="success-pill"><Check :size="14" /> Verified</span></div>
          <div v-if="solution.length" class="solution-current"><div class="solution-current-top"><span>{{ stepIndex>=solution.length?'COMPLETE':`NEXT TURN · ${String(stepIndex+1).padStart(2,'0')}` }}</span><span>{{ stepIndex }} / {{ solution.length }}</span></div><div class="solution-current-main"><strong>{{ stepIndex>=solution.length?'Solved!':currentMove }}</strong><p>{{ stepIndex>=solution.length?'Every sticker is home.':instruction(currentMove) }}</p></div><div class="solution-progress"><span :style="{width:`${stepIndex/solution.length*100}%`}" /></div></div>
          <div class="move-sequence" aria-label="Solution moves"><button v-for="(move,index) in solution" :key="index" type="button" :aria-label="`Go to move ${index+1}: ${move}`" :aria-current="index===stepIndex?'step':undefined" :class="{'is-done':index<stepIndex,'is-current':index===stepIndex}" @click="jump(index)">{{ move }}</button></div>
          <p class="solution-metric">Hold yellow up and green in front. A half turn like R2 counts as one move. Turn clockwise as you look directly at that face.</p>
          <div class="solution-actions"><button v-if="solution.length" type="button" class="secondary-button" @click="copy('solution')"><Check v-if="copied" :size="16" /><Copy v-else :size="16" />{{ copied?'Copied':'Copy moves' }}</button><button type="button" class="secondary-button" @click="downloadSolutionPdf(faces,solution)"><Download :size="16" /> Download PDF</button></div>
          <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
        </section>
        <section class="surface-card scramble-card" aria-label="Practice scramble">
          <div class="scramble-heading"><span class="scramble-icon"><Shuffle :size="19" /></span><div><span class="eyebrow">GIVE IT A SPIN</span><h3>A fresh 20-move scramble.</h3></div></div>
          <p>{{ scramble.length?'Start with a solved cube, yellow up and green in front. Apply these 20 moves to match the loaded practice cube.':'Generate a practice cube and load it into the painter. Undo brings back your previous colors.' }}</p>
          <div v-if="scramble.length" class="scramble-notation" aria-label="20-move scramble"><span v-for="(move,index) in scramble" :key="index">{{ move }}</span></div>
          <div class="scramble-actions"><button type="button" class="secondary-button" :disabled="busy" @click="generateScramble"><Shuffle :size="15" />{{ scramble.length?'New 20-move scramble':'Generate 20-move scramble' }}</button><button v-if="scramble.length" type="button" class="text-button" @click="copy('scramble')"><Check v-if="scrambleCopied" :size="15" /><Copy v-else :size="15" />{{ scrambleCopied?'Copied':'Copy scramble' }}</button></div>
        </section>
      </div>
    </div>
  </div>
</template>
