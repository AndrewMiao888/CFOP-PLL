<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight } from '@lucide/vue'
import { keyholeCases } from '~/utils/case-data'
import type { CubeCase } from '~/utils/case-data'
import { caseDiagram } from '~/utils/diagram'
import type { CasePersonalization } from '~/utils/diagram'
import { stickerColors } from '~/utils/cube'
import { videos } from '~/utils/videos'
// @ts-ignore Shared normalized move key.
import { algorithmKey } from '~/lib/algorithm-markings.js'
const props=defineProps<{ personalizations:Record<string,CasePersonalization>; preferred:Record<string,string>; cases:CubeCase[] }>()
const emit=defineEmits<{openCase:[id:string]}>()
const kind=ref<'corner'|'edge'>('corner'), slot=ref('FR')
const entries=computed(()=>keyholeCases.filter(c=>c.keyhole!.kind===kind.value&&c.keyhole!.target===slot.value).map(c=>props.cases.find(item=>item.id===c.id)||c))
</script>
<template>
  <section class="keyhole-practice" aria-label="Keyhole practice">
    <div class="keyhole-intro"><h4>One piece solved. One working slot.</h4><p>Keyhole finishes a pair by keeping its solved piece in place and using an unfinished piece in another slot. These 36 legal practice setups can each be studied as a corner insertion or an edge insertion: 72 editable studies across all four slots.</p><ol><li>Start solved, white below and blue in front. Apply the setup shown on the card.</li><li>Find the solved piece in your target slot and the unfinished piece named in the condition.</li><li>Adjust D, perform the short insertion, then undo D. Keep the original front throughout.</li><li>Check the cross, target pair and the other completed pairs. A working slot is required; these are not last-pair shortcuts.</li></ol></div>
    <div class="keyhole-filters" role="group" aria-label="Keyhole piece"><button v-for="piece in (['corner','edge'] as const)" :key="piece" :class="{active:kind===piece}" :aria-pressed="kind===piece" @click="kind=piece">Insert {{ piece }} · {{ piece==='corner'?'edge':'corner' }} already solved</button></div>
    <div class="keyhole-filters" role="group" aria-label="Keyhole target slot"><button v-for="target in ['FR','FL','BR','BL']" :key="target" :class="{active:slot===target}" :aria-pressed="slot===target" @click="slot=target">{{ target }}</button></div>
    <div class="keyhole-grid"><article v-for="item in entries" :key="item.id" class="keyhole-case"><div class="keyhole-case-header"><CaseDiagram :diagram="personalizations[item.id]?.diagram||caseDiagram(item)" set="F2L" :palette="stickerColors" /><div><h4>{{ item.name }}</h4><small>{{ item.keyhole!.condition }}</small></div></div><p>{{ item.description }}</p><div class="keyhole-setup"><b>SETUP FROM SOLVED · BLUE FRONT</b>{{ personalizations[item.id]?.setup || item.keyhole!.setup }}</div><AlgorithmNotation :algorithm="preferred[item.id]||item.algorithm" set="F2L" :marks="personalizations[item.id]?.markings?.[algorithmKey(preferred[item.id]||item.algorithm)]" /><button type="button" class="secondary-button" @click="emit('openCase',item.id)">Open & edit this study <ArrowRight :size="15" /></button></article></div>
    <TutorialVideo v-bind="videos.keyhole" />
  </section>
</template>
