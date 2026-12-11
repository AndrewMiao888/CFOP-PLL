<script setup lang="ts">
import { ArrowRight, Lock, PlayCircle } from '@lucide/vue'
definePageMeta({ alias: '/cubeacademy/cfop-pack' })
const groups = [
  { name: 'Alg Pack', accent: 'purple', items: [['Intuitive F2L', '43 videos · 100+ min · PDFs'], ['F2L Piece Stuck', '37 videos · 80+ min · PDFs'], ['F2L Tricks', '14 videos · 30+ min · PDFs'], ['OLL', '58 videos · 70+ min · PDFs'], ['PLL', '22 videos · 50+ min · PDFs'], ['Extra LL', '12 videos · 40+ min · PDFs']] },
  { name: 'Practice Pack', accent: 'yellow', items: [['Practice Drills', '20 videos · 50+ min'], ['Practice Tools', 'PDFs · timer file · spreadsheet']] },
  { name: 'Pro Pack', accent: 'coral', items: [["Matty’s Algs", '30 videos · 65 min'], ["Matty’s Examples", '26 videos · 150 min']] }
]
useSeoMeta({ title: 'CFOP Pack — Cube Academy', description: 'An overview of the algorithm, practice and pro learning packs.' })
</script>
<template>
  <div class="academy-page"><section class="academy-pack-hero"><div class="academy-container"><span class="academy-kicker">CFOP pack</span><h1>Everything you need<br>to train <em>smarter.</em></h1><p>A structured overview of advanced F2L, last-layer algorithms, drills and solve examples shown on the official site.</p><a href="https://www.cube.academy/cfop-pack-content-overview" target="_blank" rel="noreferrer" class="academy-button primary">View official pack <ArrowRight :size="17" /></a></div></section><section class="academy-section academy-container academy-pack-groups"><article v-for="group in groups" :key="group.name" :class="`accent-${group.accent}`"><header><div><span class="academy-kicker">Course collection</span><h2>{{ group.name }}</h2></div><Lock :size="22" /></header><div class="academy-pack-grid"><div v-for="entry in group.items" :key="entry[0]"><PlayCircle :size="22" /><h3>{{ entry[0] }}</h3><p>{{ entry[1] }}</p><span>Course overview</span></div></div></article></section></div>
</template>
