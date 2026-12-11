<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowLeft, ArrowRight, Check, Copy, Download, Eraser, Move, Paintbrush, Redo2, RotateCcw, Undo2, X } from '@lucide/vue'
import { referenceSources } from '~/utils/case-data'
import type { CubeCase, SlotSolution } from '~/utils/case-data'
import type { CasePersonalization, DiagramData, DiagramArrow, F2LPair } from '~/utils/diagram'
import { newDiagram, caseDiagram, guideColors, pllColors, f2lGoal, swapPieces, orientPiece, toState } from '~/utils/diagram'
import { cubeModel, isValidAlgorithm, stickerColors } from '~/utils/cube'
import type { FaceName } from '~/utils/cube'
import { parseVideo, videoForCase, selectedVideo } from '~/utils/videos'
import { downloadDiagramPdf } from '~/utils/pdf'
import type { AlgorithmMark } from '~/utils/annotations'
import { caseStudyBoxes } from '~/data/study-boxes'
// @ts-ignore Functional markings never change move execution.
import { algorithmKey } from '~/lib/algorithm-markings.js'
// @ts-ignore Shared pure helpers also verified in Node.
import { splitStartingAngle, withStartingAngle, angleDegrees, angleFront } from '~/lib/algorithm-angle.js'

const props = defineProps<{ item: CubeCase; saved?: CasePersonalization; algorithm?: string; notes?: string; palette: Record<string, string>; pdfUrls?: Partial<Record<'f2l'|'oll'|'pll'|'zbll',string>>; saveLocation?: 'device'|'cloud' }>()
const emit = defineEmits<{ save: [value: CasePersonalization, finish: (ok: boolean, message: string) => void] }>()
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value))
const defaultTutorial = () => props.item.keyhole ? `1. Set up the example\nStart solved, white below and blue in front. Apply the setup below.\n\n2. Check the working slot\n${props.item.keyhole.condition}. ${props.item.description}\n\n3. Adjust, insert, restore\nFollow the D setup, the short insertion, and the inverse D turn. Do not rotate the whole cube in between.\n\n4. Verify and personalize\nCheck the cross, target pair and other solved pairs. Change the diagram, algorithm, move markings and notes to build your own study.` : props.item.set === 'F2L'
  ? `1. Match the setup\nStart solved with white below and blue in front. Apply this case's guide setup, then find the matching corner and edge. Gray stickers hide pieces that are not needed for recognition.\n\n2. Choose an insertion slot\nFR, FL, BR and BL mean front-right, front-left, back-right and back-left. Execute any leading y rotation before the other moves. The diagram shows the original setup; orbiting the camera does not change the written moves.\n\n3. Pair and insert\nTrack the white sticker on the corner and the matching edge. Pause between setup turns and the insertion. Keep the cross intact. Some shorter alternatives require a named slot to be open.\n\n4. Practice and personalize\nUse the guide setup again for each repetition. In wrong-slot cases, another pair may still need solving afterward. Edit any solution, paint or hide stickers, move whole pieces, add arrows, and save the case for your next session.`
  : props.item.set === 'OLL'
  ? `1. Recognize yellow\nIgnore the side colors. Match the yellow stickers on the top face and the four side strips. Gray means “not yellow.”\n\n2. Match the holding angle\nKeep the completed first two layers below. Use U setup turns until the pattern matches the original algorithm view. A diagram rotation changes the viewing angle only; it does not rewrite the moves.\n\n3. Execute the algorithm\nRead moves from left to right with the same front face. Work on small triggers and a comfortable finger grip. The objective is nine yellow stickers on top, with F2L preserved.\n\n4. Check and repeat\nSide colors need not match yet—that is PLL. Repeat the setup and algorithm slowly until you can identify the pattern from multiple angles.`
  : `1. Recognize the pieces\nLook for matching corner “headlights,” three-sticker bars, and the edges that need to cycle. The top should already be oriented.\n\n2. Match the holding angle\nUse a U setup to match the side strips to the original algorithm view. Diagram rotation is a viewing aid; the written algorithm retains its original front face.\n\n3. Solve the permutation\nExecute the algorithm while preserving the first two layers. Arrows can record which pieces cycle to which positions; add your own recognition cues.\n\n4. Finish with AUF\nAlign the top with U, U2 or U′ if needed. Check every side, then repeat the inverse setup for deliberate practice.`
const draft = reactive<CasePersonalization>(clone(props.saved || { diagram: caseDiagram(props.item, props.algorithm), algorithm: props.algorithm || props.item.algorithm, notes: props.notes || '', videoUrl: videoForCase(props.item.set, props.item.id).url, tutorial: defaultTutorial(), auf: props.algorithm && props.algorithm !== props.item.algorithm ? '' : props.item.reference?.auf || '', setup: props.item.reference?.setup || props.item.keyhole?.setup || '', solutions: clone(props.item.reference?.solutions || props.item.keyhole?.solutions || []) }))
// Older saved cases retain their diagram and algorithm; new reference fields are optional.
if (!draft.solutions) draft.solutions = clone(props.item.reference?.solutions || props.item.keyhole?.solutions || [])
const source = computed(() => props.item.reference ? { ...referenceSources[props.item.reference.source], url: props.pdfUrls?.[props.item.reference.source] || referenceSources[props.item.reference.source].url } : null)
const showOriginal = ref(false)
const solutionSlot = ref('All slots')
const solutionGroups = computed(() => (['FR','FL','BR','BL'] as const).filter(slot=>solutionSlot.value==='All slots'||slot===solutionSlot.value).map(slot=>({slot,name:{FR:'Front-right',FL:'Front-left',BR:'Back-right',BL:'Back-left'}[slot],solutions:(draft.solutions||[]).filter(s=>s.slot===slot)})).filter(g=>g.solutions.length))
const studyBoxes=computed({get:()=>draft.studyBoxes??caseStudyBoxes(props.item,draft.algorithm,draft.diagram),set:value=>{draft.studyBoxes=value}})
function setMarkings(algorithm:string,value:AlgorithmMark[]|null){
  if(value===null){if(draft.markings)delete draft.markings[algorithmKey(algorithm)]}
  else {draft.markings||={};draft.markings[algorithmKey(algorithm)]=value}
}
const mode = ref<'paint'|'swap'|'arrow'|'orient'>('paint')
const reverseTwist = ref(false)
const pairOptions: { value: F2LPair; label: string }[] = [{value:'FR',label:'Front-right'}, {value:'FL',label:'Front-left'}, {value:'BR',label:'Back-right'}, {value:'BL',label:'Back-left'}]
const stickerAddresses = ['U','F','R','B','L','D'].flatMap(face => Array.from({length:9}, (_, i) => `${face}${i}`))
const brush = ref('U')
const first = ref('')
const arrowColor = ref('#f8fafc')
const arrowBend = ref(0)
const doubleArrow = ref(false)
const status = ref('')
const error = ref('')
const saving = ref(false)
const savedSnapshot = ref(JSON.stringify(draft))
const dirty = computed(() => JSON.stringify(draft) !== savedSnapshot.value)
defineExpose({ dirty })
const undo = ref<DiagramData[]>([]), redo = ref<DiagramData[]>([])
const palette = computed<Record<string,string>>(() => props.item.set === 'OLL'
  ? { U: draft.diagram.style === 'guide' ? '#ffff00' : '#f8d45a', _: draft.diagram.style === 'guide' ? '#454545' : '#364258', ...draft.diagram.palette }
  : draft.diagram.style === 'guide'
    ? { ...(props.item.set === 'PLL' ? pllColors : guideColors), ...draft.diagram.palette }
    : { ...stickerColors, ...props.palette, ...draft.diagram.palette })
const colorChoices = computed(() => props.item.set === 'OLL'
  ? [{ key: 'U', label: 'Yellow stickers' }, { key: '_', label: 'Other stickers' }]
  : ['U','R','F','D','L','B'].map(key => ({ key, label: `${key} face` })))
function setPaletteColor(key:string,event:Event){checkpoint();draft.diagram.palette={...draft.diagram.palette,[key]:(event.target as HTMLInputElement).value}}
function restorePalette(){checkpoint();draft.diagram.palette={...props.item.diagram?.palette}}
const setup = computed(() => isValidAlgorithm(draft.algorithm) ? cubeModel.invert(`${draft.algorithm} ${draft.auf || ''}`) : '')
const net = computed(() => props.item.set === 'F2L' || props.item.set === 'Custom')
const instruction = computed(() => mode.value === 'orient' ? 'Tap an edge to flip it, or a corner to twist it in place.' : mode.value === 'paint' ? props.item.set === 'OLL' ? 'Tap any sticker to toggle yellow / gray.' : 'Choose a color, then tap stickers to paint.' : mode.value === 'swap' ? first.value ? `Selected ${first.value}. Choose another piece of the same type.` : 'Select two edges or two corners to swap whole pieces.' : first.value ? `Arrow starts at ${first.value}. Select its destination.` : 'Select the start sticker, then the destination.')
function checkpoint() { undo.value.push(clone(draft.diagram)); if (undo.value.length > 80) undo.value.shift(); redo.value = []; error.value = ''; status.value = '' }
function travel(back: boolean) {
  const source = back ? undo.value : redo.value, destination = back ? redo.value : undo.value
  const value = source.pop(); if (!value) return
  destination.push(clone(draft.diagram)); draft.diagram = value; first.value = ''; status.value = ''
}
function chooseMode(value: typeof mode.value) { mode.value = value; first.value = ''; error.value = '' }
function moveMask(transform: (faces: typeof draft.diagram.faces) => typeof draft.diagram.faces) {
  if (!draft.diagram.muted?.length) return
  const flags = clone(draft.diagram.faces)
  for (const face of Object.keys(flags) as FaceName[]) flags[face] = flags[face].map((_, i) => draft.diagram.muted!.includes(face + i) ? '_' : 'X')
  const moved = transform(flags)
  draft.diagram.muted = Object.entries(moved).flatMap(([face, stickers]) => stickers.flatMap((flag, i) => flag === '_' ? [face + i] : []))
}
function clickSticker(id: string) {
  error.value = ''
  if (mode.value === 'paint') {
    checkpoint()
    const f = id[0] as FaceName, i = Number(id.slice(1))
    draft.diagram.muted = draft.diagram.muted?.filter(cell => cell !== id)
    if (brush.value === '_' && props.item.set !== 'OLL') { draft.diagram.muted = [...(draft.diagram.muted || []), id]; return }
    draft.diagram.faces[f][i] = props.item.set === 'OLL' ? draft.diagram.faces[f][i] === 'U' ? '_' : 'U' : brush.value
  } else if (mode.value === 'orient') {
    try { const next = orientPiece(draft.diagram.faces, id, reverseTwist.value); checkpoint(); moveMask(faces => orientPiece(faces, id, reverseTwist.value)); draft.diagram.faces = next } catch(e) { error.value = (e as Error).message }
  } else if (!first.value) first.value = id
  else if (first.value === id) first.value = ''
  else if (mode.value === 'swap') {
    try { const next = swapPieces(draft.diagram.faces, first.value, id); checkpoint(); moveMask(faces => swapPieces(faces, first.value, id)); draft.diagram.faces = next; first.value = '' } catch(e) { error.value = (e as Error).message }
  } else {
    if (draft.diagram.arrows.length >= 100) { error.value = 'Remove an arrow before adding more (100 maximum).'; return }
    checkpoint(); draft.diagram.arrows.push({ from: first.value, to: id, color: arrowColor.value, bend: Number(arrowBend.value), double: doubleArrow.value }); first.value = ''
  }
}
function rotate(amount: number) { checkpoint(); draft.diagram.rotation = (draft.diagram.rotation + amount + 4) % 4; first.value = '' }
function setPair(event: Event) {
  checkpoint(); draft.diagram.focusPair = (event.target as HTMLSelectElement).value as F2LPair
}
function setDiagramFlag(key: 'labels' | 'focus', event: Event) {
  if (props.item.set === 'F2L') checkpoint()
  draft.diagram[key] = (event.target as HTMLInputElement).checked
}
function editArrow(index: number, change: Partial<DiagramArrow>) {
  const arrow = draft.diagram.arrows[index]
  if (!arrow) return
  const next = { ...arrow, ...change }
  if (!Number.isFinite(next.bend) || Math.abs(next.bend) > 2 || next.from === next.to) { error.value = 'Choose different arrow endpoints and a curve between −2 and 2.'; return }
  checkpoint(); draft.diagram.arrows[index] = next
}
function regenerate() {
  if (!isValidAlgorithm(draft.algorithm)) { error.value = 'Enter valid space-separated moves first.'; return }
  checkpoint(); const { palette, focusPair, focus, labels, style } = draft.diagram; draft.diagram = { ...newDiagram(`${draft.algorithm} ${draft.auf || ''}`), palette, focusPair, focus, labels, style }; draft.setup = ''; first.value = ''
  status.value = 'Diagram generated from the inverse of your algorithm.'
}
function resetDiagram() { checkpoint(); draft.diagram = caseDiagram(props.item); first.value = ''; status.value = 'Original diagram restored. Save to keep it.' }
function checkAlgorithm() {
  if (!isValidAlgorithm(draft.algorithm)) { error.value = 'Enter valid space-separated moves first.'; return }
  const state = toState(draft.diagram.faces)
  cubeModel.apply(state, `${draft.algorithm} ${draft.auf || ''}`); cubeModel.normalize(state)
  const result = cubeModel.inspect(state)
  const ok = props.item.set === 'OLL' ? result.oriented && result.f2lIntact : props.item.set === 'F2L' ? f2lGoal(draft.diagram.faces, draft.algorithm, draft.diagram.focusPair) : result.solved
  if (props.item.set === 'F2L') for (const solution of draft.solutions || []) if (solution.algorithm === draft.algorithm) solution.verified = !!ok
  status.value = ok ? 'Verified: the algorithm meets this diagram’s solving goal from its original front.' : 'Not verified for this diagram. Check the holding angle, AUF, painted stickers, or algorithm. You can still save it as a study case.'
  error.value = ''
}
function save() {
  if (saving.value) return
  if (!isValidAlgorithm(draft.algorithm)) { error.value = 'Use valid cube notation, with spaces between moves.'; return }
  if (draft.auf && !/^(U|U2|U')$/.test(draft.auf)) { error.value = 'AUF must be U, U2, U-prime, or empty.'; return }
  if (draft.setup && !isValidAlgorithm(draft.setup)) { error.value = 'Use valid notation for the guide setup.'; return }
  if (draft.solutions?.some(s => !isValidAlgorithm(s.algorithm))) { error.value = 'Use valid notation in every slot solution.'; return }
  if (draft.videoUrl && !parseVideo(draft.videoUrl)) { error.value = 'Use an HTTPS YouTube video or playlist URL, or leave the video empty.'; return }
  draft.algorithm = draft.algorithm.trim()
  saving.value = true
  status.value = props.saveLocation === 'cloud' ? 'Publishing to cloud…' : 'Saving…'
  emit('save', clone(draft), (ok, message) => {
    saving.value = false
    if (ok) { savedSnapshot.value = JSON.stringify(draft); status.value = message; error.value = '' }
    else { error.value = message; status.value = '' }
  })
}
async function copy(text: string) { try { await navigator.clipboard.writeText(text); status.value = 'Copied.' } catch { error.value = 'Clipboard unavailable. Select and copy the text.' } }
function restoreAll() { checkpoint(); delete draft.markings; delete draft.studyBoxes; Object.assign(draft, { diagram: caseDiagram(props.item), algorithm: props.item.algorithm, notes: '', tutorial: defaultTutorial(), auf: props.item.reference?.auf || '', setup: props.item.reference?.setup || props.item.keyhole?.setup || '', solutions: clone(props.item.reference?.solutions || props.item.keyhole?.solutions || []), videoUrl: videoForCase(props.item.set, props.item.id).url }); status.value = 'Original content restored. Save to keep it.' }
function useSolution(solution: SlotSolution) {
  draft.algorithm = solution.algorithm
  status.value = solution.verified ? 'Slot solution selected. Execute any leading y rotation from the setup view.' : 'This reference sequence needs a holding-angle check. Use Check algorithm before practicing.'
}
function useAlternative(algorithm: string) {
  draft.algorithm = algorithm
  regenerate()
}
function generateSetup() {
  if (!draft.setup || !isValidAlgorithm(draft.setup)) { error.value = 'Enter a valid setup first.'; return }
  checkpoint()
  draft.diagram.faces = cubeModel.facelets(cubeModel.apply(cubeModel.solved(), draft.setup))
  draft.diagram.muted = []
  status.value = 'Diagram rebuilt from your setup. Paint or hide stickers to choose the recognition cues.'
}
function restoreGuideAngle(){
  checkpoint();draft.diagram.view=clone(props.item.diagram?.view||{yaw:35,pitch:27});draft.diagram.rotation=props.item.diagram?.rotation||0
  status.value='Guide viewing angle restored. The cube state and algorithms are unchanged.'
}
function setCamera(axis:'yaw'|'pitch',event:Event){
  const value=Number((event.target as HTMLInputElement).value)
  if(!Number.isFinite(value))return
  checkpoint();draft.diagram.view={...(draft.diagram.view||{yaw:35,pitch:27}),[axis]:axis==='yaw'?((value%360)+360)%360:Math.max(-75,Math.min(75,value))}
}
function editStartingAngle(solution:SlotSolution,event:Event){
  const wasSelected=draft.algorithm===solution.algorithm
  solution.algorithm=withStartingAngle(solution.algorithm,(event.target as HTMLSelectElement).value)
  solution.verified=false
  if(wasSelected)draft.algorithm=solution.algorithm
}
function viewStartingAngle(solution:SlotSolution){
  const {angle}=splitStartingAngle(solution.algorithm)
  const base=(props.item.diagram?.view?.yaw??35)-angleDegrees(props.item.reference?.diagramAngle||'')
  checkpoint();draft.diagram.rotation=0;draft.diagram.view={yaw:((base+angleDegrees(angle))%360+360)%360,pitch:props.item.diagram?.view?.pitch??27}
  status.value=`Viewing the ${angle||'blue-front'} holding angle: ${angleFront(angle)} in front. Execute the full algorithm, including its leading rotation, from the blue-front setup.`
}
</script>

<template>
  <div class="case-studio">
    <div v-if="source" class="reference-strip"><div><span class="eyebrow">GUIDE REFERENCE / PDF {{ item.reference?.page || 1 }}</span><a :href="source.url + (item.reference?.page ? `#page=${item.reference.page}` : '')" target="_blank" rel="noopener noreferrer">{{ source.name }} <ArrowRight :size="14" /></a></div><button type="button" class="text-action" :aria-expanded="showOriginal" @click="showOriginal=!showOriginal">{{ showOriginal?'Hide original guide':'Read original guide' }}</button><button v-if="saved" type="button" class="text-action" @click="restoreAll">Restore guide version</button></div>
    <GuideReader v-if="showOriginal && item.reference && item.reference.source !== 'zbll'" :guide="item.reference.source" :page="item.reference.page || 1" :url="source?.url" />
    <div v-if="item.keyhole" class="reference-strip"><div><span class="eyebrow">KEYHOLE PRACTICE / {{ item.keyhole.target }}</span><strong>{{ item.keyhole.condition }}</strong></div><button type="button" class="text-action" @click="restoreAll">Restore practice version</button></div>
    <div class="studio-workspace">
      <section class="diagram-stage">
        <div class="stage-heading"><span>{{ item.set === 'OLL' ? 'YELLOW RECOGNITION' : item.set === 'F2L' ? 'PAIR WORKSPACE' : 'PERMUTATION CANVAS' }}</span><span class="stage-live">EDITABLE</span></div>
        <CaseDiagram :diagram="draft.diagram" :set="item.set" :palette="palette" :net="net" large interactive :selected="first" @sticker="clickSticker" @view="draft.diagram.view = $event" />
        <div v-if="item.set==='F2L'" class="guide-angle-controls"><div><strong>{{ item.keyhole?'Practice viewing angle':'Guide diagram angle' }}: {{ item.keyhole?.target || item.reference?.diagramAngle || 'blue front' }}</strong><button type="button" @click="restoreGuideAngle"><RotateCcw :size="13" /> Restore guide angle</button></div><p v-if="item.reference?.diagramAngle">The printed diagram looks from {{ item.reference.diagramAngle }}. Apply its setup from blue front before any solution rotation.</p><div class="guide-camera-fields"><label>View azimuth<input type="number" min="0" max="359" step="1" :value="Math.round(draft.diagram.view?.yaw ?? 35)" @change="setCamera('yaw',$event)" /></label><label>View tilt<input type="number" min="-75" max="75" step="1" :value="Math.round(draft.diagram.view?.pitch ?? 27)" @change="setCamera('pitch',$event)" /></label></div></div>
        <div v-if="!net" class="diagram-turn-controls"><button type="button" aria-label="Turn diagram left" @click="rotate(-1)"><ArrowLeft :size="17" /></button><span>VIEW {{ draft.diagram.rotation + 1 }} / 4</span><button type="button" aria-label="Turn diagram right" @click="rotate(1)"><ArrowRight :size="17" /></button><button type="button" aria-label="Reset diagram view" @click="checkpoint(); draft.diagram.rotation = 0"><RotateCcw :size="16" /></button></div>
        <p class="stage-caption">{{ net ? '3D view · Rotate below to edit the bottom face · Arrows appear when both endpoints are visible' : 'Top view · side strips unfold outward' }}</p>
        <p class="stage-hint">{{ instruction }}</p>
        <div class="stage-options"><label><input type="checkbox" :checked="draft.diagram.labels" @change="setDiagramFlag('labels', $event)" /> Sticker labels</label><label v-if="item.set === 'F2L'"><input type="checkbox" :checked="draft.diagram.focus" @change="setDiagramFlag('focus', $event)" /> Focus pair</label></div>
        <div v-if="item.set === 'F2L'" class="f2l-pair-focus"><label for="f2l-focus-pair">Pair to highlight<select id="f2l-focus-pair" :value="draft.diagram.focusPair || 'FR'" @change="setPair"><option v-for="pair in pairOptions" :key="pair.value" :value="pair.value">{{ pair.label }}</option></select></label><p>Turn on Focus pair to highlight its corner and edge wherever you place them. This changes the highlight, not the algorithm.</p></div>
      </section>
      <section class="diagram-toolbox" aria-label="Diagram tools">
        <span class="eyebrow">MAKE IT YOURS</span><h3>A case that clicks.</h3>
        <div class="studio-tools" :class="{ 'studio-tools--f2l': item.set === 'F2L' }"><button type="button" :class="{ active: mode === 'paint' }" @click="chooseMode('paint')"><Paintbrush :size="18" />{{ item.set === 'OLL' ? 'Yellow' : 'Paint' }}</button><button type="button" :class="{ active: mode === 'swap' }" @click="chooseMode('swap')"><Move :size="18" /> Swap pieces</button><button v-if="item.set === 'F2L'" type="button" :class="{ active: mode === 'orient' }" @click="chooseMode('orient')"><RotateCcw :size="18" /> Flip / twist</button><button type="button" :class="{ active: mode === 'arrow' }" @click="chooseMode('arrow')"><ArrowRight :size="18" /> Arrows</button></div>
        <div v-if="mode === 'paint' && item.set !== 'OLL'" class="paint-swatches"><button v-for="face in ['U','R','F','D','L','B']" :key="face" type="button" :aria-label="`Paint ${face}`" :aria-pressed="brush === face" :class="{ active: brush === face }" :style="{ background: palette[face] || '#364258' }" @click="brush = face">{{ face }}</button><button type="button" aria-label="Hide sticker" :aria-pressed="brush === '_'" :class="{active:brush === '_'}" style="background:#777777" @click="brush = '_'">&#8709;</button></div>
        <p v-if="mode === 'paint' && item.set === 'OLL'" class="tool-description">Yellow is the only highlighted color. Toggle any top or side sticker to build your recognition pattern.</p>
        <details class="case-palette" open><summary>Diagram colours</summary><p class="tool-description">Choose the colours for this case. They appear in the guide and in your downloaded case PDF after you save.</p><div class="case-color-grid"><label v-for="choice in colorChoices" :key="choice.key">{{ choice.label }}<input type="color" :aria-label="`${choice.label} colour`" :value="palette[choice.key]" @change="setPaletteColor(choice.key,$event)" /></label></div><button type="button" class="text-action" @click="restorePalette">Restore guide colours</button></details>
        <p v-if="mode === 'swap'" class="tool-description">All stickers on a piece move together. Select the same piece again to cancel.</p>
        <div v-if="mode === 'orient' && item.set === 'F2L'" class="f2l-orientation-tools"><p class="tool-description">One tap flips an edge or twists a corner. Two flips or three twists restore the piece.</p><label><input type="checkbox" v-model="reverseTwist" /> Reverse corner twist</label></div>
        <div v-if="mode === 'arrow'" class="arrow-options"><label>Arrow color <input type="color" v-model="arrowColor" aria-label="Arrow color" /></label><label>Curve <select v-model="arrowBend"><option :value="0">Straight</option><option :value="0.35">Curve right</option><option :value="-0.35">Curve left</option></select></label><label class="check-label"><input type="checkbox" v-model="doubleArrow" /> Two-way arrow</label></div>
        <details v-if="draft.diagram.arrows.length" class="f2l-arrow-editor" :open="mode === 'arrow'"><summary>Edit arrows ({{ draft.diagram.arrows.length }})</summary><fieldset v-for="(arrow, index) in draft.diagram.arrows" :key="index"><legend>Arrow {{ index + 1 }}</legend><div class="f2l-arrow-fields"><label>From<select :aria-label="`Arrow ${index + 1} start`" :value="arrow.from" @change="editArrow(index, { from: ($event.target as HTMLSelectElement).value })"><option v-for="id in stickerAddresses" :key="id" :disabled="id === arrow.to">{{ id }}</option></select></label><label>To<select :aria-label="`Arrow ${index + 1} end`" :value="arrow.to" @change="editArrow(index, { to: ($event.target as HTMLSelectElement).value })"><option v-for="id in stickerAddresses" :key="id" :disabled="id === arrow.from">{{ id }}</option></select></label><label>Color<input type="color" :aria-label="`Arrow ${index + 1} color`" :value="arrow.color" @input="editArrow(index, { color: ($event.target as HTMLInputElement).value })" /></label><label>Curve<input type="number" min="-2" max="2" step="0.05" :aria-label="`Arrow ${index + 1} curve`" :value="arrow.bend" @change="editArrow(index, { bend: Number(($event.target as HTMLInputElement).value) })" /></label></div><div class="f2l-arrow-actions"><label><input type="checkbox" :aria-label="`Arrow ${index + 1} two-way`" :checked="arrow.double" @change="editArrow(index, { double: ($event.target as HTMLInputElement).checked })" /> Two-way</label><button type="button" :aria-label="`Reverse arrow ${index + 1}`" @click="editArrow(index, { from: arrow.to, to: arrow.from })">Reverse</button><button type="button" :aria-label="`Remove arrow ${index + 1}`" @click="checkpoint(); draft.diagram.arrows.splice(index, 1)">Remove</button></div></fieldset><p>Sticker labels show the addresses used here. Arrows follow their stickers when you rotate the view.</p></details>
        <div v-else-if="draft.diagram.arrows.length" class="arrow-list"><div v-for="(arrow, index) in draft.diagram.arrows" :key="index"><span :style="{ color: arrow.color === '#f8fafc' ? '#66738b' : arrow.color }">{{ arrow.from }} {{ arrow.double ? '↔' : '→' }} {{ arrow.to }}</span><button type="button" :aria-label="`Remove arrow ${index + 1}`" @click="checkpoint(); draft.diagram.arrows.splice(index, 1)"><X :size="14" /></button></div></div>
        <div class="history-tools"><button type="button" :disabled="!undo.length" @click="travel(true)"><Undo2 :size="16" /> Undo</button><button type="button" :disabled="!redo.length" @click="travel(false)"><Redo2 :size="16" /> Redo</button><button type="button" @click="resetDiagram"><Eraser :size="16" /> Reset diagram</button></div>
        <p class="tool-footnote">Painting and free swaps are for study; they can create impossible cube states. Viewing rotations don’t change the written moves.</p>
      </section>
    </div>
    <div class="studio-content">
      <p v-if="item.description" class="case-recognition-note">{{ item.description }}</p>
      <div v-if="item.reference?.tags?.length || item.reference?.probability" class="reference-facts"><span v-for="tag in item.reference?.tags" :key="tag">{{ tag }}</span><span v-if="item.reference?.probability">Occurrence: {{ item.reference.probability }}</span><span v-if="item.reference?.printedPage">Printed page {{ item.reference.printedPage }}</span></div>
      <div class="studio-section-title"><span class="eyebrow">01 / YOUR MOVES</span><span>{{ cubeModel.parse(draft.algorithm).length }} moves</span></div>
      <label for="studio-algorithm">Algorithm</label><textarea id="studio-algorithm" v-model="draft.algorithm" class="detail-alg-input" rows="2" spellcheck="false" />
      <AlgorithmMarkEditor :algorithm="draft.algorithm" :set="item.set" :marks="draft.markings?.[algorithmKey(draft.algorithm)]" label="Main algorithm" @update:marks="setMarkings(draft.algorithm,$event)" />
      <label v-if="item.set === 'PLL'" class="auf-control">Final AUF<select v-model="draft.auf" aria-label="Final AUF"><option value="">None</option><option>U</option><option>U2</option><option>U'</option></select><span>Execute after the algorithm to align the sides.</span></label>
      <div v-if="draft.solutions?.length" class="reference-solutions"><div class="reference-solutions-heading"><h3>Solutions by slot</h3><select v-model="solutionSlot" aria-label="Solution slot"><option>All slots</option><option>FR</option><option>FL</option><option>BR</option><option>BL</option></select></div><p>Set up with blue in front. Each starting angle is a physical cube rotation before the remaining moves; changing the camera is only a viewing aid.</p><section v-for="group in solutionGroups" :key="group.slot" class="slot-group"><h4 class="slot-group-heading"><b>{{ group.slot }}</b><span>{{ group.name }}</span><small>{{ group.solutions.length }} {{ group.solutions.length===1?'solution':'solutions' }}</small></h4><div v-for="(solution, index) in group.solutions" :key="index" class="reference-solution" :class="{active:draft.algorithm === solution.algorithm}"><div><strong>{{ solution.slot }}</strong><span v-if="solution.condition">{{ solution.condition }}</span><small v-if="!solution.verified">Check holding angle</small></div><textarea v-model="solution.algorithm" :aria-label="`${solution.slot} solution ${index + 1}`" rows="2" spellcheck="false" @input="solution.verified = false" /><button type="button" @click="useSolution(solution)">{{ draft.algorithm === solution.algorithm ? 'Selected' : 'Use' }}</button><AlgorithmMarkEditor :algorithm="solution.algorithm" :set="item.set" :marks="draft.markings?.[algorithmKey(solution.algorithm)]" :label="`${solution.slot} solution ${index+1}`" @update:marks="setMarkings(solution.algorithm,$event)" /><div class="solution-angle-row"><label>Starting angle<select :aria-label="`${solution.slot} starting angle ${index+1}`" :value="splitStartingAngle(solution.algorithm).angle" @change="editStartingAngle(solution,$event)"><option value="">None · blue front</option><option value="y">y · red front</option><option value="y2">y2 · green front</option><option value="y'">y′ · orange front</option></select></label><button type="button" @click="viewStartingAngle(solution)">View this angle</button></div></div></section></div>
      <StudyBoxes v-model="studyBoxes" label="Case tips & finger tricks" @reset="delete draft.studyBoxes" />
      <div class="algorithm-actions"><button type="button" @click="copy(draft.algorithm)"><Copy :size="15" /> Copy</button><button type="button" @click="checkAlgorithm"><Check :size="15" /> Check algorithm</button><button type="button" @click="regenerate"><RotateCcw :size="15" /> Generate diagram from algorithm</button></div>
      <details v-if="item.alternatives.length" class="studio-details"><summary>Alternative algorithms ({{ item.alternatives.length }})</summary><button v-for="alg in item.alternatives" :key="alg" type="button" class="alternative-alg" @click="useAlternative(alg)"><code>{{ alg }}</code><span>Use</span></button></details>
      <details v-if="item.reference?.setup || item.keyhole?.setup" class="studio-details" open><summary>{{ item.keyhole?'Practice setup':'Guide setup' }} / blue front, white below</summary><label for="guide-setup">Setup moves</label><textarea id="guide-setup" v-model="draft.setup" rows="2" spellcheck="false" /><div class="algorithm-actions"><button type="button" @click="copy(draft.setup || '')">Copy setup</button><button type="button" @click="generateSetup">Build diagram from setup</button></div><p>Start from the solved cube before applying these setup moves. A y rotation in a solution is executed after this setup.</p></details>
      <details class="studio-details"><summary>Practice setup · inverse algorithm</summary><p>Start from solved and apply this sequence to practice your algorithm. Manually painted diagrams may differ.</p><code class="setup-code">{{ setup }}</code><button type="button" class="text-action" @click="copy(setup)">Copy setup</button></details>
      <div class="studio-section-title"><span class="eyebrow">02 / LEARN THE CASE</span></div>
      <div class="case-tutorial-text">{{ draft.tutorial }}</div>
      <TutorialVideo v-bind="draft.videoUrl === videoForCase(item.set, item.id).url ? videoForCase(item.set, item.id) : selectedVideo(draft.videoUrl, 'Your case tutorial')" />
      <details class="studio-details"><summary>Edit tutorial & video</summary><label for="studio-tutorial">Your case tutorial</label><textarea id="studio-tutorial" v-model="draft.tutorial" rows="10" maxlength="12000" /><label for="studio-video">YouTube video or playlist URL</label><input id="studio-video" v-model="draft.videoUrl" placeholder="https://www.youtube.com/watch?v=..." /><p>Add a timestamp with ?t=60 or &t=60. Leave blank to hide the video.</p><button type="button" class="text-action" @click="draft.videoUrl = videoForCase(item.set, item.id).url">Use recommended CubeHead video</button></details>
      <label for="studio-notes">Your notes</label><textarea id="studio-notes" v-model="draft.notes" rows="3" maxlength="6000" placeholder="Recognition cues, finger tricks, practice goals…" />
      <div class="case-export"><button type="button" @click="downloadDiagramPdf(item, draft, palette)"><Download :size="16" /> Download this case as PDF</button><button type="button" @click="restoreAll">Restore original content</button></div>
    </div>
    <div class="studio-save-bar"><div><strong>{{ dirty ? 'Unsaved changes' : 'Your case is up to date' }}</strong><p v-if="error" class="form-error" role="alert">{{ error }}</p><p v-else role="status">{{ status || 'Stickers, arrows, algorithm, tutorial and notes.' }}</p></div><button type="button" class="primary-button" :disabled="saving" @click="save"><Check :size="17" /> {{ saveLocation === 'cloud' ? 'Publish case to cloud' : 'Save case changes' }}</button></div>
  </div>
</template>
