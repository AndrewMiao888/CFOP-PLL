<script setup lang="ts">
import { Search } from '@lucide/vue'
import { tutorialSeries, type TutorialCategory } from '~/data/academy'
definePageMeta({ alias: '/cubeacademy/learn' })
useSeoMeta({ title: '3×3 Tutorials — Cube Academy', description: 'Learn the Rubik’s Cube with beginner, CFOP and improvement tutorials.' })
const active = ref<'All' | TutorialCategory>('All')
const query = ref('')
const categories: ('All' | TutorialCategory)[] = ['Beginner', 'CFOP', 'Improve', 'All']
const { progress } = useAcademyProgress()
const filtered = computed(() => tutorialSeries.filter(item => (active.value === 'All' || item.category === active.value) && (!query.value.trim() || `${item.title} ${item.description}`.toLowerCase().includes(query.value.toLowerCase()))))
</script>
<template>
  <div class="academy-page"><section class="academy-page-hero academy-container"><div><span class="academy-kicker">3×3 tutorials</span><h1>What do you want<br>to learn <em>next?</em></h1><p>Start from zero, build your CFOP foundation, or focus on the skills that move your average.</p></div><CubeArtwork compact accent="blue" /></section><section class="academy-container academy-library-controls"><div class="academy-filter-tabs" role="group" aria-label="Tutorial category"><button v-for="category in categories" :key="category" type="button" :class="{ active: active === category }" @click="active = category">{{ category }}</button></div><label class="academy-inline-search"><Search :size="17" /><span class="sr-only">Search tutorials</span><input v-model="query" type="search" placeholder="Search tutorials…"></label></section><section class="academy-section academy-container academy-library-section"><p class="academy-results-count">{{ filtered.length }} tutorial series</p><div v-if="filtered.length" class="academy-course-grid"><AcademyCourseCard v-for="item in filtered" :key="item.slug" :item="item" :complete="progress.completed.includes(item.slug)" /></div><div v-else class="academy-empty"><h2>No tutorials found</h2><p>Try a different search or category.</p><button type="button" class="academy-button secondary" @click="query = ''; active = 'All'">Clear filters</button></div></section></div>
</template>
