<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowRight, ArrowUpRight, Check, Copy, Search } from '@lucide/vue'
import { commonSequences, worksOnTwoByTwo } from '~/data/common-sequences'
import twoByTwoCases from '~/data/two-by-two-cases.json'
import { cubeModel } from '~/utils/cube'

type Puzzle = '2x2' | '3x3'
type Topic = 'sequences' | 'notation' | 'fingertricks' | 'recognition' | 'videos'
const props = defineProps<{ initialPuzzle?: Puzzle }>()
const emit = defineEmits<{ openTwoByTwo: []; openThreeByThree: [] }>()
const puzzle = ref<Puzzle>(props.initialPuzzle || '3x3')
watch(() => props.initialPuzzle, next => { if (next) puzzle.value = next })
const topic = ref<Topic>('sequences')
const search = ref('')
const copied = ref('')
const video = ref('')
const aufCase = ref(1)
const aufAnswer = ref<string | null>(null)
const topics: { id: Topic; title: string }[] = [
  { id: 'sequences', title: 'Common sequences' }, { id: 'notation', title: 'Cube notation' },
  { id: 'fingertricks', title: 'Finger tricks' }, { id: 'recognition', title: 'Recognition & AUF' }, { id: 'videos', title: 'Videos' },
]
const sequences = computed(() => commonSequences.filter(item => (puzzle.value === '3x3' || worksOnTwoByTwo(item)) && `${item.name} ${item.moves} ${item.family}`.toLowerCase().includes(search.value.trim().toLowerCase())))
const families = computed(() => [...new Set(sequences.value.map(item => item.family))])
const notation = computed(() => [
  { name: 'Face turns', moves: ['U', 'D', 'R', 'L', 'F', 'B'], body: 'Turn the named face clockwise while looking directly at that face. The same letters work on 2×2 and 3×3.' },
  { name: 'Prime turns', moves: ["U'", "R'", "F'"], body: 'An apostrophe means one quarter turn counterclockwise.' },
  { name: 'Double turns', moves: ['U2', 'R2', 'F2'], body: '2 means a half turn. U2 and U2′ reach the same state; the prime can specify a preferred finger trick.' },
  { name: 'Whole-cube rotations', moves: ['x', 'y', 'z'], body: 'Rotate the whole cube. x follows R, y follows U, and z follows F. The next face letters use the new orientation.' },
  ...(puzzle.value === '3x3' ? [
    { name: 'Wide turns', moves: ['r', 'u', 'f'], body: 'Lowercase or an ending w turns two adjacent layers together: r is the same written move as Rw.' },
    { name: 'Middle slices', moves: ['M', 'E', 'S'], body: 'Only the middle slice turns. M follows L, E follows D, and S follows F.' },
  ] : []),
])
const videoList = computed(() => [
  { id: '24eHm4ri8WM', title: 'Read cube notation', author: 'J Perm', puzzles: ['2x2', '3x3'], note: 'Face turns, primes, double turns, rotations, slices, and wide moves.' },
  { id: 'wLuVF9Dk3AQ', title: 'Finger tricks', author: 'J Perm', puzzles: ['2x2', '3x3'], note: 'Grip, U flicks, double flicks, and fewer regrips.' },
  { id: 'GANnG5a19kg', title: 'Beginner 2×2', author: 'J Perm', puzzles: ['2x2'], note: 'First layer, corner positioning, and corner twisting.' },
  { id: 'N_X9zADW4M0', title: 'Beginner example solve', author: 'J Perm', puzzles: ['2x2'], note: 'Watch all three beginner steps on a full scramble.' },
  { id: 'z2gOUzMmY3w', title: 'Ortega 2×2', author: 'J Perm', puzzles: ['2x2'], note: 'First face, OLL, and PBL.' },
  { id: 'CwnXbvgOTwg', title: 'First face and Ortega tips', author: 'J Perm', puzzles: ['2x2'], note: 'Efficient first-face examples and Ortega planning.' },
  { id: 'GLuitFBY5N8', title: 'CLL 2×2', author: 'J Perm', puzzles: ['2x2'], note: 'First-layer examples, recognition, and execution.' },
  { id: 'dOPgjq4XW1o', title: 'First layer and CLL tips', author: 'J Perm', puzzles: ['2x2'], note: 'First-layer examples for CLL and advanced EG.' },
  { id: '30IF6qW3cNg', title: 'EG 2×2', author: 'J Perm', puzzles: ['2x2'], note: 'EG-1 and EG-2 recognition and algorithms.' },
  { id: '6-7YaX1Lcs0', title: 'Plan a one-look 2×2', author: 'J Perm', puzzles: ['2x2'], note: 'Predict the first face, EG case, and AUF.' },
  { id: '47JfJxU7EjM', title: 'OLL finger tricks', author: 'J Perm', puzzles: ['3x3'], note: 'Turning examples for 3×3 OLL cases.' },
  { id: 'JvqGU0UZPcE', title: 'PLL finger tricks', author: 'J Perm', puzzles: ['3x3'], note: 'Execution and fast final AUF.' },
].filter(item => item.puzzles.includes(puzzle.value)))
const activeVideo = computed(() => videoList.value.find(item => item.id === video.value) || videoList.value[0]!)
const fingerTricks = computed(() => [
  { title: 'Home grip', moves: 'R U R\' U\'', body: 'Rest both thumbs on the front and support the back with your fingers. Practice without dropping or squeezing the cube.' },
  { title: 'U and U′ flicks', moves: "U U'", body: 'Push the top layer with an index finger while the other hand steadies the cube. Practice the reverse direction with the opposite finger.' },
  { title: 'U2 double flick', moves: 'U2', body: 'Use two successive finger pushes for the half turn. Keep the cube still while both flicks finish.' },
  { title: 'R and R′ trigger', moves: "R U R' U'", body: 'Run the right trigger slowly, returning each face fully before the next move. Build speed only after the grip stays stable.' },
  { title: 'Left-hand mirror', moves: "L' U' L U", body: 'Mirror the right trigger with the left hand. This helps avoid rotating the cube for a left-side insert.' },
  { title: 'Front-face turns', moves: "R' F R F'", body: 'For sledgehammer, plan the F and F′ finger pushes before starting so the hand returns to home grip.' },
  { title: 'AUF finish', moves: "U U' U2", body: 'See which side colors need aligning before the algorithm ends. Finish with one clean top turn.' },
])
const aufTurns = ['', 'U', 'U2', "U'"]
const aufSolutions = ['', "U'", 'U2', 'U']
const selectedShapeCases = computed(() => [
  ...twoByTwoCases.oll.filter(item => ['Sune', 'Antisune', 'L', 'U', 'T', 'Pi', 'H'].includes(item.name)),
])
async function copy(moves: string) { try { await navigator.clipboard.writeText(moves); copied.value = moves; setTimeout(() => { copied.value = '' }, 1500) } catch { copied.value = '' } }
function choosePuzzle(next: Puzzle) { puzzle.value = next; video.value = ''; search.value = ''; aufAnswer.value = null }
function chooseAuf(index: number) { aufCase.value = index; aufAnswer.value = null }
</script>

<template>
  <section class="fundamentals">
    <header class="fundamentals-hero"><span class="eyebrow">THE SHARED TOOLKIT / 2×2 + 3×3</span><h1>Read it. Recognize it.<br /><em>Turn it smoothly.</em></h1><p>Move notation, named sequences, finger tricks, pattern recognition, AUF, and videos in one place. Pick a cube size to see the right diagrams and moves.</p></header>
    <div class="fundamentals-switch" role="group" aria-label="Cube size"><button type="button" :class="{ active: puzzle === '2x2' }" :aria-pressed="puzzle === '2x2'" @click="choosePuzzle('2x2')">2×2</button><button type="button" :class="{ active: puzzle === '3x3' }" :aria-pressed="puzzle === '3x3'" @click="choosePuzzle('3x3')">3×3</button><span>{{ puzzle === '2x2' ? 'Corners only' : 'Corners, edges, and centers' }}</span></div>
    <nav class="fundamentals-tabs" aria-label="Fundamentals topics"><button v-for="entry in topics" :key="entry.id" type="button" :class="{ active: topic === entry.id }" :aria-current="topic === entry.id ? 'page' : undefined" @click="topic = entry.id">{{ entry.title }}</button></nav>

    <template v-if="topic === 'sequences'">
      <div class="fundamentals-heading"><div><span class="eyebrow">NAMED MOVE GROUPS</span><h2>Common sequences</h2><p>Names help you remember chunks. Execute the moves written in the algorithm exactly once.</p></div><label><Search :size="16" /><input v-model="search" type="search" placeholder="Search sexy, sledge, Niklas..." aria-label="Search common sequences" /></label></div>
      <section v-for="family in families" :key="family" class="fundamentals-family"><h3>{{ family }}</h3><div class="fundamentals-sequence-grid"><article v-for="item in sequences.filter(sequence => sequence.family === family)" :key="item.name"><div><span>{{ item.name }}</span><button type="button" :aria-label="`Copy ${item.name}`" @click="copy(item.moves)"><Check v-if="copied === item.moves" :size="15" /><Copy v-else :size="15" /></button></div><PracticeCubeNet :puzzle="puzzle" :algorithm="item.moves" :label="`${item.name} move effect from solved`" /><small>Move effect from solved</small><code>{{ item.moves }}</code><p>{{ item.explanation }}</p></article></div></section>
      <p v-if="!sequences.length" class="fundamentals-empty">No sequences match that search.</p>
    </template>

    <template v-else-if="topic === 'notation'">
      <div class="fundamentals-heading"><div><span class="eyebrow">START WITH THE LETTERS</span><h2>{{ puzzle }} cube notation</h2><p>Keep the front and top fixed while reading a sequence. A turn is clockwise from the point of view of the face being turned.</p></div></div>
      <div class="fundamentals-notation-grid"><article v-for="section in notation" :key="section.name"><h3>{{ section.name }}</h3><p>{{ section.body }}</p><div class="fundamentals-move-list"><div v-for="move in section.moves" :key="move"><PracticeCubeNet :puzzle="puzzle" :algorithm="move" :label="`${move} turn from solved`" /><code>{{ move }}</code></div></div></article></div>
      <div v-if="puzzle === '2x2'" class="fundamentals-callout">A 2×2 has no visible middle slice, so M, E, and S are not 2×2 moves. Use outer face turns and whole-cube rotations. On 3×3, r/u/f are wide turns that move two layers together.</div>
      <a class="fundamentals-source" href="https://www.jperm.net/3x3/moves" target="_blank" rel="noopener noreferrer">Notation video and full reference <ArrowUpRight :size="15" /></a>
    </template>

    <template v-else-if="topic === 'fingertricks'">
      <div class="fundamentals-heading"><div><span class="eyebrow">TURNING PRACTICE</span><h2>Finger tricks</h2><p>Use short drills to make your algorithms smooth before trying to turn faster.</p></div></div>
      <div class="fundamentals-finger-grid"><article v-for="trick in fingerTricks" :key="trick.title"><strong>{{ trick.title }}</strong><code>{{ trick.moves }}</code><p>{{ trick.body }}</p></article></div>
      <div class="fundamentals-video-feature"><div><h3>Watch the finger trick lesson</h3><p>J Perm shows grip, flicks, double turns, and ways to reduce regrips.</p><a href="https://www.youtube.com/watch?v=wLuVF9Dk3AQ" target="_blank" rel="noopener noreferrer">Open video <ArrowUpRight :size="15" /></a></div><iframe src="https://www.youtube-nocookie.com/embed/wLuVF9Dk3AQ" title="J Perm finger tricks" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen /></div>
    </template>

    <template v-else-if="topic === 'recognition'">
      <div class="fundamentals-heading"><div><span class="eyebrow">SEE THE CASE BEFORE TURNING</span><h2>Recognition & AUF</h2><p>First identify the sticker pattern, then check side-color pairs and the viewing angle.</p></div></div>
      <div v-if="puzzle === '2x2'" class="fundamentals-shapes"><article v-for="item in selectedShapeCases" :key="item.id"><PracticeCubeNet puzzle="2x2" :state="cubeModel.caseState(item.algorithm)" :label="`${item.name} case before algorithm`" /><small>Case before algorithm</small><div><strong>{{ item.name }}</strong><span>{{ item.group }}</span></div></article></div>
      <div v-else class="fundamentals-pattern-grid"><article><strong>OLL edges</strong><p>Read the yellow edge outline first: dot, L, line, or cross. Then inspect the corner stickers.</p></article><article><strong>PLL bars and headlights</strong><p>A bar is two matching side stickers. Headlights are two matching corners on the same side. Follow the color cycle before turning.</p></article><article><strong>Choose the angle</strong><p>Turn U to match the case diagram, run the algorithm, then align the final layer with AUF.</p></article></div>
      <div class="fundamentals-auf"><div><span class="eyebrow">INTERACTIVE DRILL</span><h3>Final AUF</h3><p>The top is solved but its side colors may be offset. Select a misalignment, then choose the single move that aligns it.</p><div class="fundamentals-auf-cases"><button v-for="(turn, index) in aufTurns" :key="index" type="button" :class="{ active: aufCase === index }" @click="chooseAuf(index)">{{ turn ? `Top offset ${turn}` : 'Already aligned' }}</button></div><div class="fundamentals-auf-answers"><button v-for="turn in aufTurns" :key="turn" type="button" :class="{ selected: aufAnswer === turn }" @click="aufAnswer = turn">{{ turn || 'No turn' }}</button></div><p v-if="aufAnswer !== null" class="fundamentals-auf-feedback" role="status">{{ aufAnswer === aufSolutions[aufCase] ? 'Correct — the side colors now line up.' : 'Try the inverse of the shown top offset.' }}</p></div><PracticeCubeNet :puzzle="puzzle" :algorithm="aufTurns[aufCase]" :label="`AUF drill with top offset ${aufTurns[aufCase] || 'none'}`" /></div>
      <div class="fundamentals-next"><button type="button" @click="puzzle === '2x2' ? emit('openTwoByTwo') : emit('openThreeByThree')">Study every {{ puzzle }} case <ArrowRight :size="16" /></button></div>
    </template>

    <template v-else>
      <div class="fundamentals-heading"><div><span class="eyebrow">WATCH AND PRACTICE</span><h2>{{ puzzle }} video library</h2><p>Choose a lesson, then use the method and case tabs to practice the moves.</p></div></div>
      <div class="fundamentals-videos"><div class="fundamentals-video-list"><button v-for="item in videoList" :key="item.id" type="button" :class="{ active: activeVideo.id === item.id }" @click="video = item.id"><strong>{{ item.title }}</strong><span>{{ item.note }}</span></button></div><div class="fundamentals-video-player"><iframe :key="activeVideo.id" :src="`https://www.youtube-nocookie.com/embed/${activeVideo.id}`" :title="activeVideo.title" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen /><div><strong>{{ activeVideo.title }}</strong><span>{{ activeVideo.author }}</span><a :href="`https://www.youtube.com/watch?v=${activeVideo.id}`" target="_blank" rel="noopener noreferrer">Open video <ArrowUpRight :size="15" /></a></div></div></div>
    </template>
  </section>
</template>
