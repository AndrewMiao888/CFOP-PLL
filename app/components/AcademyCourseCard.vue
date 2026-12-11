<script setup lang="ts">
import { ArrowUpRight, Check } from '@lucide/vue'
import type { TutorialSeries } from '~/data/academy'
defineProps<{ item: TutorialSeries; complete?: boolean }>()
</script>
<template>
  <AcademyLink :to="`/learn/${item.slug}`" class="academy-course-card" :class="`accent-${item.accent}`"><div class="academy-card-art"><span class="mini-cube"><i v-for="n in 9" :key="n" /></span><span v-if="complete" class="academy-complete-badge"><Check :size="14" /> Done</span></div><div class="academy-card-meta"><span>{{ item.difficulty }}</span><span>{{ item.videos }} {{ item.videos === 1 ? 'video' : 'videos' }}</span></div><h3>{{ item.title }}</h3><p>{{ item.description }}</p><span class="academy-card-link">Start learning <ArrowUpRight :size="17" /></span></AcademyLink>
</template>
