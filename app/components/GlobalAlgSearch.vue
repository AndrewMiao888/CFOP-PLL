<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Check, Copy, Search, X } from '@lucide/vue'
import { builtInCases, keyholeCases } from '~/utils/case-data'
import type { CubeCase } from '~/utils/case-data'
import { previewForAlgorithm } from '~/utils/cube'
import { caseDiagram, setupDiagram } from '~/utils/diagram'
import type { CasePersonalization, DiagramData } from '~/utils/diagram'
import { algorithmKey } from '~/lib/algorithm-markings.js'
import { zbllCases } from '~/data/zbll-cases'
import type { CmsResponse } from '../../shared/cms'
import { withAppBase } from '~/utils/app-path'

type SearchSet = 'ALL' | CubeCase['set']
type SearchEntry = {
  id: string
  set: CubeCase['set']
  number: number | null
  name: string
  group: string
  algorithm: string
  alternatives: string[]
  solutions: Array<{ slot: string; algorithm: string; condition?: string }>
  setup: string
  angle: string
  page?: string
  diagram: DiagramData
  searchText: string
}

const open = ref(false)
const query = ref('')
const activeSet = ref<SearchSet>('ALL')
const selectedIndex = ref(0)
const copiedId = ref('')
const input = ref<HTMLInputElement | null>(null)
const router = useRouter()
const cmsCases = ref<Record<string, CasePersonalization>>({})
let previousFocus: HTMLElement | null = null

function angleFor(item: CubeCase) {
  const view = item.diagram?.view
  const rotation = (item.diagram?.rotation || 0) * 90
  const named = item.reference?.diagramAngle?.trim()
  if (named) return named
  if (view) return `Yaw ${view.yaw}° · pitch ${view.pitch}°${rotation ? ` · rotate ${rotation}°` : ''}`
  if (rotation) return `Rotate ${rotation}°`
  return item.set === 'F2L' ? 'White down · blue front' : 'Green front'
}

function angleForDiagram(set: CubeCase['set'], diagram: DiagramData, fallback: string) {
  const view = diagram.view
  const rotation = (diagram.rotation || 0) * 90
  if (view) return `Yaw ${view.yaw}° · pitch ${view.pitch}°${rotation ? ` · rotate ${rotation}°` : ''}`
  if (rotation) return `Rotate ${rotation}°`
  return fallback || (set === 'F2L' ? 'White down · blue front' : 'Green front')
}

function entryFor(item: CubeCase): SearchEntry {
  const diagram = caseDiagram(item)
  const solutions = (item.reference?.solutions || []).map(solution => ({ slot: solution.slot, algorithm: solution.algorithm, condition: solution.condition }))
  const setup = item.reference?.setup || ''
  const page = item.reference?.printedPage || (item.reference?.page ? `PDF ${item.reference.page}` : undefined)
  const fields = [item.id, item.set, item.name, item.group, item.algorithm, ...item.alternatives, ...solutions.map(solution => `${solution.slot} ${solution.algorithm} ${solution.condition || ''}`), setup, angleFor(item), page, item.description].filter(Boolean)
  return { id: item.id, set: item.set, number: item.number, name: item.name, group: item.group, algorithm: item.algorithm, alternatives: item.alternatives, solutions, setup, angle: angleFor(item), page, diagram, searchText: fields.join(' ').toLowerCase() }
}

const zbllSearchCases: CubeCase[] = zbllCases.map(item => ({
  id: item.id,
  set: 'ZBLL',
  number: item.number,
  name: `ZBLL ${item.family} ${item.number}`,
  group: `${item.family} / ${item.subgroup}`,
  algorithm: item.algorithm,
  alternatives: item.alternatives,
  preview: previewForAlgorithm(item.algorithm),
  description: `SpeedCubeDB ${item.family} case ${item.number}. Setup: ${item.setup}.`,
  diagram: setupDiagram(item.setup),
  reference: { source: 'zbll', setup: item.setup, diagramAngle: 'Green front', tags: [item.family, item.subgroup] },
}))

const baseCatalog = [...new Map([...builtInCases, ...keyholeCases, ...zbllSearchCases].map(item => [item.id, entryFor(item)])).values()]
const sets: SearchSet[] = ['ALL', 'F2L', 'OLL', 'PLL', 'ZBLL']

const catalog = computed(() => baseCatalog.map(entry => {
  const edit = cmsCases.value[entry.id]
  if (!edit) return entry
  const diagram = edit.diagram || entry.diagram
  const algorithm = edit.algorithm || entry.algorithm
  const solutions = edit.solutions || []
  const fields = [entry.id, entry.set, entry.name, entry.group, algorithm, ...entry.alternatives, ...solutions.map(solution => `${solution.slot} ${solution.algorithm} ${solution.condition || ''}`), edit.setup || entry.setup, angleForDiagram(entry.set, diagram, entry.angle), entry.page, edit.notes, edit.tutorial].filter(Boolean)
  return { ...entry, algorithm, setup: edit.setup ?? entry.setup, solutions: solutions.length ? solutions : entry.solutions, angle: angleForDiagram(entry.set, diagram, entry.angle), diagram, searchText: fields.join(' ').toLowerCase() }
}))

function normalize(value: string) {
  return value.toLowerCase().replace(/[’′]/g, "'").replace(/\s+/g, ' ').trim()
}

function score(entry: SearchEntry, needle: string) {
  const compactNeedle = needle.replace(/\s+/g, '')
  const compactAlgorithm = entry.algorithm.toLowerCase().replace(/\s+/g, '')
  const name = normalize(entry.name)
  const id = normalize(entry.id)
  if (compactAlgorithm === compactNeedle || entry.alternatives.some(algorithm => algorithm.toLowerCase().replace(/\s+/g, '') === compactNeedle)) return 100
  if (name === needle || id === needle) return 90
  if (compactAlgorithm.startsWith(compactNeedle)) return 80
  if (name.startsWith(needle) || id.startsWith(needle)) return 70
  if (entry.searchText.includes(needle)) return 50
  return 0
}

const filtered = computed(() => {
  const needle = normalize(query.value)
  const source = catalog.value.filter(entry => activeSet.value === 'ALL' || entry.set === activeSet.value)
  if (!needle) return source.slice(0, 12)
  return source.map(entry => ({ entry, rank: score(entry, needle) })).filter(item => item.rank).sort((a, b) => b.rank - a.rank || a.entry.name.localeCompare(b.entry.name)).slice(0, 24).map(item => item.entry)
})

const resultSummary = computed(() => {
  const total = catalog.value.filter(entry => activeSet.value === 'ALL' || entry.set === activeSet.value).length
  return query.value.trim() ? `${filtered.value.length} matches · ${total} cases indexed` : `${total} cases · primary, alternate and slot algorithms indexed`
})

function openSearch() {
  if (open.value) return
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  open.value = true
  void nextTick(() => input.value?.focus())
}

function closeSearch() {
  open.value = false
  query.value = ''
  selectedIndex.value = 0
  copiedId.value = ''
  void nextTick(() => previousFocus?.focus())
}

async function openCase(entry: SearchEntry) {
  closeSearch()
  window.dispatchEvent(new CustomEvent('cubeflow:open-case', { detail: entry.id }))
  // The active studio host handles the event. This route fallback makes a
  // search result usable if the host is still transitioning between views.
  if (!window.location.pathname.includes('/cubeacademy/studio')) {
    const baseURL = useRuntimeConfig().app.baseURL
    await router.push({ path: withAppBase('/studio', baseURL), query: { case: entry.id } })
  }
}

async function loadCmsSearchEdits() {
  try {
    const baseURL = useRuntimeConfig().app.baseURL
    const response = await $fetch<CmsResponse>(withAppBase('/api/cms', baseURL), { cache: 'no-store' })
    cmsCases.value = response.authenticated ? response.content.cases : {}
  } catch { cmsCases.value = {} }
}

function moveSelection(delta: number) {
  if (!filtered.value.length) return
  selectedIndex.value = (selectedIndex.value + delta + filtered.value.length) % filtered.value.length
}

async function copyAlgorithm(entry: SearchEntry, algorithm = entry.algorithm) {
  try {
    await navigator.clipboard.writeText(algorithm)
    copiedId.value = `${entry.id}:${algorithm}`
    window.setTimeout(() => { if (copiedId.value === `${entry.id}:${algorithm}`) copiedId.value = '' }, 1600)
  } catch { /* Clipboard access is optional; the algorithm remains selectable text. */ }
}

function onKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const editing = !!target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  if (event.key === '/' && !editing && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault()
    openSearch()
    return
  }
  if (!open.value) return
  if (event.key === 'Escape') { event.preventDefault(); closeSearch() }
  else if (event.key === 'ArrowDown') { event.preventDefault(); moveSelection(1) }
  else if (event.key === 'ArrowUp') { event.preventDefault(); moveSelection(-1) }
  else if (event.key === 'Enter') {
    const selected = filtered.value[selectedIndex.value]
    if (selected) { event.preventDefault(); void copyAlgorithm(selected) }
  }
}

watch([query, activeSet], () => { selectedIndex.value = 0 })
watch(open, value => { document.body.classList.toggle('alg-search-open', value); if (value) void loadCmsSearchEdits() })
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKeydown); document.body.classList.remove('alg-search-open') })
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="global-alg-search" role="presentation" @mousedown.self="closeSearch">
      <section class="global-alg-search-dialog" role="dialog" aria-modal="true" aria-labelledby="global-alg-search-title">
        <div class="global-alg-search-head">
          <div class="global-alg-search-title"><span class="global-alg-search-mark">/</span><div><strong id="global-alg-search-title">Find an algorithm</strong><small>CFOP + ZBLL case search</small></div></div>
          <button type="button" class="global-alg-search-close" aria-label="Close algorithm search" @click="closeSearch"><X :size="19" /></button>
        </div>
        <div class="global-alg-search-input-wrap"><Search :size="20" /><input ref="input" v-model="query" type="search" autocomplete="off" spellcheck="false" placeholder="Search moves, case names, setups, angles…" aria-label="Search algorithms, alternates, setups and angles" @keydown.stop="onKeydown"><kbd>ESC</kbd></div>
        <div class="global-alg-search-toolbar"><div class="global-alg-search-filters" role="group" aria-label="Algorithm set"><button v-for="set in sets" :key="set" type="button" :class="{ active: activeSet === set }" @click="activeSet = set">{{ set === 'ALL' ? 'All' : set }}</button></div><span>{{ resultSummary }}</span></div>
        <div class="global-alg-search-results" role="listbox" aria-label="Algorithm search results">
          <article v-for="(entry, index) in filtered" :key="entry.id" class="global-alg-result" :class="{ selected: index === selectedIndex }" role="option" :aria-selected="index === selectedIndex" tabindex="0" title="Open case editor" @mouseenter="selectedIndex = index" @click="openCase(entry)" @keydown.enter.stop.prevent="openCase(entry)">
            <div class="global-alg-result-diagram"><CaseDiagram :diagram="entry.diagram" :set="entry.set" :net="false" /></div>
            <div class="global-alg-result-content">
              <div class="global-alg-result-heading"><div><span class="global-alg-result-kicker">{{ entry.set }} · {{ entry.group }}</span><h3>{{ entry.name }}</h3></div><span v-if="entry.page" class="global-alg-result-page">{{ entry.page }}</span></div>
              <div class="global-alg-result-detail"><span><b>Angle</b> {{ entry.angle }}</span><span v-if="entry.setup"><b>Setup</b> <code>{{ entry.setup }}</code></span></div>
              <div class="global-alg-sequence"><span class="global-alg-label">PRIMARY</span><AlgorithmNotation :algorithm="entry.algorithm" :set="entry.set" :marks="cmsCases[entry.id]?.markings?.[algorithmKey(entry.algorithm)]" /><button type="button" :aria-label="`Copy primary algorithm for ${entry.name}`" @click.stop="copyAlgorithm(entry)"><Check v-if="copiedId === `${entry.id}:${entry.algorithm}`" :size="14" /><Copy v-else :size="14" /></button></div>
              <div v-if="entry.alternatives.length" class="global-alg-alternates"><span class="global-alg-label">ALTERNATES</span><div><button v-for="algorithm in entry.alternatives" :key="algorithm" type="button" @click.stop="copyAlgorithm(entry, algorithm)"><AlgorithmNotation :algorithm="algorithm" :set="entry.set" :marks="cmsCases[entry.id]?.markings?.[algorithmKey(algorithm)]" compact /><Check v-if="copiedId === `${entry.id}:${algorithm}`" :size="13" /><Copy v-else :size="13" /></button></div></div>
              <div v-if="entry.solutions.length" class="global-alg-solutions"><span class="global-alg-label">SLOTS</span><span v-for="solution in entry.solutions" :key="`${solution.slot}:${solution.algorithm}`"><b>{{ solution.slot }}</b> <AlgorithmNotation :algorithm="solution.algorithm" :set="entry.set" :marks="cmsCases[entry.id]?.markings?.[algorithmKey(solution.algorithm)]" compact /><small v-if="solution.condition"> · {{ solution.condition }}</small></span></div>
            </div>
          </article>
          <div v-if="!filtered.length" class="global-alg-empty"><Search :size="22" /><strong>No algorithms found</strong><span>Try a move sequence, case name, setup, family, angle or PDF page.</span></div>
        </div>
        <footer class="global-alg-search-footer"><span><kbd>/</kbd> open search</span><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> copy primary</span><span><kbd>ESC</kbd> close</span></footer>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.global-alg-search{position:fixed;z-index:1000;inset:0;display:grid;place-items:start center;padding:7vh 18px 30px;background:#111522a8;backdrop-filter:blur(8px)}
.global-alg-search-dialog{width:min(1080px,100%);max-height:86vh;display:flex;flex-direction:column;overflow:hidden;border:1px solid #d9ddea;border-radius:20px;background:#f8f9fc;color:#172137;box-shadow:0 28px 90px #070b17aa}
.global-alg-search-head{display:flex;align-items:center;justify-content:space-between;padding:21px 24px 14px;background:#fff}.global-alg-search-title{display:flex;align-items:center;gap:12px}.global-alg-search-title>div{display:grid;gap:3px}.global-alg-search-title strong{font-size:17px}.global-alg-search-title small{color:#818aa0;font-size:10px}.global-alg-search-mark{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#ece9ff;color:#6757c8;font:800 19px Manrope,sans-serif}.global-alg-search-close{display:grid;place-items:center;width:34px;height:34px;border:0;border-radius:9px;background:#f1f3f8;color:#68738a;cursor:pointer}.global-alg-search-input-wrap{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;margin:0 24px;padding:14px 15px;border:2px solid #7665d4;border-radius:13px;background:#fff;color:#7665d4}.global-alg-search-input-wrap input{min-width:0;border:0;outline:0;background:none;color:#172137;font:600 16px DM Sans,system-ui,sans-serif}.global-alg-search-input-wrap input::placeholder{color:#a0a8b9;font-weight:400}.global-alg-search-input-wrap kbd,.global-alg-search-footer kbd{padding:3px 6px;border:1px solid #d8dce6;border-radius:5px;background:#f4f5f8;color:#778198;font:700 9px ui-monospace,monospace}
.global-alg-search-toolbar{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:16px 24px 12px}.global-alg-search-toolbar>span{color:#8790a3;font-size:10px;font-weight:700}.global-alg-search-filters{display:flex;gap:5px}.global-alg-search-filters button{padding:7px 11px;border:1px solid transparent;border-radius:8px;background:transparent;color:#778198;font-size:10px;font-weight:800;cursor:pointer}.global-alg-search-filters button.active{border-color:#d6d2f4;background:#eeeaff;color:#6352bd}
.global-alg-search-results{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;overflow:auto;padding:0 24px 18px}.global-alg-result{display:grid;grid-template-columns:105px 1fr;gap:13px;min-width:0;padding:12px;border:1px solid #e0e4ed;border-radius:13px;background:#fff;transition:border-color .15s,box-shadow .15s}.global-alg-result.selected{border-color:#a79be9;box-shadow:0 5px 18px #5f50b018}.global-alg-result-diagram{display:grid;place-items:center;min-height:112px;border-radius:9px;background:#f1f3f8}.global-alg-result-diagram :deep(.case-diagram-shell){width:100%;height:100%;display:grid;place-items:center}.global-alg-result-diagram :deep(.sticker-diagram){width:96px;height:96px}.global-alg-result-content{min-width:0}.global-alg-result-heading{display:flex;align-items:start;justify-content:space-between;gap:8px}.global-alg-result-kicker{display:block;overflow:hidden;color:#7665c8;font-size:8px;font-weight:800;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.global-alg-result h3{margin:3px 0 8px;overflow:hidden;font:800 16px Manrope,DM Sans,sans-serif;letter-spacing:-.035em;text-overflow:ellipsis;white-space:nowrap}.global-alg-result-page{flex:none;color:#a0a8b8;font-size:9px}.global-alg-result-detail{display:flex;flex-wrap:wrap;gap:4px 10px;margin-bottom:9px;color:#6f7a91;font-size:9px}.global-alg-result-detail span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.global-alg-result-detail b{color:#343e57;text-transform:uppercase}.global-alg-result-detail code{font-size:9px}.global-alg-sequence{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:6px;padding:7px 8px;border-radius:7px;background:#f1effc}.global-alg-label{color:#7968cc;font-size:7px;font-weight:900;letter-spacing:.08em}.global-alg-sequence code{overflow:hidden;font-size:10px;text-overflow:ellipsis;white-space:nowrap}.global-alg-sequence button,.global-alg-alternates button{display:inline-flex;align-items:center;gap:4px;border:0;background:none;color:#7665c8;cursor:pointer}.global-alg-alternates{display:grid;grid-template-columns:auto 1fr;gap:6px;margin-top:7px}.global-alg-alternates>div{display:grid;gap:3px;min-width:0}.global-alg-alternates button{justify-content:space-between;width:100%;padding:2px 0;text-align:left}.global-alg-alternates code{overflow:hidden;color:#536079;font-size:9px;text-overflow:ellipsis;white-space:nowrap}.global-alg-solutions{display:flex;gap:7px;margin-top:7px;color:#768197;font-size:8px;line-height:1.45}.global-alg-solutions>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.global-alg-empty{grid-column:1/-1;display:grid;justify-items:center;gap:7px;padding:70px 20px;color:#8790a3;text-align:center}.global-alg-empty strong{color:#3e4860;font-size:14px}.global-alg-empty span{font-size:11px}.global-alg-search-footer{display:flex;gap:16px;padding:12px 24px;border-top:1px solid #e0e4ed;background:#fff;color:#8992a5;font-size:9px}.global-alg-search-footer span{display:flex;align-items:center;gap:5px}.global-alg-search-footer span:first-child{margin-right:auto}
@media(max-width:760px){.global-alg-search{padding:0;background:#f8f9fc}.global-alg-search-dialog{max-height:100vh;border:0;border-radius:0}.global-alg-search-head{padding:16px 15px 11px}.global-alg-search-input-wrap{margin:0 15px}.global-alg-search-toolbar{align-items:start;flex-direction:column;padding:13px 15px 10px}.global-alg-search-filters{width:100%;overflow:auto}.global-alg-search-results{grid-template-columns:1fr;padding-inline:15px}.global-alg-search-footer{padding-inline:15px;gap:8px;flex-wrap:wrap}.global-alg-search-footer span:first-child{margin-right:0}.global-alg-result{grid-template-columns:88px 1fr}.global-alg-result-diagram{min-height:96px}.global-alg-result-diagram :deep(.sticker-diagram){width:78px;height:78px}}
</style>
