<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Check, Copy, Play, Search } from '@lucide/vue'
import caseSets from '~/data/two-by-two-cases.json'
import { twoByTwoRecognition } from '~/utils/two-by-two-recognition'

type Case = { id: string; group: string; name: string; algorithm: string; source: string }
type MethodId = 'beginner' | 'ortega' | 'cll' | 'eg1' | 'eg2' | 'yiheng'
type CaseSet = 'oll' | 'pbl' | 'cll' | 'eg1' | 'eg2'
const cases = caseSets as Record<CaseSet, Case[]>
const selected = ref<MethodId>('beginner')
const search = ref('')
const copied = ref('')
const selectedItem = ref<Case | null>(null)
const selectedSet = ref<CaseSet>('oll')
const emit = defineEmits<{ fundamentals: [] }>()

const methods: { id: MethodId; title: string; level: string; count: string; summary: string; video?: string; source: string }[] = [
  { id: 'beginner', title: 'Beginner', level: 'Start here', count: '3 steps', summary: 'Solve one layer, place the remaining corners, then twist them into place.', video: 'GANnG5a19kg', source: 'https://www.jperm.net/2x2' },
  { id: 'ortega', title: 'Ortega', level: 'Intermediate', count: '12 algorithms', summary: 'Build one face, orient the opposite face, then permute both layers.', video: 'z2gOUzMmY3w', source: 'https://www.jperm.net/2x2/faster' },
  { id: 'cll', title: 'CLL', level: 'Advanced', count: '42 cases', summary: 'Solve a full first layer, then finish the last layer in one algorithm.', video: 'GLuitFBY5N8', source: 'https://www.jperm.net/2x2/faster' },
  { id: 'eg1', title: 'EG-1', level: 'Advanced', count: '43 cases', summary: 'Solve a first face with an adjacent corner swap below; finish in one algorithm.', video: '30IF6qW3cNg', source: 'https://www.jperm.net/algs/2x2/eg-1' },
  { id: 'eg2', title: 'EG-2', level: 'Advanced', count: '43 cases', summary: 'Solve a first face with a diagonal corner swap below; finish in one algorithm.', video: '30IF6qW3cNg', source: 'https://speedcubedb.com/a/2x2/EG2' },
  { id: 'yiheng', title: 'Yiheng solves', level: 'Expert practice', count: 'Example solves', summary: 'Study documented Yiheng Wang solves, inspection, first face planning, and EG prediction.', source: 'https://cuberoot.me/recon/1518-yiheng-wang-2-2-johor-cube-open-2024' },
]
const current = computed(() => methods.find(item => item.id === selected.value)!)
const selectedSets = computed<CaseSet[]>(() => selected.value === 'ortega' ? ['oll', 'pbl'] : selected.value === 'cll' || selected.value === 'eg1' || selected.value === 'eg2' ? [selected.value] : [])
const titles: Record<CaseSet, string> = { oll: 'Orient the last face · OLL', pbl: 'Permute both layers · PBL', cll: 'Corners of the last layer · CLL', eg1: 'Adjacent swap · EG-1', eg2: 'Diagonal swap · EG-2' }
const hints: Record<CaseSet, string> = {
  oll: 'Hold your first face on the bottom. Match the yellow sticker pattern on top; side colors do not matter yet.',
  pbl: 'Both faces are one color. Check whether each layer is solved, has an adjacent swap, or has a diagonal swap.',
  cll: 'Keep the solved layer on the bottom. Recognize the top sticker shape first, then match the side color pattern.',
  eg1: 'Keep the first face on the bottom and the matching pair of bottom side stickers at the back. Then match the top shape and side colors.',
  eg2: 'Keep the first face on the bottom. The bottom layer has no matching adjacent pair; match the top shape and side colors.',
}
const grouped = computed(() => selectedSets.value.map(set => {
  const needle = search.value.trim().toLowerCase()
  const filtered = cases[set].filter(item => !needle || `${item.id} ${item.group} ${item.name} ${item.algorithm}`.toLowerCase().includes(needle))
  const groups = [...new Set(filtered.map(item => item.group))].map(name => ({ name, items: filtered.filter(item => item.group === name) }))
  return { set, groups, count: filtered.length }
}))
const beginnerSteps = [
  { number: '01', title: 'Solve the first layer', text: 'Choose white as your first color. Place one white corner below, then bring each remaining white corner above its matching slot at the front right. Repeat the right trigger until its white sticker faces down and the side colors line up.', algorithm: "R U R' U'", label: 'Right trigger', link: 'https://www.jperm.net/2x2' },
  { number: '02', title: 'Put the top corners in the right slots', text: 'Ignore whether yellow points up. A corner is in the right slot when its other two colors match the neighboring bottom side colors. Put one correct corner at the top front right and cycle the others; adjust U and repeat if needed.', algorithm: "U R U' L' U R' U' L", label: 'Corner positioning sequence', link: 'https://www.jperm.net/2x2' },
  { number: '03', title: 'Twist the final corners', text: 'Turn the whole cube over so the unfinished layer is on the bottom. At the front right, repeat the right trigger until that corner points yellow down. Turn only D to bring the next unfinished corner to the front right. Complete every four-move trigger, even if the sticker lines up after three moves.', algorithm: "R U R' U'", label: 'Right trigger', link: 'https://www.jperm.net/2x2' },
]
const yihengSolves = [
  { event: 'Johor Cube Open 2024', title: 'First layer into CLL', family: 'CLL Sune', scramble: "R' U R' U' R U R U2 F' U' R", opening: "R' U F", finish: "U' R U' R' U2 R", source: 'https://cuberoot.me/recon/1518-yiheng-wang-2-2-johor-cube-open-2024' },
  { event: 'Chongqing New Year 2025', title: 'Fast CLL finish', family: 'CLL Sune', scramble: "R' F R U2 R' U R F' R2 U2 F'", opening: "R U R2' U", finish: "F R F' R U R' U'", source: 'https://cuberoot.me/recon/1914-yiheng-wang-2-2-chongqing-new-year-2025-1' },
  { event: 'Johor Cube Open 2024', title: 'First face into EG-1', family: 'EG-1 T', scramble: "R' U2 F' U F U' F U2 R2 U' F'", opening: "U2' R U R", finish: "U' F L F' L2' U' L U L' U' L U", source: 'https://cuberoot.me/recon/1517-yiheng-wang-2-2-johor-cube-open-2024' },
]
const advancedSteps: Record<'ortega' | 'cll' | 'eg1' | 'eg2', { title: string; text: string; video: string }[]> = {
  ortega: [
    { title: 'Make a first face', text: 'During inspection, find four corners of one color. Put that color on D. The side colors do not need to line up.', video: 'https://www.youtube.com/watch?v=CwnXbvgOTwg' },
    { title: 'Orient the opposite face', text: 'Find one of the seven OLL patterns and turn the top until your sticker diagram matches.', video: 'https://www.youtube.com/watch?v=z2gOUzMmY3w' },
    { title: 'Permute both layers', text: 'Use the bottom and top side color patterns to pick one of five PBL cases; finish with a U adjustment if needed.', video: 'https://www.youtube.com/watch?v=z2gOUzMmY3w' },
  ],
  cll: [
    { title: 'Solve a complete first layer', text: 'Make a face whose side colors also match around the layer. Keep it on D.', video: 'https://www.youtube.com/watch?list=PLI24ciRbl8BX6l1lmnY2wpWOpgRXRkE3w&v=dOPgjq4XW1o' },
    { title: 'Recognize and solve CLL', text: 'Sort by the U sticker shape, then use the side stickers to identify the exact case. One algorithm solves the remaining layer.', video: 'https://www.youtube.com/watch?v=GLuitFBY5N8' },
  ],
  eg1: [
    { title: 'Build a face with an adjacent swap', text: 'Make one face on D. Its two misplaced corners are next to each other. Rotate the cube so the bottom matching pair is at the back.', video: 'https://www.youtube.com/watch?v=30IF6qW3cNg' },
    { title: 'Recognize and solve EG-1', text: 'Match the U sticker shape and side colors. The algorithm solves the top and fixes the adjacent swap below.', video: 'https://www.youtube.com/watch?v=30IF6qW3cNg' },
  ],
  eg2: [
    { title: 'Build a face with a diagonal swap', text: 'Make one face on D. The misplaced bottom corners are opposite each other, so there is no matching adjacent pair on its sides.', video: 'https://www.youtube.com/watch?v=30IF6qW3cNg' },
    { title: 'Recognize and solve EG-2', text: 'Match the U sticker shape and side colors. The algorithm solves the top and fixes the diagonal swap below.', video: 'https://www.youtube.com/watch?v=30IF6qW3cNg' },
  ],
}
const currentSteps = computed(() => selected.value in advancedSteps ? advancedSteps[selected.value as keyof typeof advancedSteps] : [])
async function copyAlgorithm(item: Case | { id?: string; algorithm: string }) {
  try {
    await navigator.clipboard.writeText(item.algorithm)
    copied.value = item.id || item.algorithm
    setTimeout(() => { copied.value = '' }, 1800)
  } catch { copied.value = '' }
}
function selectMethod(id: MethodId) { selected.value = id; search.value = '' }
function studyCase(item: Case, set: CaseSet) { selectedItem.value = item; selectedSet.value = set }
</script>

<template>
  <section class="two2-course">
    <header class="two2-hero">
      <div><span class="two2-eyebrow">CUBEFLOW / 2×2 ACADEMY</span><h1>Small cube.<br /><em>Every method.</em></h1><p>Start with your first solve, then progress through Ortega, CLL, EG-1, and EG-2. Every algorithm has a rotatable 3D case you can compare with your cube.</p></div>
      <div class="two2-hero-graphic" aria-hidden="true"><span v-for="index in 4" :key="index" /></div>
    </header>

    <div class="two2-toolkit-link"><span>New to move letters, AUF, or finger tricks?</span><button type="button" @click="emit('fundamentals')">Open notation & common sequences <ArrowUpRight :size="16" /></button></div>
    <nav class="two2-methods" aria-label="2 by 2 methods">
      <button v-for="method in methods" :key="method.id" type="button" :class="{ active: selected === method.id }" :aria-current="selected === method.id ? 'page' : undefined" @click="selectMethod(method.id)"><small>{{ method.level }}</small><strong>{{ method.title }}</strong><span>{{ method.count }}</span></button>
    </nav>

    <div class="two2-intro"><div><span class="two2-eyebrow">{{ current.level }} / {{ current.count }}</span><h2>{{ current.title }}</h2><p>{{ current.summary }}</p></div><a :href="current.source" target="_blank" rel="noopener noreferrer">Method reference <ArrowUpRight :size="16" /></a></div>

    <div v-if="current.video" class="two2-video"><div class="two2-video-copy"><Play :size="19" /><div><strong>Watch the method walkthrough</strong><span>Video lesson from J Perm</span><a :href="`https://www.youtube.com/watch?v=${current.video}`" target="_blank" rel="noopener noreferrer">Open video <ArrowUpRight :size="14" /></a></div></div><iframe :key="current.video" :src="`https://www.youtube-nocookie.com/embed/${current.video}`" :title="`${current.title} 2 by 2 tutorial video`" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen /></div>

    <template v-if="selected === 'beginner'">
      <div class="two2-note"><strong>Move notation</strong><p>R, L, U, D, F and B mean right, left, up, down, front and back. A plain letter is a quarter turn clockwise when looking directly at that face; an apostrophe (') means counterclockwise and 2 means a half turn.</p></div>
      <div class="two2-steps"><article v-for="step in beginnerSteps" :key="step.number" class="two2-step"><span class="two2-step-number">{{ step.number }}</span><div class="two2-step-body"><h3>{{ step.title }}</h3><p>{{ step.text }}</p><div class="two2-step-alg"><code>{{ step.algorithm }}</code><button type="button" :aria-label="`Copy ${step.label}`" @click="copyAlgorithm(step)"><Check v-if="copied === step.algorithm" :size="15" /><Copy v-else :size="15" /></button></div><a :href="step.link" target="_blank" rel="noopener noreferrer">Watch this step <ArrowUpRight :size="14" /></a></div><div class="two2-step-visual"><TwoByTwoDiagram :algorithm="step.algorithm" :label="`${step.label} move effect`" /><small>{{ step.label }} · move effect</small></div></article></div>
    </template>

    <template v-else-if="selected === 'yiheng'">
      <div class="two2-note"><strong>About this section</strong><p>Yiheng Wang’s documented 2×2 solutions use EG and CLL. These reconstructions show how to plan a face and recognize the finishing case; they are examples, not a separate named algorithm set.</p></div>
      <div class="two2-yiheng"><article v-for="solve in yihengSolves" :key="solve.source"><span class="two2-eyebrow">RECORDED SOLVE / {{ solve.event }}</span><h3>{{ solve.title }}</h3><p>Replay the scramble, pause after the opening, and predict the {{ solve.family }} shape before reading the finish. See the source for rotations and move cancellations.</p><div class="two2-recon"><span>Scramble</span><code>{{ solve.scramble }}</code><span>Opening</span><code>{{ solve.opening }}</code><span>Finish</span><code>{{ solve.finish }}</code></div><div class="two2-recon-diagram"><TwoByTwoDiagram :algorithm="solve.finish" :label="`${solve.title} finish sequence effect`" /><small>Finish sequence · sticker effect</small></div><a :href="solve.source" target="_blank" rel="noopener noreferrer">Full reconstruction <ArrowUpRight :size="15" /></a></article><article><span class="two2-eyebrow">INSPECTION DRILL</span><h3>Plan before the first turn</h3><ol><li>Find a short first face on any color.</li><li>Track the remaining corners to predict the CLL, EG-1, or EG-2 case.</li><li>Predict the final U adjustment before executing.</li></ol><p>Use the CLL, EG-1, and EG-2 tabs here for the matching diagrams and algorithms.</p><a href="https://www.jperm.net/2x2/faster" target="_blank" rel="noopener noreferrer">Advanced planning lesson <ArrowUpRight :size="15" /></a></article></div>
    </template>

    <template v-else>
      <div class="two2-note"><strong>Read the 3D diagrams</strong><p>Each cube shows the case <em>before</em> its algorithm. Drag or use the orbit buttons to inspect every face. Keep your first face on D, turn U until the sticker pattern matches, then use the side stickers to identify the exact case.</p></div>
      <section class="two2-steps-compact" aria-label="Method steps"><article v-for="(step, index) in currentSteps" :key="step.title"><span>{{ String(index + 1).padStart(2, '0') }}</span><div><h3>{{ step.title }}</h3><p>{{ step.text }}</p><a :href="step.video" target="_blank" rel="noopener noreferrer">Watch step <ArrowUpRight :size="14" /></a></div></article></section>
      <div class="two2-library-head"><div><span class="two2-eyebrow">COMPLETE ALGORITHM LIBRARY</span><h2>{{ current.title }} cases</h2><p>Search by shape, case name, or move sequence.</p></div><label><Search :size="17" /><input v-model="search" type="search" placeholder="Find a case or algorithm" aria-label="Search 2 by 2 cases" /></label></div>
      <section v-for="section in grouped" :key="section.set" class="two2-set"><div class="two2-set-head"><div><h3>{{ titles[section.set] }}</h3><p>{{ hints[section.set] }}</p></div><span>{{ section.count }} cases</span></div><div v-for="group in section.groups" :key="group.name" class="two2-group"><div class="two2-group-head"><h4>{{ group.name }}</h4><span>{{ group.items.length }} {{ group.items.length === 1 ? 'case' : 'cases' }}</span></div><div class="two2-case-grid"><article v-for="item in group.items" :key="item.id" class="two2-case"><div class="two2-case-top"><span>{{ item.id.toUpperCase() }}</span><strong>{{ item.name }}</strong></div><TwoByTwoDiagram :algorithm="item.algorithm" :label="`${current.title} ${item.name}`" /><div class="two2-case-bottom"><code>{{ item.algorithm }}</code><p class="two2-case-cue">{{ twoByTwoRecognition(item.algorithm, section.set).top }}</p><div><button type="button" :aria-label="`Copy ${item.name} algorithm`" @click="copyAlgorithm(item)"><Check v-if="copied === item.id" :size="16" /><Copy v-else :size="16" /> {{ copied === item.id ? 'Copied' : 'Copy' }}</button><button type="button" @click="studyCase(item, section.set)">Study / replay <Play :size="14" /></button><a :href="item.source" target="_blank" rel="noopener noreferrer" :aria-label="`Open source for ${item.name}`">Source <ArrowUpRight :size="14" /></a></div></div></article></div></div><p v-if="!section.count" class="two2-no-results">No cases match your search in this set.</p></section>
    </template>
    <TwoByTwoCaseStudio v-if="selectedItem" :item="selectedItem" :set="selectedSet" @close="selectedItem = null" />
  </section>
</template>
