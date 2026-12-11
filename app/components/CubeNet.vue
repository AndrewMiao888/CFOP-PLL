<script setup lang="ts">
import type { Facelets, FaceName } from '~/utils/cube'
import { stickerColors } from '~/utils/cube'

defineProps<{ faces: Facelets }>()
const layout: FaceName[] = ['U', 'L', 'F', 'R', 'B', 'D']
</script>

<template>
  <div class="cube-net" role="img" aria-label="Current cube state shown as an unfolded net">
    <div v-for="face in layout" :key="face" class="net-face" :class="`net-face--${face.toLowerCase()}`">
      <div v-for="(sticker, index) in faces[face]" :key="index" class="net-sticker" :style="{ backgroundColor: stickerColors[sticker] || '#ddd' }" />
    </div>
  </div>
</template>
