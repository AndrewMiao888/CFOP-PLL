<script setup lang="ts">
import { computed } from 'vue'
import { cubeModel, stickerColors, type CubeState, type FaceName } from '~/utils/cube'

const props = defineProps<{ puzzle: '2x2' | '3x3'; label: string; algorithm?: string; state?: CubeState }>()
const facelets = computed(() => cubeModel.facelets(props.state ?? cubeModel.apply(cubeModel.solved(), props.algorithm || '')))
const positions: { face: FaceName; x: number; y: number }[] = [
  { face: 'U', x: 76, y: 4 }, { face: 'L', x: 4, y: 76 }, { face: 'F', x: 76, y: 76 },
  { face: 'R', x: 148, y: 76 }, { face: 'B', x: 220, y: 76 }, { face: 'D', x: 76, y: 148 },
]
const stickers = computed(() => props.puzzle === '2x2' ? [0, 2, 6, 8] : [0, 1, 2, 3, 4, 5, 6, 7, 8])
const width = computed(() => props.puzzle === '2x2' ? 30 : 19)
const pitch = computed(() => props.puzzle === '2x2' ? 32 : 21)
const columns = computed(() => props.puzzle === '2x2' ? 2 : 3)
</script>

<template>
  <svg class="practice-cube-net" viewBox="0 0 288 216" role="img" :aria-label="`${puzzle} sticker net: ${label}. Top above left, front, right, back; bottom below.`">
    <title>{{ label }}</title>
    <g v-for="position in positions" :key="position.face">
      <rect :x="position.x - 2" :y="position.y - 2" width="68" height="68" rx="6" fill="#1d2940" />
      <rect v-for="(sticker, index) in stickers" :key="sticker" :x="position.x + (index % columns) * pitch" :y="position.y + Math.floor(index / columns) * pitch" :width="width" :height="width" rx="2" :fill="stickerColors[facelets[position.face][sticker] || ''] || '#aab3c2'" />
    </g>
  </svg>
</template>
