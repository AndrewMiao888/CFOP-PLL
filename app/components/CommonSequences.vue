<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from '@lucide/vue'
import { commonSequences } from '~/data/common-sequences'

defineEmits<{openCase:[id:string]}>()
const families = computed(() => [...new Set(commonSequences.map(item => item.family))])
</script>

<template>
  <section class="common-sequences">
    <div class="common-sequences-intro"><span class="eyebrow">MOVE GROUP GLOSSARY</span><h2>Common sequences</h2><p>Read a named group as the moves shown here. In a case algorithm, perform only the written moves; the name is a memory aid.</p></div>
    <section v-for="family in families" :key="family" class="common-sequences-family"><h3>{{ family }}</h3><div class="common-sequences-grid"><article v-for="item in commonSequences.filter(entry => entry.family === family)" :key="item.name" class="common-sequence-card"><h4>{{ item.name }}</h4><code>{{ item.moves }}</code><p>{{ item.explanation }}</p><button v-if="item.exampleId" type="button" @click="$emit('openCase', item.exampleId)">See an example <ArrowRight :size="14" /></button></article></div></section>
  </section>
</template>
