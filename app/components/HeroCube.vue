<script setup lang="ts">
const top = ['#fff6d4', '#ffdf66', '#ffe887', '#ffdf66', '#f9c944', '#ffe887', '#ffe887', '#ffdf66', '#fff2b5']
const front = ['#88dcbe', '#58c998', '#72d1aa', '#5ac799', '#43b987', '#83d5b2', '#74d2aa', '#4dbf8d', '#66c99f']
const right = ['#fa9a85', '#e96b69', '#f98a78', '#f2776e', '#f58d78', '#e76c65', '#fba28a', '#ea7468', '#f58c75']
</script>

<template>
  <div class="hero-cube-scene" aria-hidden="true">
    <div class="hero-cube-orbit hero-cube-orbit--one" />
    <div class="hero-cube-orbit hero-cube-orbit--two" />
    <div class="hero-cube-shadow" />
    <div class="hero-cube-object">
      <div class="hero-cube-face hero-cube-face--top"><span v-for="(color, i) in top" :key="i" :style="{ backgroundColor: color }" /></div>
      <div class="hero-cube-face hero-cube-face--front"><span v-for="(color, i) in front" :key="i" :style="{ backgroundColor: color }" /></div>
      <div class="hero-cube-face hero-cube-face--right"><span v-for="(color, i) in right" :key="i" :style="{ backgroundColor: color }" /></div>
    </div>
    <span class="hero-spark hero-spark--one">✦</span>
    <span class="hero-spark hero-spark--two">✳</span>
  </div>
</template>
