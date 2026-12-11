<script setup lang="ts">
import { ArrowUpRight, Heart } from '@lucide/vue'
import { gear } from '~/data/academy'
definePageMeta({ alias: '/cubeacademy/buyers-guide' })
const active = ref('All')
const saved = ref<string[]>([])
const filters = ['All', 'Premium', 'Value', 'Budget', 'Smart']
const filtered = computed(() => gear.filter(item => active.value === 'All' || item.kind === active.value))
function toggle(name: string) { saved.value = saved.value.includes(name) ? saved.value.filter(item => item !== name) : [...saved.value, name] }
useSeoMeta({ title: '3×3 Buyer’s Guide — Cube Academy', description: 'A guide to beginner, value, premium and smart speedcubes.' })
</script>
<template>
  <div class="academy-page"><section class="academy-page-hero academy-buyers-hero academy-container"><div><span class="academy-kicker">3×3 buyer’s guide</span><h1>Find your<br><em>next cube.</em></h1><p>From a first magnetic speedcube to a premium flagship, compare the picks highlighted by Cube Academy.</p></div><CubeArtwork compact accent="coral" /></section><section class="academy-container academy-library-controls"><div class="academy-filter-tabs"><button v-for="filter in filters" :key="filter" type="button" :class="{ active: active === filter }" @click="active = filter">{{ filter }}</button></div><span class="academy-guide-note">Prices are reference snapshots and may change.</span></section><section class="academy-section academy-container"><div class="academy-gear-grid"><article v-for="item in filtered" :key="item.name" class="academy-gear-card"><div class="academy-gear-art" :class="`accent-${item.accent}`"><span class="mini-cube large"><i v-for="n in 9" :key="n" /></span><button type="button" :aria-label="`Save ${item.name}`" :class="{ saved: saved.includes(item.name) }" @click="toggle(item.name)"><Heart :size="18" :fill="saved.includes(item.name) ? 'currentColor' : 'none'" /></button></div><div class="academy-gear-copy"><span>{{ item.tag }}</span><h2>{{ item.name }}</h2><p>{{ item.blurb }}</p><div><strong>{{ item.price }}</strong><a href="https://www.cube.academy/3x3-buyers-guide" target="_blank" rel="noreferrer">Official guide <ArrowUpRight :size="15" /></a></div></div></article></div></section></div>
</template>
