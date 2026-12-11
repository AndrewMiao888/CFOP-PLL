<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import type { Lesson } from '~/data/lessons'
import { stageForLesson } from '~/utils/method-stage'

const props = defineProps<{ lesson: Lesson }>()
const stage = computed(() => stageForLesson(props.lesson))
</script>
<template>
  <div v-if="stage" class="method-stage-visual">
    <div class="method-stage-visual-cube"><CaseDiagram :diagram="stage.diagram" set="Custom" large /></div>
    <div class="method-stage-visual-copy"><span class="eyebrow">STAGE GOAL · 3D DIAGRAM</span><p>{{ stage.caption }}</p><small>Highlighted stickers show the stage goal. Gray stickers are unrestricted. Drag the cube to inspect it.</small><a v-if="stage.source" :href="stage.source" target="_blank" rel="noopener noreferrer">Read the original step guide <ArrowUpRight :size="14" /></a></div>
  </div>
</template>
