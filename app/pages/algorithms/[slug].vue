<script setup lang="ts">
import { Check, Copy, Heart, Search } from '@lucide/vue'
import { algorithmCollections } from '~/data/academy'
import { builtInCases } from '~/utils/case-data'
import { twoLookIds } from '~/data/two-look'
import { withAppBase } from '~/utils/app-path'
definePageMeta({ alias: '/cubeacademy/algorithms/:slug' })
const route = useRoute()
const baseURL = useRuntimeConfig().app.baseURL
const appPath = (path: string) => withAppBase(path, baseURL)
const collection = computed(() => algorithmCollections.find(item => item.slug === route.params.slug))
if (!collection.value) throw createError({ statusCode: 404, statusMessage: 'Algorithm collection not found' })
useSeoMeta({ title: () => `${collection.value!.title} — Cube Academy`, description: () => collection.value!.description })
const query = ref('')
const copied = ref('')
const { progress, toggleFavorite } = useAcademyProgress()
const beginner = [
  { id: 'beginner-white-cross', name: 'White cross helper', set: 'Beginner', group: 'First layer', algorithm: "F R U R' U' F'", description: 'Restore a displaced cross edge.' },
  { id: 'beginner-corners', name: 'First-layer corners', set: 'Beginner', group: 'First layer', algorithm: "R U R' U'", description: 'Repeat the right-hand trigger to place a corner.' },
  { id: 'beginner-middle-right', name: 'Middle edge — right', set: 'Beginner', group: 'Middle layer', algorithm: "U R U' R' U' F' U F", description: 'Insert a top edge into the right slot.' },
  { id: 'beginner-middle-left', name: 'Middle edge — left', set: 'Beginner', group: 'Middle layer', algorithm: "U' L' U L U F U' F'", description: 'Insert a top edge into the left slot.' },
  { id: 'beginner-yellow-cross', name: 'Yellow cross', set: 'Beginner', group: 'Last layer', algorithm: "F R U R' U' F'", description: 'Orient the final four edges.' },
  { id: 'beginner-yellow-corners', name: 'Orient yellow corners', set: 'Beginner', group: 'Last layer', algorithm: "R U R' U R U2 R'", description: 'Orient the last-layer corners.' },
  { id: 'beginner-finish', name: 'Finish the edges', set: 'Beginner', group: 'Last layer', algorithm: "F2 U L R' F2 L' R U F2", description: 'Cycle the final edges into place.' }
].map(item => ({ ...item, diagram: undefined }))
const cases = computed(() => {
  if (collection.value!.set === 'Beginner') return beginner
  let list = builtInCases.filter(item => item.set === collection.value!.set)
  if (collection.value!.set === 'OLL' || collection.value!.set === 'PLL') {
    const source = collection.value!.set.toLowerCase()
    list = list.filter(item => item.reference?.source === source)
      .sort((a, b) => (a.reference?.order ?? 0) - (b.reference?.order ?? 0))
  }
  if (collection.value!.twoLook) {
    const ids = collection.value!.set === 'OLL' ? twoLookIds.OLL : twoLookIds.PLL
    list = ids.map(id => builtInCases.find(item => item.id === id)).filter((item): item is (typeof builtInCases)[number] => Boolean(item))
  }
  if (collection.value!.slug === 'intuitive-f2l') list = list.slice(0, 41)
  return list.slice(0, collection.value!.count)
})
const filtered = computed(() => cases.value.filter(item => !query.value.trim() || `${item.name} ${item.group} ${item.algorithm}`.toLowerCase().includes(query.value.toLowerCase())))
async function copyAlgorithm(id: string, algorithm: string) { await navigator.clipboard.writeText(algorithm); copied.value = id; setTimeout(() => { copied.value = '' }, 1400) }
</script>
<template>
  <div v-if="collection" class="academy-page"><section class="academy-case-hero"><div class="academy-container"><AcademyLink to="/algorithms" class="academy-back-link">← All algorithms</AcademyLink><div><span class="academy-kicker">{{ collection.count }} algorithms · {{ collection.difficulty }}</span><h1>{{ collection.title }}</h1><p>{{ collection.description }}</p></div></div></section><section v-if="collection.set === 'OLL' || collection.set === 'PLL'" class="academy-container academy-cubehead-source"><div><span class="academy-kicker">CUBEHEAD ORIGINAL ALG SET</span><strong>{{ collection.set === 'OLL' ? 'Full OLL Guide' : 'PLL' }}</strong><span>Cases, diagrams and primary algorithms follow the original CubeHead reference order.</span></div><a :href="appPath(`/reference/${collection.set.toLowerCase()}.pdf`)" target="_blank" rel="noopener noreferrer">Open source guide <span aria-hidden="true">↗</span></a></section><section class="academy-container academy-case-toolbar"><label class="academy-inline-search"><Search :size="17" /><span class="sr-only">Search this collection</span><input v-model="query" type="search" placeholder="Search by case or moves…"></label><span>{{ filtered.length }} cases</span></section><section class="academy-container academy-case-grid"><article v-for="item in filtered" :key="item.id" class="academy-case-card" :class="{ 'academy-case-card--cubehead': item.set === 'OLL' || item.set === 'PLL' }"><div class="academy-case-visual"><CaseDiagram v-if="item.diagram" :diagram="item.diagram" :set="item.set" :net="item.set !== 'OLL' && item.set !== 'PLL'" /><span v-else class="mini-cube large"><i v-for="n in 9" :key="n" /></span><button type="button" :class="{ saved: progress.favorites.includes(item.id) }" :aria-label="`Save ${item.name}`" @click="toggleFavorite(item.id)"><Heart :size="17" :fill="progress.favorites.includes(item.id) ? 'currentColor' : 'none'" /></button></div><span class="academy-case-group">{{ item.group }}</span><h2>{{ item.name }}</h2><p>{{ item.description }}</p><div class="academy-case-alg"><code>{{ item.algorithm }}</code><button type="button" @click="copyAlgorithm(item.id, item.algorithm)"><Check v-if="copied === item.id" :size="16" /><Copy v-else :size="16" /><span class="sr-only">Copy {{ item.name }}</span></button></div></article></section><div v-if="!filtered.length" class="academy-empty academy-container"><h2>No matching cases</h2><p>Try a different name or move sequence.</p><button type="button" class="academy-button secondary" @click="query = ''">Clear search</button></div></div>
</template>
