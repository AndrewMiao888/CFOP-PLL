<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowUpRight, ChevronLeft, ChevronRight } from '@lucide/vue'
import { referenceSources } from '~/utils/case-data'
import type { GuideId } from '~/data/guide-index'
import { withAppBase } from '~/utils/app-path'

const props = withDefaults(defineProps<{ guide: GuideId; page?: number; url?: string }>(), { page: 1 })
const source = computed(() => ({ ...referenceSources[props.guide], url: props.url || referenceSources[props.guide].url }))
const baseURL = useRuntimeConfig().app.baseURL
const current = ref(props.page)
const loaded = ref(false)
watch(() => [props.guide, props.page], () => { current.value = Math.min(source.value.pages, Math.max(1, props.page)) })
const src = computed(() => `${withAppBase(`/reference/${props.guide}.pdf`, baseURL)}#page=${current.value}&zoom=page-width`)
watch(src, () => { loaded.value = false })
</script>

<template>
  <div class="guide-reader">
    <div class="guide-reader-toolbar">
      <div>
        <button type="button" aria-label="Previous source page" :disabled="current === 1" @click="current--"><ChevronLeft :size="17" /></button>
        <label>PDF page <select v-model.number="current" aria-label="Source PDF page"><option v-for="n in source.pages" :key="n" :value="n">{{ n }}</option></select><span>/ {{ source.pages }}</span></label>
        <button type="button" aria-label="Next source page" :disabled="current === source.pages" @click="current++"><ChevronRight :size="17" /></button>
      </div>
      <a :href="source.url" target="_blank" rel="noopener noreferrer">Creator source <ArrowUpRight :size="15" /></a>
    </div>
    <p v-if="!loaded" class="guide-reader-loading" role="status">Loading Cubeflow’s saved PDF copy…</p>
    <iframe :key="src" :src="src" :title="`${source.name} PDF copy`" :data-loaded="loaded" loading="lazy" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin" @load="loaded = true" />
    <p class="guide-reader-note">Saved PDF copy hosted by Cubeflow. Published algorithm and diagram edits appear in the case cards below.</p>
  </div>
</template>
