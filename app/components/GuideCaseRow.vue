<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Check, Heart, Pencil } from '@lucide/vue'
import type { CubeCase } from '~/utils/case-data'
import type { CasePersonalization } from '~/utils/diagram'
import { caseDiagram } from '~/utils/diagram'
import { stickerColors } from '~/utils/cube'
import { ollMemory, pllNotes } from '~/data/guide-case-notes'
// @ts-ignore Shared algorithm identity is implemented in JavaScript.
import { algorithmKey } from '~/lib/algorithm-markings.js'

const props = defineProps<{ item: CubeCase; personalization?: CasePersonalization; preferred?: string; learned: boolean; favorite?: boolean; palette?: Record<string,string> }>()
defineEmits<{ open: []; learn: []; toggleFavorite: [] }>()
const moves = computed(() => props.preferred || props.item.algorithm)
const diagram = computed(() => props.personalization?.diagram || caseDiagram(props.item, props.preferred))
const colors = computed(() => props.palette || stickerColors)
const solutions = computed(() => props.personalization?.solutions ?? props.item.reference?.solutions ?? [])
const auf = computed(() => (props.personalization?.auf ?? props.item.reference?.auf) || 'None')
</script>

<template>
  <article class="guide-case-row" :data-case="item.id">
    <button type="button" class="guide-case-open" @click="$emit('open')">
      <CaseDiagram :diagram="diagram" :set="item.set" :palette="colors" />
      <span>
        <small>{{ item.group }}<template v-if="item.reference?.page"> · PDF {{ item.reference.page }}</template></small>
        <strong><span v-if="item.set === 'F2L' && item.number !== null" class="guide-case-number">Case {{ item.number }} · </span>{{ item.name }}</strong>
        <span class="guide-primary-alg"><AlgorithmNotation :algorithm="moves" :set="item.set" :marks="personalization?.markings?.[algorithmKey(moves)]" compact /></span>
        <em v-if="item.reference?.diagramAngle">Diagram view: {{ item.reference.diagramAngle }}</em>
        <em v-if="item.reference?.tags?.length">{{ item.reference.tags.join(' · ') }}</em>
      </span>
      <ArrowRight :size="17" />
    </button>
    <div v-if="item.set === 'F2L'" class="guide-case-details">
      <p v-if="item.reference?.setup"><b>Setup:</b> <code>{{ personalization?.setup || item.reference.setup }}</code><span v-if="item.reference?.focusPair"> · Focus pair {{ item.reference.focusPair }}</span></p>
      <div class="guide-slot-solutions">
        <div v-for="(solution, index) in solutions" :key="`${solution.slot}-${index}`" class="guide-slot-solution">
          <b :title="{FR:'Front right',FL:'Front left',BR:'Back right',BL:'Back left'}[solution.slot]">{{ solution.slot }}</b>
          <code>{{ solution.algorithm }}</code>
          <small v-if="solution.condition">{{ solution.condition }}</small>
        </div>
      </div>
    </div>
    <div v-else-if="item.set === 'OLL'" class="guide-case-details">
      <p v-if="ollMemory[item.id]"><b>Remember:</b> {{ ollMemory[item.id] }}</p>
      <p v-if="item.alternatives.length"><b>Alternatives:</b> <code v-for="(alternative, index) in item.alternatives" :key="index">{{ alternative }}</code></p>
    </div>
    <div v-else-if="item.set === 'PLL'" class="guide-case-details">
      <p><b>Recognize:</b> {{ pllNotes[item.id]?.recognition }}</p>
      <p><b>Execution:</b> {{ pllNotes[item.id]?.execution }}</p>
      <p class="guide-case-facts"><span v-if="item.reference?.probability">Chance {{ item.reference.probability }}</span><span>AUF {{ auf }}</span></p>
    </div>
    <div class="guide-case-actions"><button type="button" class="guide-case-edit-button" :aria-label="`Edit ${item.name} diagram and colours`" @click="$emit('open')"><Pencil :size="14" /> Edit diagram & colours</button><button type="button" class="guide-learn-button" :class="{learned}" :aria-label="`${learned ? 'Unmark' : 'Mark'} ${item.name} learned`" :aria-pressed="learned" @click="$emit('learn')"><Check :size="14" />{{ learned ? 'Learned' : 'Mark learned' }}</button><button v-if="favorite !== undefined" type="button" class="guide-favorite-button" :aria-label="favorite ? 'Remove favorite' : 'Add favorite'" :aria-pressed="favorite" @click="$emit('toggleFavorite')"><Heart :size="14" :fill="favorite ? 'currentColor' : 'none'" /></button></div>
  </article>
</template>
