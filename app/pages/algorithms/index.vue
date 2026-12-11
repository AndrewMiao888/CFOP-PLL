<script setup lang="ts">
import { Search } from '@lucide/vue'
import { algorithmCollections } from '~/data/academy'
definePageMeta({ alias: '/cubeacademy/algorithms' })
const active = ref('Popular 🔥')
const query = ref('')
const filters = ['Popular 🔥', 'Beginner', 'F2L', 'Last Layer', 'All']
const filtered = computed(() => algorithmCollections.filter(item => (active.value === 'All' || active.value === 'Popular 🔥' || item.category === active.value) && (!query.value.trim() || `${item.title} ${item.description}`.toLowerCase().includes(query.value.toLowerCase()))))
useSeoMeta({ title: '3×3 Algorithms — Cube Academy', description: 'Browse beginner, F2L, OLL and PLL algorithm collections.' })
</script>
<template>
  <div class="academy-page"><section class="academy-page-hero academy-page-hero--dark"><div class="academy-container academy-page-hero-inner"><div><span class="academy-kicker">3×3 algorithms</span><h1>Find the right alg.<br><em>Make it yours.</em></h1><p>Start with a small beginner set, then expand into intuitive F2L, full OLL and full PLL.</p></div><CubeArtwork compact accent="yellow" /></div></section><section class="academy-container academy-library-controls"><div class="academy-filter-tabs" role="group" aria-label="Algorithm category"><button v-for="filter in filters" :key="filter" type="button" :class="{ active: active === filter }" @click="active = filter">{{ filter }}</button></div><label class="academy-inline-search"><Search :size="17" /><span class="sr-only">Search collections</span><input v-model="query" type="search" placeholder="Search collections…"></label></section><section class="academy-section academy-container academy-library-section"><p class="academy-results-count">{{ filtered.length }} collections</p><div class="academy-alg-grid"><AcademyAlgorithmCard v-for="item in filtered" :key="item.slug" :item="item" /></div></section></div>
</template>
