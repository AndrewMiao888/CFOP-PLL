<script setup lang="ts">
const props = defineProps<{ to: string }>()
const destination = computed(() => {
  if (!props.to.startsWith('/') || props.to === '/cubeacademy' || props.to.startsWith('/cubeacademy/')) return props.to
  return props.to === '/' ? '/cubeacademy/' : `/cubeacademy${props.to}`
})
</script>

<template>
  <NuxtLink :to="destination" v-bind="$attrs"><slot /></NuxtLink>
</template>
