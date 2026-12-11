<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Pause, Play, RotateCcw, X } from '@lucide/vue'
import { cubeModel } from '~/utils/cube'
import { twoByTwoRecognition } from '~/utils/two-by-two-recognition'

type Case = { id: string; group: string; name: string; algorithm: string; source: string }
const props = defineProps<{ item: Case; set: 'oll' | 'pbl' | 'cll' | 'eg1' | 'eg2' }>()
const emit = defineEmits<{ close: [] }>()
const views = ['', 'U', 'U2', "U'"]
const setups = ['', "U'", 'U2', 'U']
const view = ref(0)
const step = ref(0)
const playing = ref(false)
let timer: ReturnType<typeof setInterval> | null = null
const recognition = computed(() => twoByTwoRecognition(props.item.algorithm, props.set))
const algorithmMoves = computed(() => props.item.algorithm.replace(/[()[\]]/g, ' ').trim().split(/\s+/).filter(Boolean))
const moves = computed(() => [...(setups[view.value] ? [setups[view.value]!] : []), ...algorithmMoves.value])
const initial = computed(() => cubeModel.apply(cubeModel.caseState(props.item.algorithm), views[view.value] || ''))
const state = computed(() => cubeModel.apply(cubeModel.clone(initial.value), moves.value.slice(0, step.value).join(' ')))
const fingerCues = computed(() => {
  const cues = ['Start with a relaxed home grip: thumbs on F, fingers supporting B.']
  if (algorithmMoves.value.some(move => move.startsWith('U2'))) cues.push('Try a two-finger flick for U2 without changing your grip.')
  if (algorithmMoves.value.some(move => move.startsWith('F'))) cues.push('Prepare the F turns with your index finger or thumb so you can return to home grip.')
  if (algorithmMoves.value.some(move => /^[xyz]/.test(move))) cues.push('Rotate the whole cube at the written x, y, or z move; keep the following face letters relative to the new orientation.')
  return cues
})
function stop() { if (timer) clearInterval(timer); timer = null; playing.value = false }
function setView(index: number) { stop(); view.value = index; step.value = 0 }
function advance() { if (step.value >= moves.value.length) { stop(); return }; step.value += 1; if (step.value >= moves.value.length) stop() }
function togglePlay() {
  if (playing.value) { stop(); return }
  if (step.value >= moves.value.length) step.value = 0
  playing.value = true
  timer = setInterval(advance, 600)
}
function onKeydown(event: KeyboardEvent) { if (event.key === 'Escape') emit('close') }
watch(() => props.item.id, () => { stop(); view.value = 0; step.value = 0 })
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => { stop(); window.removeEventListener('keydown', onKeydown) })
async function copy() { try { await navigator.clipboard.writeText(props.item.algorithm) } catch { /* Clipboard may be unavailable. */ } }
</script>

<template>
  <div class="two2-studio-backdrop" @mousedown.self="emit('close')">
    <section class="two2-studio" role="dialog" aria-modal="true" :aria-label="`${item.name} case study`">
      <header><div><span class="two2-eyebrow">{{ set.toUpperCase() }} / {{ item.group }} / {{ item.id.toUpperCase() }}</span><h2>{{ item.name }}</h2></div><button type="button" aria-label="Close 2 by 2 case" @click="emit('close')"><X :size="20" /></button></header>
      <div class="two2-studio-layout">
        <div class="two2-studio-visual"><TwoByTwoDiagram :state="state" :label="`${item.name}, move ${step} of ${moves.length}`" /><span>{{ step === 0 ? 'Case before moves' : step === moves.length ? 'Sequence complete' : `After move ${step}` }}</span></div>
        <div class="two2-studio-content">
          <h3>Recognize this case</h3><p>{{ recognition.top }}</p><p>{{ recognition.sides }}</p><p>{{ recognition.bottom }}</p>
          <div class="two2-studio-auf"><strong>Viewing angle / pre-AUF</strong><p>Turn U to compare equivalent angles. The setup below returns to the listed algorithm's angle.</p><div><button v-for="(turn, index) in views" :key="index" type="button" :class="{ active: view === index }" :aria-pressed="view === index" @click="setView(index)">{{ turn || 'As shown' }}</button></div><small>Run {{ setups[view] || 'no setup move' }} before the algorithm from this view.</small></div>
          <div class="two2-studio-alg"><code>{{ item.algorithm }}</code><button type="button" aria-label="Copy algorithm" @click="copy"><Copy :size="15" /></button></div>
          <div class="two2-studio-player"><button type="button" aria-label="Reset replay" @click="stop(); step = 0"><RotateCcw :size="17" /></button><button type="button" aria-label="Previous move" :disabled="step === 0" @click="stop(); step--"><ArrowLeft :size="17" /></button><button type="button" class="two2-play" :aria-label="playing ? 'Pause replay' : 'Play replay'" @click="togglePlay"><Pause v-if="playing" :size="17" /><Play v-else :size="17" /> {{ playing ? 'Pause' : 'Play moves' }}</button><button type="button" aria-label="Next move" :disabled="step === moves.length" @click="stop(); advance()"><ArrowRight :size="17" /></button><span>{{ step }} / {{ moves.length }}</span></div>
          <div class="two2-studio-moves"><span v-for="(move, index) in moves" :key="index" :class="{ done: index < step, next: index === step }">{{ move }}</span></div>
          <h3>Finger trick cues</h3><ul><li v-for="cue in fingerCues" :key="cue">{{ cue }}</li></ul>
          <p class="two2-studio-finish"><strong>Final AUF:</strong> After the algorithm, compare side colors. If the top is aligned a quarter turn away, finish with U or U'; if opposite, use U2. This diagram starts at the source's exact angle, so its replay ends solved.</p>
          <div class="two2-studio-links"><a :href="item.source" target="_blank" rel="noopener noreferrer">Algorithm source <ArrowUpRight :size="14" /></a><a href="https://www.youtube.com/watch?v=wLuVF9Dk3AQ" target="_blank" rel="noopener noreferrer">Finger trick video <ArrowUpRight :size="14" /></a></div>
        </div>
      </div>
    </section>
  </div>
</template>
