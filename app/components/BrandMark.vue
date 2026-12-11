<script setup lang="ts">
import { useId } from 'vue'

withDefaults(defineProps<{ size?: number; loading?: boolean }>(), { size: 34, loading: false })
const gradient = `cubeflow-${useId().replace(/:/g, '')}`
</script>

<template>
  <span class="cube-brand" :class="{ 'cube-brand--loading': loading }" :style="{ '--brand-size': `${size}px` }" aria-hidden="true">
    <svg viewBox="0 0 100 100" role="presentation">
      <defs>
        <linearGradient :id="`${gradient}-top`" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dcff26"/><stop offset=".53" stop-color="#62df35"/><stop offset="1" stop-color="#08b779"/></linearGradient>
        <linearGradient :id="`${gradient}-front`" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffcf32"/><stop offset=".48" stop-color="#ff8738"/><stop offset="1" stop-color="#f02d72"/></linearGradient>
        <linearGradient :id="`${gradient}-right`" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#27e2bb"/><stop offset=".5" stop-color="#33c8d9"/><stop offset="1" stop-color="#646be8"/></linearGradient>
      </defs>
      <g stroke="#170a25" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
        <path :fill="`url(#${gradient}-top)`" d="M50 8 91 31 50 54 9 31Z" />
        <path :fill="`url(#${gradient}-front)`" d="M9 31 50 54v42L9 73Z" />
        <path :fill="`url(#${gradient}-right)`" d="M50 54 91 31v42L50 96Z" />
        <path fill="none" d="M9 31 50 54 91 31M50 8v46M29.5 42.5v42M9 52l41 23M70.5 42.5v42M50 75l41-23" />
      </g>
    </svg>
  </span>
</template>

<style scoped>
.cube-brand{--brand-size:34px;display:inline-flex;width:var(--brand-size);height:var(--brand-size);flex-shrink:0;margin:2px;transition:transform .2s ease}
.cube-brand svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 2px 3px #05020b70)}
.cube-brand:hover{transform:translateY(-1px) scale(1.06)}
.cube-brand--loading svg{animation:brand-turn 8s linear infinite}
@keyframes brand-turn{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.cube-brand,.cube-brand svg{animation:none!important;transition:none!important}}
</style>
