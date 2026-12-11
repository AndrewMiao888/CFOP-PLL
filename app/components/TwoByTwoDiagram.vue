<script setup lang="ts">
import { computed } from 'vue'
import { cubeModel, type CubeState } from '~/utils/cube'

const props = defineProps<{ algorithm?: string; state?: CubeState; label: string }>()
const facelets = computed(() => cubeModel.facelets(props.state ?? cubeModel.caseState(props.algorithm || '')))
</script>

<template>
  <div class="two2-diagram">
    <Cube3D :faces="facelets" :label="`${label} — interactive 3D 2 by 2 case`" :puzzle-size="2" controls />
  </div>
</template>
