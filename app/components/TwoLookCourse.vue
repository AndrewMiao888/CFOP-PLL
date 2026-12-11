<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowRight, ArrowUpRight, BookOpen, Check, CheckCircle2, Download, Play, Pencil, Sparkles } from '@lucide/vue'
import type { Lesson } from '~/data/lessons'
import { twoLookIds, twoLookNames, twoLookCues, twoLookStages } from '~/data/two-look'
import type { TwoLookSet } from '~/data/two-look'
import type { CubeCase } from '~/utils/case-data'
import { builtInCases } from '~/utils/case-data'
import type { CasePersonalization } from '~/utils/diagram'
import { caseDiagram } from '~/utils/diagram'
import { videoForLesson } from '~/utils/videos'
// @ts-ignore Shared annotation key.
import { algorithmKey } from '~/lib/algorithm-markings.js'

const props = defineProps<{
  set: TwoLookSet; cases: CubeCase[]; lessons: Lesson[]; mastered: string[]; completed: string[];
  preferred: Record<string, string>; edits: Record<string, CasePersonalization>; palette: Record<string, string>
}>()
const emit = defineEmits<{ 'update:set': [value: TwoLookSet]; open: [id: string]; lesson: [id: string]; mastered: [id: string]; pdf: []; guide: [] }>()
const selectedStage = ref(0)
const videoColumn = ref<HTMLElement | null>(null)
const caseName = (item: CubeCase) => item.name !== builtInCases.find(original => original.id === item.id)?.name ? item.name : twoLookNames[item.id]
async function chooseStage(index: number) {
  selectedStage.value = index
  await nextTick()
  if (window.matchMedia('(max-width: 1000px)').matches) videoColumn.value?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
}
watch(() => props.set, () => { selectedStage.value = 0 })
const stages = computed(() => twoLookStages[props.set])
const total = computed(() => twoLookIds[props.set].length)
const learned = computed(() => twoLookIds[props.set].filter(id => props.mastered.includes(id)).length)
const activeLesson = computed(() => props.lessons.find(lesson => lesson.id === stages.value[selectedStage.value]!.lesson)!)
const stageCases = (ids: string[]) => ids.map(id => props.cases.find(item => item.id === id)).filter((item): item is CubeCase => !!item)
function diagram(item: CubeCase, edgesOnly: boolean) {
  const value = JSON.parse(JSON.stringify(props.edits[item.id]?.diagram || caseDiagram(item, props.preferred[item.id])))
  if (edgesOnly) {
    for (const i of [0, 2, 6, 8]) value.faces.U[i] = '_'
    for (const face of ['F','R','B','L']) for (const i of [0, 2]) value.faces[face][i] = '_'
  }
  return value
}
</script>
<template>
  <div class="two-look-course">
    <section class="course-hero">
      <div class="course-hero-copy"><span class="hero-eyebrow"><span /> YOUR NEXT BREAKTHROUGH</span><h1>Less to memorize.<br /><em>More to master.</em></h1><p>Finish the last layer in small, learnable steps. Watch CubeHead explain it, recognize the case, then make the algorithm yours.</p><div class="course-hero-tags"><span><Play :size="13" /> CubeHead videos</span><span><Pencil :size="13" /> Editable cases</span><span><Download :size="13" /> Offline guides</span></div></div>
      <div class="course-hero-art" aria-hidden="true"><div class="course-art-orbit" /><div class="course-art-grid"><span v-for="i in 9" :key="i" :class="{ bright: [2,4,5,6,8].includes(i) }" /></div><div class="course-art-caption"><span>01 / ORIENT</span><ArrowRight :size="16" /><span>02 / PERMUTE</span></div><span class="course-art-note">A little clarity. A lot of progress.</span></div>
    </section>
    <div class="course-navigation"><div class="course-switch" role="tablist" aria-label="Two-look course"><button v-for="choice in (['OLL','PLL'] as const)" :key="choice" type="button" role="tab" :aria-selected="set === choice" :class="{ active: set === choice }" @click="emit('update:set', choice)"><span>{{ choice === 'OLL' ? '01' : '02' }}</span><div><strong>2-look {{ choice }}</strong><small>{{ choice === 'OLL' ? 'Make the yellow face' : 'Finish the cube' }}</small></div><span class="course-tab-count">{{ twoLookIds[choice].length }} ALGS</span></button></div><div class="course-downloads"><button type="button" class="secondary-button" @click="emit('guide')"><BookOpen :size="16" /> Lesson guide</button><button type="button" class="secondary-button" @click="emit('pdf')"><Download :size="16" /> Export {{ set }} cases</button></div></div>
    <div class="course-progress"><div><span class="eyebrow">YOUR {{ set }} TOOLKIT</span><strong>{{ learned }} <span>/ {{ total }} cases learned</span></strong></div><div class="course-progress-track" role="progressbar" :aria-label="`${set} cases learned`" :aria-valuenow="learned" :aria-valuemin="0" :aria-valuemax="total"><span :style="{ width: `${learned / total * 100}%` }" /></div><span>{{ learned === total ? 'Ready for a full solve' : 'Small steps, real progress' }}</span></div>
    <div class="course-layout">
      <div class="course-curriculum">
        <section v-for="(stage, index) in stages" :key="stage.lesson" class="course-stage" :class="{ 'course-stage--active': selectedStage === index }">
          <div class="course-stage-head"><span class="stage-number">0{{ index + 1 }}</span><div><span class="eyebrow">LOOK {{ index + 1 }} / {{ stage.ids.length }} ALGORITHMS</span><h2>{{ stage.title }}</h2><p>{{ stage.summary }}</p></div><CheckCircle2 v-if="completed.includes(stage.lesson)" class="stage-complete" :size="22" aria-label="Lesson complete" /></div>
          <div class="course-stage-actions"><button type="button" :aria-pressed="selectedStage === index" @click="chooseStage(index)"><Play :size="14" /> {{ selectedStage === index ? 'Selected video' : 'Watch this stage' }}</button><button type="button" @click="emit('lesson', stage.lesson)"><BookOpen :size="14" /> Read & edit lesson <ArrowUpRight :size="13" /></button></div>
          <div class="course-case-grid"><article v-for="item in stageCases(stage.ids)" :key="item.id" class="course-case" :data-case="item.id"><button type="button" class="course-case-open" :aria-label="`Edit ${twoLookNames[item.id]}`" @click="emit('open', item.id)"><div class="course-case-visual"><CaseDiagram :diagram="diagram(item, set === 'OLL' && index === 0)" :set="item.set" :palette="palette" /><span>{{ set === 'OLL' && index === 0 ? 'EDGES ONLY' : edits[item.id] ? 'YOUR DIAGRAM' : item.name }}</span><ArrowUpRight class="course-case-arrow" :size="17" /></div><div class="course-case-copy"><h3>{{ caseName(item) }}</h3><p>{{ edits[item.id]?.notes || item.description || twoLookCues[item.id] }}</p><code><AlgorithmNotation :algorithm="preferred[item.id] || item.algorithm" :set="item.set" :marks="edits[item.id]?.markings?.[algorithmKey(preferred[item.id] || item.algorithm)]" compact /><span v-if="edits[item.id]?.auf ?? (!preferred[item.id] || preferred[item.id] === item.algorithm ? item.reference?.auf : undefined)"> / AUF: {{ edits[item.id]?.auf ?? item.reference?.auf }}</span></code></div></button><div class="course-case-foot"><button type="button" :class="{ learned: mastered.includes(item.id) }" :aria-pressed="mastered.includes(item.id)" @click="emit('mastered', item.id)"><CheckCircle2 :size="15" />{{ mastered.includes(item.id) ? 'Learned' : 'Mark learned' }}</button><button type="button" :aria-label="`Customize ${item.name}`" @click="emit('open', item.id)"><Pencil :size="14" /></button></div></article></div>
          <div v-if="set === 'OLL' && index === 0" class="course-callout"><Sparkles :size="19" /><div><strong>Got a dot? You already have the tools.</strong><p>Use the line algorithm once. Inspect the new L, use U to match the L diagram, then solve it. If a cross is already there, skip straight to look two.</p></div></div>
          <div v-if="set === 'PLL' && index === 0" class="course-callout"><Check :size="19" /><div><strong>Corners already in order? Take the skip.</strong><p>Use U to align the corners with the centers. Then check the edges. A finished stage never needs another algorithm.</p></div></div>
        </section>
        <section class="course-finish"><span class="course-finish-icon"><CheckCircle2 :size="27" /></span><div><span class="eyebrow">BRING IT ALL TOGETHER</span><h2>Make it part of your next solve.</h2><p>Recognition, a steady grip, and one decision at a time.</p></div><button type="button" class="primary-button" @click="emit('lesson', 'twolook-practice')">Practice plan <ArrowRight :size="16" /></button></section>
      </div>
      <aside ref="videoColumn" class="course-video-column"><div class="course-video-sticky"><TutorialVideo v-if="activeLesson" :key="activeLesson.id" v-bind="videoForLesson(activeLesson)" /><div class="course-coach"><span class="eyebrow">YOUR CUBE, YOUR VERSION</span><h3>Learn it. Then own it.</h3><p>Open any case to rotate its diagram, paint stickers, add arrows, change moves, or save your own tutorial. Changes carry into the full library.</p><p>Match your algorithm’s diagram. The video may teach a different version or holding angle.</p><button type="button" @click="emit('guide')"><Download :size="15" /> Download two-look lesson guide</button></div></div></aside>
    </div>
  </div>
</template>
