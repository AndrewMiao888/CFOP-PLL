<script setup lang="ts">
import { computed } from 'vue'
import type { AlgorithmMark } from '~/utils/annotations'
// @ts-ignore Shared with the mathematical annotation tests.
import { notationSegments } from '~/lib/algorithm-markings.js'
const props=withDefaults(defineProps<{algorithm:string;set?:string;marks?:AlgorithmMark[];compact?:boolean}>(),{set:''})
const segments=computed(()=>notationSegments(props.algorithm,props.set,props.marks))
const explicitGrouping=computed(()=>/[()[\]]/.test(props.algorithm))
const rawAlgorithm=computed(()=>props.algorithm.replace(/\s+/g,' ').trim())
</script>
<template>
 <span class="algorithm-notation" :class="{'notation-compact':compact}" :aria-label="algorithm">
  <code v-if="explicitGrouping" class="notation-raw">{{ rawAlgorithm }}</code>
  <template v-else>
   <span v-for="s in segments" :key="s.start" class="notation-segment" :class="[`notation-${s.kind}`,{'notation-bold':s.emphasis}]" :title="s.note||undefined" :data-start="s.start" :data-end="s.end">
    <span class="notation-moves"><span v-if="s.kind==='insert'" class="notation-bracket">[</span><span v-else-if="s.kind==='trigger'||s.kind==='setup'" class="notation-bracket">(</span>{{ s.moves }}<span v-if="s.kind==='insert'" class="notation-bracket">]</span><span v-else-if="s.kind==='trigger'||s.kind==='setup'" class="notation-bracket">)</span><sup v-if="s.regrip" title="Regrip allowed">*</sup></span>
    <small v-if="s.label">{{ s.label }}<template v-if="s.regrip"> · regrip</template></small>
    <span v-if="s.note&&!compact" class="notation-note">{{ s.note }}</span>
   </span>
  </template>
 </span>
</template>
<style scoped>
.notation-raw{white-space:pre-wrap;word-break:break-word}
</style>
