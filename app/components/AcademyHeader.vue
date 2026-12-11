<script setup lang="ts">
import { Menu, Search, X } from '@lucide/vue'
import { algorithmCollections, tutorialSeries } from '~/data/academy'

const route = useRoute()
const mobileOpen = ref(false)
const searchOpen = ref(false)
const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const links = [
  { to: '/learn', label: 'Tutorials' }, { to: '/videos', label: 'CubeHead videos' }, { to: '/algorithms', label: 'Algorithms' },
  { to: '/buyers-guide', label: 'Buyer’s guide' }, { to: '/cfop-pack', label: 'CFOP pack' }
]
const results = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return []
  return [...tutorialSeries.map(item => ({ to: `/learn/${item.slug}`, title: item.title, type: 'Tutorial' })), ...algorithmCollections.map(item => ({ to: `/algorithms/${item.slug}`, title: item.title, type: 'Algorithms' }))].filter(item => item.title.toLowerCase().includes(needle)).slice(0, 6)
})
watch(() => route.fullPath, () => { mobileOpen.value = false; searchOpen.value = false; query.value = '' })
watch(searchOpen, async open => { if (open) { await nextTick(); searchInput.value?.focus() } })
function active(to: string) {
  const path = to === '/' ? '/cubeacademy/' : `/cubeacademy${to}`
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>
<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="academy-header">
    <div class="academy-container academy-header-inner">
      <AcademyLink to="/" class="academy-brand"><AcademyLogo /></AcademyLink>
      <nav class="academy-desktop-nav" aria-label="Main navigation"><AcademyLink v-for="link in links" :key="link.to" :to="link.to" :aria-current="active(link.to) ? 'page' : undefined" :class="{ active: active(link.to) }">{{ link.label }}</AcademyLink></nav>
      <div class="academy-header-actions">
        <button type="button" class="academy-icon-button" aria-label="Search Cube Academy" :aria-expanded="searchOpen" @click="searchOpen = !searchOpen"><Search :size="19" /></button>
        <AcademyLink to="/studio" class="academy-studio-link">Open studio <span>↗</span></AcademyLink>
        <button type="button" class="academy-icon-button academy-mobile-toggle" :aria-label="mobileOpen ? 'Close menu' : 'Open menu'" :aria-expanded="mobileOpen" @click="mobileOpen = !mobileOpen"><X v-if="mobileOpen" :size="21" /><Menu v-else :size="21" /></button>
      </div>
    </div>
    <div v-if="searchOpen" class="academy-search-panel">
      <div class="academy-search-box academy-container"><Search :size="19" /><input ref="searchInput" v-model="query" type="search" placeholder="Search tutorials and algorithms…" aria-label="Search tutorials and algorithms" @keydown.esc="searchOpen = false"><button type="button" @click="searchOpen = false"><X :size="18" /><span class="sr-only">Close search</span></button></div>
      <div v-if="query" class="academy-search-results academy-container" role="status"><AcademyLink v-for="result in results" :key="result.to" :to="result.to"><span>{{ result.type }}</span><strong>{{ result.title }}</strong></AcademyLink><p v-if="!results.length">No matching lessons or collections.</p></div>
    </div>
    <nav v-if="mobileOpen" class="academy-mobile-nav" aria-label="Mobile navigation"><AcademyLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }} <span>→</span></AcademyLink><AcademyLink to="/studio">Open Cubeflow studio <span>↗</span></AcademyLink></nav>
  </header>
</template>
