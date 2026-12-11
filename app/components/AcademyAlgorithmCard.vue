<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { AlgorithmCollection } from '~/data/academy'
defineProps<{ item: AlgorithmCollection }>()
</script>
<template>
  <AcademyLink :to="`/algorithms/${item.slug}`" class="academy-alg-card"><div class="academy-alg-card-top"><span>{{ item.count }}</span><small>ALGS</small></div><div><span class="academy-pill">{{ item.difficulty }}</span><h3>{{ item.title }}</h3><p>{{ item.description }}</p></div><span class="academy-card-link">View algorithms <ArrowUpRight :size="17" /></span></AcademyLink>
</template>
